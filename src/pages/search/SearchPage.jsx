// /search?q= — site-wide search across DIY ideas, transformations, local pages, Design Studio
// categories, gallery, pages, and live workshops / articles / projects from the API.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import Img from '../../components/common/Img.jsx';
import usePageSeo from '../../hooks/usePageSeo.js';
import { workshopService } from '../../services/workshopService.js';
import { contentService } from '../../services/contentService.js';
import { projectService } from '../../services/projectService.js';
import { SEARCH_TYPES, articleEntries, projectEntries, searchEntries, staticEntries, workshopEntries } from '../../features/search/searchIndex.js';
import '../../styles/ideas.css';
import '../../styles/search.css';
import { track } from '../../services/analytics.js';

const SUGGESTIONS = ['Pergola', 'Gazebo', 'Terrace', 'Roof garden', 'Kids', 'Senior', 'Bench', 'Workshop'];
const PAGE = 30;
const LABEL = Object.fromEntries(SEARCH_TYPES.map(([t, l, i]) => [t, [l, i]]));

/** Live workshops, articles and projects — loaded once per visit; any that fail are simply left out. */
function useLiveEntries() {
  const [live, setLive] = useState([]);
  useEffect(() => {
    const ctrl = new AbortController();
    const signal = ctrl.signal;
    const load = (p, map) => p.then((r) => (r?.success && Array.isArray(r.data) ? map(r.data) : [])).catch(() => []);
    Promise.all([
      load(workshopService.list({ signal }), workshopEntries),
      load(contentService.articles({ signal }), articleEntries),
      load(projectService.gallery({ signal }), projectEntries),
    ]).then((groups) => { if (!signal.aborted) setLive(groups.flat()); });
    return () => ctrl.abort();
  }, []);
  return live;
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const type = params.get('type') || '';
  const [text, setText] = useState(q);
  const [shown, setShown] = useState(PAGE);
  const input = useRef(null);
  const live = useLiveEntries();

  usePageSeo({ description: 'Search Weekend-Live: DIY ideas, transformations, workshops, guides, projects and Design Studio categories.', path: '/search' });
  // Search result pages should not be indexed.
  useEffect(() => {
    const m = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex, follow' });
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  useEffect(() => { setText(q); setShown(PAGE); }, [q, type]);
  useEffect(() => { input.current?.focus(); }, []);
  // Update the URL as the visitor types (short pause), replacing history so Back leaves the page.
  useEffect(() => {
    if (text === q) return undefined;
    const t = setTimeout(() => setParams((p) => { const n = new URLSearchParams(p); if (text.trim()) n.set('q', text); else n.delete('q'); n.delete('type'); return n; }, { replace: true }), 250);
    return () => clearTimeout(t);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  const all = useMemo(() => searchEntries([...staticEntries(), ...live], q), [q, live]);
  const counts = useMemo(() => all.reduce((c, r) => ({ ...c, [r.type]: (c[r.type] || 0) + 1 }), {}), [all]);
  const results = type ? all.filter((r) => r.type === type) : all;
  // Record a search once the visitor stops typing (not every keystroke).
  useEffect(() => {
    if (!q.trim()) return undefined;
    const t = setTimeout(() => track('search', { search_term: q.trim().slice(0, 100), results: all.length }), 1200);
    return () => clearTimeout(t);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const setType = (t) => setParams((p) => { const n = new URLSearchParams(p); if (t) n.set('type', t); else n.delete('type'); return n; }, { replace: true });

  return (
    <PageShell className="ideas-page search-page" title="Search" eyebrow="Weekend-Live" crumbs={[[null, 'Search']]}
      intro="Find DIY ideas, transformations, workshops, guides, projects and Design Studio categories.">
      <form role="search" className="search-form" onSubmit={(e) => { e.preventDefault(); setParams(text.trim() ? { q: text } : {}); }}>
        <label htmlFor="site-search" className="sr-only">Search Weekend-Live</label>
        <input id="site-search" ref={input} type="search" value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Try pergola, terrace, kids, senior…" autoComplete="off" enterKeyHint="search" />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {!q && (
        <div className="search-suggest">
          <p>Popular searches</p>
          <ul>{SUGGESTIONS.map((s) => <li key={s}><Link to={`/search?q=${encodeURIComponent(s)}`}>{s}</Link></li>)}</ul>
        </div>
      )}

      {q && (
        <>
          <p className="search-count" role="status" aria-live="polite">
            {all.length ? `${all.length} result${all.length === 1 ? '' : 's'} for “${q}”` : `No results for “${q}”`}
          </p>
          {all.length > 0 && (
            <div className="search-types" role="group" aria-label="Filter results">
              <button type="button" aria-pressed={!type} className={!type ? 'sel' : ''} onClick={() => setType('')}>All <span>{all.length}</span></button>
              {SEARCH_TYPES.filter(([t]) => counts[t]).map(([t, label, icon]) => (
                <button key={t} type="button" aria-pressed={type === t} className={type === t ? 'sel' : ''} onClick={() => setType(t)}>
                  <span aria-hidden="true">{icon}</span> {label} <span>{counts[t]}</span>
                </button>
              ))}
            </div>
          )}

          {results.length > 0 ? (
            <ul className="search-results">
              {results.slice(0, shown).map((r) => (
                <li key={r.type + r.to + r.title}>
                  <Link to={r.to} className="search-result">
                    <span className="search-thumb" aria-hidden="true">
                      {r.image ? <Img name={r.image} alt="" sizes="96px" /> : r.remoteImage ? <img src={r.remoteImage} alt="" loading="lazy" /> : <span>{r.icon}</span>}
                    </span>
                    <span className="search-body">
                      <span className="search-type">{LABEL[r.type]?.[0]}</span>
                      <strong>{r.title}</strong>
                      {r.text && <span className="search-text">{r.text}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="search-empty">
              <p>Try a shorter word or one of these:</p>
              <ul>{SUGGESTIONS.map((s) => <li key={s}><Link to={`/search?q=${encodeURIComponent(s)}`}>{s}</Link></li>)}</ul>
              <p>Or describe your idea in <Link to="/design-studio">Design Studio</Link> and see it on a photo of your space.</p>
            </div>
          )}
          {results.length > shown && <button type="button" className="btn btn-outline search-more" onClick={() => setShown((n) => n + PAGE)}>Show more results</button>}
        </>
      )}
    </PageShell>
  );
}
