// /weekend-transformations — before/after gallery by category. Every item: before & after photos,
// description, materials, indicative budget, workshop suggestion, Create Similar Design and Share.
// Real customer projects from the API (with before & after photos) are added when available.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import BeforeAfter from '../../components/common/BeforeAfter.jsx';
import Img from '../../components/common/Img.jsx';
import { GALLERY, GALLERY_CATEGORIES, categoryForProject } from '../../data/gallery.js';
import { projectService } from '../../services/projectService.js';
import { track } from '../../services/analytics.js';
import { useToast } from '../../context/ToastContext.jsx';
import usePageSeo, { breadcrumbs } from '../../hooks/usePageSeo.js';
import { NextSteps } from '../../features/ideas/IdeaParts.jsx';
import '../../styles/ideas.css';
import '../../styles/gallery.css';

const ORIGIN = 'https://weekend-live.com';
const STUDIO_FOR = { 'house-numbers': 'product', pergolas: 'pergola', gazebos: 'gazebo', terraces: 'terrace', gardens: 'terrace', 'outdoor-kitchens': 'terrace', farmhouses: 'gazebo', 'senior-friendly': 'senior', exteriors: 'elevation' };

/** Customer projects from the API that have both photos, shaped like gallery items. */
function useCustomerProjects() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const ctrl = new AbortController();
    projectService.gallery({ signal: ctrl.signal }).then((r) => {
      if (ctrl.signal.aborted || !r?.success || !Array.isArray(r.data)) return;
      setItems(r.data.filter((p) => p.id && p.title && p.image && p.before).map((p) => {
        const category = categoryForProject(p) || 'gardens';
        return {
          id: `project-${p.id}`, category, categoryLabel: GALLERY_CATEGORIES.find(([c]) => c === category)?.[1] || '', title: p.title,
          beforeSrc: p.before, afterSrc: p.image, description: p.text || '', materials: p.materials || [], budget: '', location: p.location,
          workshop: ['/workshops', 'Weekend workshops'], similar: `/design-studio?category=${STUDIO_FOR[category]}&goal=transform`, guide: `/projects/${encodeURIComponent(p.id)}`, real: true,
        };
      }));
    }).catch(() => {});
    return () => ctrl.abort();
  }, []);
  return items;
}

async function shareItem(item, toast) {
  const url = `${window.location.origin}/weekend-transformations#${item.id}`;
  track('share', { content_type: 'gallery', item_id: item.id, category: item.category });
  try {
    if (navigator.share) { await navigator.share({ title: `${item.title} — Weekend-Live`, text: item.description.slice(0, 140), url }); return; }
    await navigator.clipboard.writeText(url);
    toast('Link copied — paste it anywhere to share.');
  } catch (e) {
    if (e?.name !== 'AbortError') toast(`Copy this link to share: ${url}`);
  }
}

function GalleryCard({ item, eager = false }) {
  const { toast } = useToast();
  const compared = useRef(false);
  const onCompare = () => { if (!compared.current) { compared.current = true; track('gallery_interaction', { action: 'compare', item_id: item.id, category: item.category }); } };
  return (
    <article className="idea-card gallery-card" id={item.id} tabIndex={-1}>
      <div className="idea-card-img" onPointerDown={onCompare} onKeyDown={onCompare}>
        {item.before || item.beforeSrc
          ? <BeforeAfter before={item.before} after={item.after} beforeSrc={item.beforeSrc} afterSrc={item.afterSrc} alt={`${item.title} — before and after`} eager={eager} sizes="(max-width: 760px) 100vw, 33vw" />
          : <Img name={item.after} alt={`${item.title} — finished project`} eager={eager} fetchpriority={eager ? 'high' : undefined} sizes="(max-width: 760px) 100vw, 33vw" />}
      </div>
      <div className="idea-card-body">
        <p className="gallery-cat">{item.categoryLabel}{item.real ? ' · Customer project' : ''}{item.location ? ` · ${item.location}` : ''}</p>
        <h2 className="idea-card-title"><Link to={item.guide}>{item.title}</Link></h2>
        <p>{item.description}</p>
        <dl className="idea-facts">
          {item.budget && <div><dt>Budget range</dt><dd>{item.budget} <small className="muted">(indicative)</small></dd></div>}
          <div><dt>Learn to build</dt><dd><Link to={item.workshop[0]}>{item.workshop[1]}</Link></dd></div>
        </dl>
        {item.materials.length > 0 && (
          <div className="gallery-materials"><span>Materials</span><ul>{item.materials.map((m) => <li key={m}>{m}</li>)}</ul></div>
        )}
        <div className="idea-card-actions">
          <Link className="btn btn-primary btn-small" to={item.similar} onClick={() => track('gallery_create_similar', { item_id: item.id, category: item.category })}>Create Similar Design</Link>
          <button type="button" className="btn btn-outline btn-small" onClick={() => shareItem(item, toast)} aria-label={`Share ${item.title}`}>Share</button>
        </div>
      </div>
    </article>
  );
}

export default function GalleryPage() {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const live = useCustomerProjects();
  const category = GALLERY_CATEGORIES.some(([c]) => c === params.get('category')) ? params.get('category') : '';
  const all = useMemo(() => [...live, ...GALLERY], [live]);
  const counts = useMemo(() => all.reduce((c, g) => ({ ...c, [g.category]: (c[g.category] || 0) + 1 }), {}), [all]);
  const items = category ? all.filter((g) => g.category === category) : all;

  usePageSeo({
    description: 'Weekend Transformations: before and after pergolas, gazebos, terraces, gardens, outdoor kitchens, farmhouses, house numbers and senior-friendly homes in Bhubaneswar and Odisha — with materials, budgets and a Create Similar Design button.',
    path: '/weekend-transformations',
    jsonLd: [
      breadcrumbs([['Home', '/'], ['Weekend Transformations', '/weekend-transformations']]),
      {
        '@type': 'ItemList', name: 'Weekend Transformations',
        itemListElement: GALLERY.map((g, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'ImageObject', name: g.title, caption: g.description, contentUrl: `${ORIGIN}/images/${g.after}-1280.webp`, thumbnailUrl: `${ORIGIN}/images/${g.after}-640.webp`, url: `${ORIGIN}/weekend-transformations#${g.id}` },
        })),
      },
    ],
  });

  // A shared link (#item) opens on that item, whatever filter was set.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } }, 300);
    return () => clearTimeout(t);
  }, [hash, live.length]);

  const setCategory = (c) => {
    track('gallery_filter', { category: c || 'all' });
    setParams(c ? { category: c } : {}, { replace: true });
  };

  return (
    <PageShell className="ideas-page" title="Weekend Transformations" eyebrow="Before & after gallery" crumbs={[[null, 'Weekend Transformations']]}
      intro="Real spaces, transformed in a few weekends. Drag each slider to compare, see the materials and budget, then create a similar design for your own space.">
      <div className="gallery-filters" role="group" aria-label="Filter by category">
        <button type="button" aria-pressed={!category} className={!category ? 'sel' : ''} onClick={() => setCategory('')}>All <span>{all.length}</span></button>
        {GALLERY_CATEGORIES.filter(([c]) => counts[c]).map(([c, label, icon]) => (
          <button key={c} type="button" aria-pressed={category === c} className={category === c ? 'sel' : ''} onClick={() => setCategory(c)}>
            <span aria-hidden="true">{icon}</span> {label} <span>{counts[c]}</span>
          </button>
        ))}
      </div>

      <p className="muted gallery-note">Example photos are illustrative. Budgets are indicative and depend on size, materials and site.</p>
      <ul className="idea-grid">{items.map((g, i) => <li key={g.id}><GalleryCard item={g} eager={i === 0} /></li>)}</ul>

      <div className="ideas-band">
        <div>
          <h2>Your space could be next</h2>
          <p>Upload a photo of your terrace, garden or home and see it transformed before you build.</p>
        </div>
        <Link className="btn btn-primary" to="/design-studio?goal=transform">Upload My Space</Link>
      </div>

      <NextSteps items={[
        ['/transform-my-space', 'Transform My Space', 'Ideas and guides for every space', '🏡'],
        ['/diy-ideas', 'DIY Ideas', 'Projects to build yourself', '⭐'],
        ['/workshops', 'Join a Workshop', 'Learn to build with us', '🔨'],
      ]} />
    </PageShell>
  );
}
