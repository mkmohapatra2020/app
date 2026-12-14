import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useResource from '../../hooks/useResource.js';
import { designService } from '../../services/designService.js';
import { aiWorkflowService as W } from '../../services/aiWorkflowService.js';
import { membershipService } from '../../services/membershipService.js';
import { preparePhoto } from '../../utils/photo.js';
import { isGuest } from '../../services/guestKey.js';
import { track } from '../../services/analytics.js';

// Only the request id is kept across a refresh (never SAS links or files).
const DRAFT_KEY = 'wl:viz-draft';
const readDraftId = () => { try { return sessionStorage.getItem(DRAFT_KEY) || ''; } catch { return ''; } };
const writeDraftId = (id) => { try { if (id) sessionStorage.setItem(DRAFT_KEY, id); else sessionStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ } };

// "What would you like to do?" — optional goal that narrows the category list (category codes in
// src/data/studioCategories.js). Backend, storage and quotas are unchanged.
const GOALS = [
  { id: 'build', icon: '🔨', label: 'Build Something', cats: ['product', 'family-diy', 'heritage', 'kids-diy'] },
  { id: 'transform', icon: '🏡', label: 'Transform My Space', cats: ['elevation', 'terrace', 'pergola', 'gazebo'] },
  { id: 'outdoor', icon: '🌿', label: 'Outdoor Living', cats: ['pergola', 'gazebo', 'terrace'] },
  { id: 'senior', icon: '👵', label: 'Senior-Friendly Upgrade', cats: ['senior'] },
  { id: 'kids', icon: '🧒', label: 'Kids Project', cats: ['kids-diy'] },
];

// Tap-to-add idea suggestions for step 3 (per category; a general list otherwise).
const IDEAS = {
  pergola: ['Teak pergola with climbers', 'Warm string lights', 'Seating with cushions'],
  gazebo: ['Wooden gazebo with tiled roof', 'Stone path to it', 'Garden lights around'],
  terrace: ['Wooden deck with planters', 'Shade over the seating', 'Evening lighting'],
  senior: ['Grab rails by the toilet', 'Non-slip floor', 'Brighter lighting'],
  heritage: ['Restore the original polish', 'Repair broken carving', 'Keep the old character'],
  product: ['Clean modern finish', 'Natural wood look', 'Show it in a living room'],
  'kids-diy': ['Bird house', 'Small bookshelf', 'Bright, playful colours'],
  'family-diy': ['Garden bench', 'Planter boxes', 'Shoe rack'],
  elevation: ['Modern facade', 'Warm exterior colours', 'Front garden and gate'],
};
const GENERIC_IDEAS = ['Warm lighting', 'Plants and greenery', 'Comfortable seating', 'Natural wood finish'];

const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'AED'];
const OUTPUT_TYPES = ['Realistic render', 'Concept sketch', 'Product render', 'Lifestyle scene'];
const SKILLS = ['Beginner', 'Some experience', 'Confident'];
const PLACES = ['Indoor', 'Outdoor', 'Either'];

const KIDS_FIELDS = [
  ['childAge', "Children's age or age range", 'text', '10–15'],
  ['childCount', 'Number of children', 'number', ''],
  ['supervisor', 'Adult supervisor available?', 'select', 'Yes', ['Yes', 'No — please arrange one']],
  ['skillLevel', 'Skill level', 'select', SKILLS[0], SKILLS],
  ['duration', 'Project duration', 'text', ''],
  ['location', 'Indoor or outdoor', 'select', PLACES[0], PLACES],
  ['educationalGoal', 'Educational goal', 'text', ''],
  ['materials', 'Available materials and tools', 'text', ''],
  ['adultSteps', 'Adult-only steps, cleanup and storage needs', 'text', ''],
];
const FAMILY_FIELDS = [
  ['groupSize', 'Group size (2–10 people)', 'number', '4'],
  ['ageRanges', 'Participant age ranges', 'text', ''],
  ['adultChildRatio', 'Adult-to-child ratio', 'text', ''],
  ['skillLevels', 'Skill levels', 'text', ''],
  ['roles', 'Preferred shared roles', 'text', ''],
  ['duration', 'Project duration', 'text', ''],
  ['location', 'Indoor or outdoor', 'select', PLACES[0], PLACES],
  ['goal', 'Collaboration or learning goal', 'text', ''],
  ['materials', 'Available materials and tools', 'text', ''],
  ['cleanup', 'Cleanup and storage requirements', 'text', ''],
];
const GENERAL_FIELDS = [
  ['style', 'Preferred style and colours'], ['materialsWanted', 'Materials'], ['dimensions', 'Dimensions or available space'],
  ['intendedUsers', 'Intended users'], ['numberOfUsers', 'Number of users'], ['accessibility', 'Accessibility requirements'],
  ['safety', 'Safety concerns'], ['maintenance', 'Maintenance preference'],
];
const defaults = (fields) => Object.fromEntries(fields.map(([k, , , d]) => [k, d ?? '']));
const label = (fields, k) => fields.find(([f]) => f === k)?.[1] || k;

let uid = 0;

/**
 * Customer flow: draft → site photos (required) + reference images (optional)
 * → category (from the catalog) → idea, details, budget, mode → submit.
 * `resume` = a ChangesRequested request to edit and resubmit with the same id.
 */
export default function NewDesignForm({ resume, onSubmitted }) {
  const navigate = useNavigate();
  const location = useLocation();
  // From DIY Ideas / Transform My Space: ?goal=&category=&idea= pre-select the goal and category
  // and suggest an idea (all optional; the user can change everything).
  const [params] = useSearchParams();
  const linkedCategory = params.get('category') || '';
  const linkedIdea = (params.get('idea') || '').slice(0, 1000);
  const fromIdea = !resume && !!(linkedCategory || linkedIdea);
  const [goal, setGoal] = useState(() => (GOALS.some((g) => g.id === params.get('goal')) ? params.get('goal') : ''));
  const cats = useResource('design-categories', (a) => designService.categories(a), { fallback: [] });
  const categories = cats.data || [];

  const [draft, setDraft] = useState(null);
  const [draftError, setDraftError] = useState('');
  const creating = useRef(null);
  const [files, setFiles] = useState([]); // { key, kind, file, preview, progress, state, error, sas, assetId }
  const [form, setForm] = useState({ categoryId: '', projectName: '', prompt: '', additionalDetail: '', maxBudget: '', currency: 'INR', mode: '', outputType: OUTPUT_TYPES[0] });
  const [campaign, setCampaign] = useState({});
  const [general, setGeneral] = useState(defaults(GENERAL_FIELDS));
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [touched, setTouched] = useState(false);
  const ctrl = useRef(null);

  const category = categories.find((c) => c.id === form.categoryId);
  const fieldSet = category?.fieldSet === 'kids' ? KIDS_FIELDS : category?.fieldSet === 'family' ? FAMILY_FIELDS : null;

  // Resume: a ChangesRequested request (same id) or the draft saved for this tab.
  useEffect(() => {
    const id = resume?.id || (fromIdea ? '' : readDraftId());
    if (!id) return undefined;
    const c = new AbortController();
    W.detail({ id, signal: c.signal }).then((r) => {
      if (r.aborted) return;
      if (!r.success || !['Draft', 'ChangesRequested'].includes(r.data.status)) { if (!resume) writeDraftId(''); return; }
      const d = r.data;
      setDraft({ id: d.id, resumed: true, status: d.status, mode: d.mode, remainingQuota: null, maxReferenceImages: null, maxSitePhotos: null, canChangeMode: true, existingSite: d.sitePhotoCount, existingRefs: d.referenceCount, reviewNotes: d.reviewNotes });
      setForm((f) => ({ ...f, projectName: d.projectName || '', prompt: d.prompt || '', additionalDetail: d.additionalDetail || '', maxBudget: d.maxBudget ? String(d.maxBudget) : '', currency: d.currency || 'INR', mode: d.mode, _typeId: d.typeId || undefined, outputType: d.details?.outputType || f.outputType }));
      if (d.details) { setCampaign(d.details.campaign || {}); setGeneral((g) => ({ ...g, ...(d.details.requirements || {}) })); }
    });
    return () => c.abort();
  }, [resume?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Map a resumed request's visualizationTypeId back to a catalog entry once loaded.
  useEffect(() => {
    if (!form._typeId || !categories.length) return;
    const c = categories.find((x) => x.typeId === form._typeId);
    if (c) setForm((f) => ({ ...f, categoryId: c.id, _typeId: undefined }));
  }, [form._typeId, categories]);

  useEffect(() => { if (fieldSet) setCampaign((c) => ({ ...defaults(fieldSet), ...c })); }, [category?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Apply the linked category and idea once the catalogue has loaded.
  const applied = useRef(false);
  useEffect(() => {
    if (!fromIdea || applied.current || !categories.length) return;
    applied.current = true;
    const c = categories.find((x) => x.id === linkedCategory);
    setForm((f) => ({ ...f, categoryId: c ? c.id : f.categoryId, prompt: f.prompt || linkedIdea }));
  }, [categories]); // eslint-disable-line react-hooks/exhaustive-deps

  // Categories for the chosen goal (the selected one always stays visible).
  const goalCats = GOALS.find((g) => g.id === goal)?.cats;
  const shownCategories = goalCats ? categories.filter((c) => goalCats.includes(c.id) || c.id === form.categoryId) : categories;
  const filesRef = useRef(files);
  filesRef.current = files;
  useEffect(() => () => { ctrl.current?.abort(); filesRef.current.forEach((f) => URL.revokeObjectURL(f.preview)); }, []);

  // Create the draft once, before the first upload.
  const ensureDraft = async () => {
    if (draft?.id) return draft;
    if (!creating.current) {
      creating.current = W.createDraft().then((r) => {
        creating.current = null;
        if (!r.success) {
          if (r.status === 401) navigate('/login', { state: { from: location.pathname } });
          setDraftError(r.error); return null;
        }
        const d = { ...r.data, existingSite: 0, existingRefs: 0 };
        writeDraftId(d.id);
        setDraft(d);
        // The backend's draft response has no quota: show the remaining AI credits from membership
        // (signed-in users only; guests have no credits).
        if (!isGuest() && (d.remainingQuota === null || d.remainingQuota === undefined)) {
          membershipService.myAiCredits().then((c) => {
            if (c.success && Number.isFinite(c.data?.remaining)) setDraft((x) => (x && x.id === d.id ? { ...x, remainingQuota: c.data.remaining } : x));
          });
        }
        setForm((f) => ({ ...f, mode: f.mode || d.mode }));
        return d;
      });
    }
    return creating.current;
  };

  const patchFile = (key, change) => setFiles((list) => list.map((f) => (f.key === key ? { ...f, ...change } : f)));

  const upload = async (item, d) => {
    patchFile(item.key, { state: 'uploading', error: '', progress: 0 });
    const r = await W.uploadAsset({ requestId: d.id, kind: item.kind, file: item.file, sas: item.sas, onProgress: (p) => patchFile(item.key, { progress: p }) });
    if (r.success) {
      patchFile(item.key, { state: 'done', progress: 1, sas: r.data.sas, assetId: r.data.assetId });
      if (r.data.maxReferenceImages) setDraft((x) => ({ ...x, maxReferenceImages: r.data.maxReferenceImages }));
    } else {
      patchFile(item.key, { state: 'error', error: r.error, sas: r.sas || item.sas });
      if (r.status === 401) navigate('/login', { state: { from: location.pathname } });
    }
  };

  const maxSite = draft?.maxSitePhotos || 4;
  const maxRefs = draft?.maxReferenceImages || 5;
  const siteFiles = files.filter((f) => f.kind === 'site');
  const refFiles = files.filter((f) => f.kind === 'reference');
  const siteCount = (draft?.existingSite || 0) + siteFiles.length;
  const refCount = (draft?.existingRefs || 0) + refFiles.length;

  const addFiles = (kind) => async (e) => {
    const picked = [...(e.target.files || [])];
    e.target.value = '';
    const room = kind === 'site' ? maxSite - siteCount : maxRefs - refCount;
    if (room <= 0) { setSubmitError(kind === 'site' ? `You can upload up to ${maxSite} site photos.` : `Your membership allows up to ${maxRefs} reference images.`); return; }
    setSubmitError('');
    const d = await ensureDraft();
    if (!d) return;
    for (const file of picked.slice(0, room)) {
      let prepared;
      try { prepared = await preparePhoto(file); } catch (err) { setSubmitError(err.message); continue; }
      const blob = new File([prepared.blob], `${(file.name || 'photo').replace(/\.[^.]+$/, '')}.jpg`, { type: 'image/jpeg' });
      uid += 1;
      const item = { key: `f${uid}`, kind, file: blob, preview: prepared.url, progress: 0, state: 'queued' };
      setFiles((list) => [...list, item]);
      upload(item, d);
    }
  };
  const removeFile = (key) => setFiles((list) => { const f = list.find((x) => x.key === key); if (f) URL.revokeObjectURL(f.preview); return list.filter((x) => x.key !== key); });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // ---------- validation ----------
  const budgetNum = form.maxBudget === '' ? null : Number(form.maxBudget);
  const errors = useMemo(() => {
    const e = {};
    if (siteFiles.filter((f) => f.state === 'done').length + (draft?.existingSite || 0) < 1) e.site = 'Add a photo of your space.';
    if (!category) e.category = 'Choose what to design.';
    if (!form.prompt.trim()) e.prompt = 'Describe your idea.';
    if (budgetNum !== null && !(budgetNum > 0)) e.budget = 'Maximum budget must be greater than zero.';
    if (budgetNum !== null && !/^[A-Z]{3}$/.test(form.currency)) e.currency = 'Choose a currency.';
    if (fieldSet === FAMILY_FIELDS) { const g = Number(campaign.groupSize); if (!(g >= 2 && g <= 10)) e.groupSize = 'Group size must be between 2 and 10.'; }
    if (fieldSet === KIDS_FIELDS && String(campaign.childCount ?? '') !== '' && !(Number(campaign.childCount) >= 1)) e.childCount = 'Enter the number of children.';
    return e;
  }, [siteFiles, draft, category, form.prompt, budgetNum, form.currency, fieldSet, campaign]);
  const uploading = files.some((f) => f.state === 'uploading' || f.state === 'queued');
  const failedUploads = files.some((f) => f.state === 'error');
  const guest = isGuest();
  // Guests can't follow a manual review: always generated straight away.
  const mode = guest ? 'Auto' : form.mode || draft?.mode || 'Auto';
  const quotaKnown = !!draft && draft.remainingQuota !== null && draft.remainingQuota !== undefined;
  const noQuota = quotaKnown && draft.remainingQuota <= 0 && mode === 'Auto';
  // Quota may be unknown (the draft response has none and the credits lookup can fail): the server
  // re-checks credits on submit and answers "No AI design credits remaining", which is shown.
  const canSubmit = !!draft && !Object.keys(errors).length && !uploading && !failedUploads && !submitting && !noQuota;

  // Structured details + a readable summary in additionalDetail.
  const buildPayload = () => {
    const campaignVals = fieldSet ? Object.fromEntries(Object.entries(campaign).filter(([k, v]) => fieldSet.some(([f]) => f === k) && String(v).trim() !== '')) : {};
    const req = Object.fromEntries(Object.entries(general).filter(([, v]) => String(v).trim() !== ''));
    const summary = [
      form.additionalDetail.trim(),
      fieldSet && Object.entries(campaignVals).map(([k, v]) => `${label(fieldSet, k)}: ${v}`).join('; '),
      Object.entries(req).map(([k, v]) => `${label(GENERAL_FIELDS, k)}: ${v}`).join('; '),
      `Output: ${form.outputType}`,
    ].filter(Boolean).join('. ');
    return {
      visualizationTypeId: category.typeId,
      // The backend builds the AI prompt from these (category template + business area).
      systemPrompt: category.prompt,
      businessArea: category.businessArea,
      projectName: form.projectName.trim() || `${category.label} — Design Studio`,
      userPrompt: form.prompt.trim(),
      additionalDetail: summary,
      ...(budgetNum ? { maxBudget: budgetNum, budgetCurrency: form.currency } : {}),
      generationMode: mode,
      details: { ...(fieldSet ? { campaign: campaignVals } : {}), requirements: req, outputType: form.outputType },
    };
  };

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    setSubmitting(true); setSubmitError('');
    ctrl.current = new AbortController();
    const payload = buildPayload();
    const res = await W.submit({ requestId: draft.id, payload, signal: ctrl.current.signal });
    setSubmitting(false);
    if (res.aborted) return;
    if (res.success) {
      track('design_submit', { category: category?.id || '', mode: res.data.mode || mode || '', site_photos: siteCount, references: refCount, guest: isGuest() });
      writeDraftId('');
      onSubmitted?.({ id: draft.id, status: res.data.status, mode: res.data.mode || mode, projectName: payload.projectName, category: category.label, prompt: payload.userPrompt, submittedAt: new Date().toISOString(), sitePhotoCount: siteCount, referenceCount: refCount, images: [] });
      files.forEach((f) => URL.revokeObjectURL(f.preview));
      setFiles([]); setDraft(null); setTouched(false);
      setForm((f) => ({ ...f, projectName: '', prompt: '', additionalDetail: '', maxBudget: '' }));
      return;
    }
    setSubmitError(res.error);
    if (res.status === 401) navigate('/login', { state: { from: location.pathname } });
    if (res.status === 404) { writeDraftId(''); setDraft(null); setFiles([]); }
    if (res.status === 402) setDraft((d) => ({ ...d, remainingQuota: 0 }));
  };

  const fileTiles = (list, kind, title, icon, max, existing) => (
    <div className="studio-thumbs">
      {existing > 0 && <div className="studio-thumb wf-existing"><span>{existing} already uploaded</span></div>}
      {list.map((f, i) => (
        <figure key={f.key} className={`studio-thumb wf-up wf-up-${f.state}`}>
          <img src={f.preview} alt={`${title} ${i + 1}`} />
          {f.state !== 'done' && <div className="wf-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(f.progress * 100)} aria-label={`Uploading ${title} ${i + 1}`}><span style={{ width: `${Math.round(f.progress * 100)}%` }} /></div>}
          {f.state === 'done' && <span className="wf-up-ok" aria-label="Uploaded">✓</span>}
          {f.state === 'error' && <button type="button" className="wf-up-retry" onClick={() => upload(f, draft)} title={f.error}>↻ Retry</button>}
          {f.state !== 'uploading' && <button type="button" aria-label={`Remove ${title} ${i + 1}`} onClick={() => removeFile(f.key)}>×</button>}
        </figure>
      ))}
      {existing + list.length < max && (
        <label className="studio-add">
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={addFiles(kind)} />
          <span aria-hidden="true">{icon}</span><b>{kind === 'site' ? 'Add photo' : 'Add references'}</b><small>{existing + list.length}/{max}</small>
        </label>
      )}
    </div>
  );

  const ideas = (category && IDEAS[category.id]) || GENERIC_IDEAS;
  const addIdea = (t) => setForm((f) => ({ ...f, prompt: f.prompt.trim() ? `${f.prompt.trim().replace(/[.,]$/, '')}, ${t.toLowerCase()}` : t }));
  const sitePhotoDone = siteFiles.some((f) => f.state === 'done') || (draft?.existingSite || 0) > 0;
  const moreCount = refCount + [form.projectName, form.additionalDetail, form.maxBudget].filter((v) => String(v).trim()).length
    + Object.values(general).filter((v) => String(v).trim()).length;

  return (
    <form className="studio-form studio-simple" onSubmit={submit} noValidate>
      <div className="studio-main">
        {draft?.status === 'ChangesRequested' && (
          <div className="wf-review" role="status"><strong>Changes requested</strong><p>{draft.reviewNotes || 'Please review your details and resubmit.'}</p></div>
        )}
        {draftError && <p className="enq-error" role="alert">{draftError}</p>}

        {/* Step 1: the photo — the one thing the AI needs most. */}
        <fieldset className={`studio-step${sitePhotoDone ? ' is-done' : ''}`}>
          <legend><span className="studio-num">{sitePhotoDone ? '✓' : '1'}</span>Add a photo of your space</legend>
          <p className="muted">Your terrace, garden, room or the piece to restore. A wide daylight photo works best.</p>
          {fileTiles(siteFiles, 'site', 'Site photo', '📷', maxSite, draft?.existingSite || 0)}
          {touched && errors.site && <p className="enq-error">{errors.site}</p>}
        </fieldset>

        {/* Step 2: what to design. */}
        <fieldset className={`studio-step${category ? ' is-done' : ''}`}>
          <legend><span className="studio-num">{category ? '✓' : '2'}</span>What should we design?</legend>
          {cats.loading && <div className="skeleton kpi" />}
          {!cats.loading && !categories.length && <p className="enq-error" role="alert">Categories could not be loaded right now. Please try again shortly.</p>}
          <div className="studio-cats" role="radiogroup" aria-label="What should we design?">
            {shownCategories.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={form.categoryId === c.id} className={`studio-cat${form.categoryId === c.id ? ' sel' : ''}`} onClick={() => { track('studio_category_select', { category: c.id }); setForm((f) => ({ ...f, categoryId: c.id })); }}>
                <span aria-hidden="true">{c.icon}</span><strong>{c.label}</strong><small>{c.hint}</small>
              </button>
            ))}
          </div>
          {goalCats && <button type="button" className="link-btn studio-showall" onClick={() => setGoal('')}>Show all {categories.length} options</button>}
          {touched && errors.category && <p className="enq-error">{errors.category}</p>}
        </fieldset>

        {/* Step 3: the idea, in the user's own words (suggestions to tap). */}
        <fieldset className={`studio-step${form.prompt.trim() ? ' is-done' : ''}`}>
          <legend><span className="studio-num">{form.prompt.trim() ? '✓' : '3'}</span>Describe your idea</legend>
          <label className={`f-field${touched && errors.prompt ? ' has-error' : ''}`}><span className="sr-only">Describe your idea</span>
            <textarea rows={3} maxLength={1000} value={form.prompt} onChange={set('prompt')} placeholder="e.g. A shaded seating corner with warm lighting and planters" />
            {touched && errors.prompt && <small className="f-error">{errors.prompt}</small>}
          </label>
          <div className="studio-ideas" aria-label="Ideas to add">
            {ideas.map((t) => <button key={t} type="button" className="chip" onClick={() => addIdea(t)}>+ {t}</button>)}
          </div>
        </fieldset>

        {/* Everything else, closed by default (open for Kids/Family details or a resubmit). */}
        <details className="studio-step studio-more" open={!!fieldSet || draft?.status === 'ChangesRequested' || undefined}>
          <summary>More options <em className="muted">(optional{moreCount ? ` · ${moreCount} added` : ''})</em></summary>

          {fieldSet && (
            <div className="wf-campaign">
              <h3 className="studio-sub">{category.label} details</h3>
              <p className="wf-safety" role="note">
                {fieldSet === KIDS_FIELDS
                  ? 'A professional carpenter or qualified adult supervises all cutting, drilling, lifting, structural work and any hazardous tool use. Children never use dangerous tools unsupervised.'
                  : 'Adults handle cutting, drilling, lifting and structural work; everyone gets a safe, age-appropriate role.'}
              </p>
              <div className="wf-grid">
                {fieldSet.map(([k, l, type, , opts]) => (
                  <label key={k} className={`f-field${errors[k] && touched ? ' has-error' : ''}`}>
                    <span className="f-label">{l}</span>
                    {type === 'select'
                      ? <select value={campaign[k] ?? ''} onChange={(e) => setCampaign((c) => ({ ...c, [k]: e.target.value }))}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
                      : <input type={type} min={type === 'number' ? (k === 'groupSize' ? 2 : 1) : undefined} max={k === 'groupSize' ? 10 : undefined} value={campaign[k] ?? ''} onChange={(e) => setCampaign((c) => ({ ...c, [k]: e.target.value }))} />}
                    {touched && errors[k] && <small className="f-error">{errors[k]}</small>}
                  </label>
                ))}
              </div>
            </div>
          )}

          <h3 className="studio-sub">Reference images</h3>
          <p className="muted">Designs, materials or styles you like — not your own space. Up to {maxRefs}.</p>
          {fileTiles(refFiles, 'reference', 'Reference image', '🖼️', maxRefs, draft?.existingRefs || 0)}

          <h3 className="studio-sub">Details</h3>
          <div className="wf-grid">
            <label className="f-field"><span className="f-label">Project name</span><input value={form.projectName} maxLength={120} onChange={set('projectName')} placeholder="Back garden renovation" /></label>
            <label className="f-field"><span className="f-label">Picture style</span><select value={form.outputType} onChange={set('outputType')}>{OUTPUT_TYPES.map((o) => <option key={o}>{o}</option>)}</select></label>
          </div>
          <label className="f-field"><span className="f-label">Anything else?</span>
            <textarea rows={2} maxLength={800} value={form.additionalDetail} onChange={set('additionalDetail')} placeholder="Materials, climate concerns, constraints or style" />
          </label>
          <div className="wf-grid">
            {GENERAL_FIELDS.map(([k, l]) => <label key={k} className="f-field"><span className="f-label">{l}</span><input value={general[k]} maxLength={200} onChange={(e) => setGeneral((g) => ({ ...g, [k]: e.target.value }))} /></label>)}
          </div>

          <h3 className="studio-sub">Budget</h3>
          <div className="wf-grid">
            <label className={`f-field${touched && errors.budget ? ' has-error' : ''}`}><span className="f-label">Maximum budget</span>
              <input type="number" min="1" step="1" inputMode="decimal" value={form.maxBudget} onChange={set('maxBudget')} placeholder="5000" />
              {touched && errors.budget && <small className="f-error">{errors.budget}</small>}
            </label>
            <label className={`f-field${touched && errors.currency ? ' has-error' : ''}`}><span className="f-label">Currency</span>
              <select value={form.currency} onChange={set('currency')} disabled={form.maxBudget === ''}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
          </div>
          <p className="muted wf-hint">The budget guides the design. It is not a quotation.</p>

          {!guest && <fieldset className="wf-mode" disabled={!!draft && !draft.canChangeMode}>
            <legend className="f-label">How should it be made?</legend>
            {['Auto', 'Manual'].map((m) => (
              <label key={m} className={`chip${mode === m ? ' sel' : ''}`}><input type="radio" name="wf-mode" value={m} checked={mode === m} onChange={() => setForm((f) => ({ ...f, mode: m }))} />
                {m === 'Auto' ? 'Straight away (AI)' : 'Our team reviews first'}</label>
            ))}
          </fieldset>}
        </details>
      </div>

      <aside className="studio-summary card">
        <h2>Ready?</h2>
        <ul className="studio-check">
          <li className={sitePhotoDone ? 'ok' : ''}>{sitePhotoDone ? '✓' : '○'} Photo of your space</li>
          <li className={category ? 'ok' : ''}>{category ? '✓' : '○'} {category ? `${category.icon} ${category.label}` : 'What to design'}</li>
          <li className={form.prompt.trim() ? 'ok' : ''}>{form.prompt.trim() ? '✓' : '○'} Your idea</li>
        </ul>
        {!guest && quotaKnown && <p className="muted wf-hint">Designs left: <b>{draft.remainingQuota}</b></p>}
        {noQuota && <p className="enq-error" role="alert">You have no AI design quota remaining. Upgrade your membership or wait for your next allocation.</p>}
        {submitError && <p className="enq-error" role="alert">{submitError}</p>}
        <button type="submit" className="btn btn-primary btn-block studio-go" disabled={!canSubmit} aria-busy={submitting}>
          {submitting ? <><span className="try-btn-spinner" aria-hidden="true" /> Sending…</> : draft?.status === 'ChangesRequested' ? 'Resubmit my design' : '✨ Create my design'}
        </button>
        {!canSubmit && !submitting && <p className="muted studio-missing">{uploading ? 'Waiting for the photo to upload…' : failedUploads ? 'Retry or remove the failed upload.' : Object.values(errors)[0] || (draft ? '' : 'Start by adding a photo of your space.')}</p>}
        {guest && <p className="muted wf-hint">Using it as a guest: designs stay on this device. <Link to="/login" state={{ from: '/design-studio' }}>Sign in</Link> to keep them.</p>}
      </aside>
    </form>
  );
}
