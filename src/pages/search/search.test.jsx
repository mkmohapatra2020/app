/** Site search: ranking, synonyms, coverage of every content type, and the /search page. */
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, flush } from '../../features/realEstate/__tests__/helpers.tsx';
import { SEARCH_TYPES, articleEntries, projectEntries, searchEntries, staticEntries, workshopEntries } from '../../features/search/searchIndex.js';
import SearchPage from './SearchPage.jsx';

let view = null;
afterEach(() => { view?.unmount(); view = null; document.head.querySelectorAll('script[data-page-seo], meta[name="robots"]').forEach((s) => s.remove()); });

describe('search index', () => {
  it('covers ideas, transformations, local pages, Design Studio categories, gallery and pages', () => {
    const types = new Set(staticEntries().map((e) => e.type));
    for (const t of ['idea', 'transformation', 'local', 'studio', 'gallery', 'page']) expect(types.has(t)).toBe(true);
    for (const e of staticEntries()) expect(e.to.startsWith('/')).toBe(true);
    expect(SEARCH_TYPES.map(([t]) => t)).toEqual(expect.arrayContaining(['workshop', 'article', 'project']));
  });

  it('ranks title matches first, handles plurals and everyday words', () => {
    const r = searchEntries(staticEntries(), 'pergolas');
    expect(r[0].title).toMatch(/pergola/i);
    expect(r.some((x) => x.to === '/pergola-design-bhubaneswar')).toBe(true);
    expect(searchEntries(staticEntries(), 'elderly').some((x) => x.to === '/transform-my-space/senior-friendly')).toBe(true);
    expect(searchEntries(staticEntries(), 'roof garden bhubaneswar')[0].to).toBe('/roof-garden-design-bhubaneswar');
    expect(searchEntries(staticEntries(), '')).toEqual([]);
    expect(searchEntries(staticEntries(), 'zzqx')).toEqual([]);
  });

  it('turns live workshops, articles and projects into links', () => {
    const live = [
      ...workshopEntries([{ id: '7', title: 'Bird House Saturday', text: 'Build a bird house', date: '2026-12-12' }, { id: '', title: 'skip' }]),
      ...articleEntries([{ slug: 'wood-care', title: 'Caring for teak', summary: 'Oil twice a year' }]),
      ...projectEntries([{ id: '3', title: 'Patia terrace deck', text: 'WPC deck', tags: ['terrace'] }]),
    ];
    expect(live.map((e) => e.to)).toEqual(['/workshops/7', '/learn/wood-care', '/projects/3']);
    expect(searchEntries(live, 'teak')[0].type).toBe('article');
  });
});

describe('/search page', () => {
  it('shows popular searches with no query, and grouped results with filters for a query', async () => {
    view = await render(<MemoryRouter initialEntries={['/search']}><SearchPage /></MemoryRouter>);
    await flush();
    expect(document.body.textContent).toContain('Popular searches');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex');
    view.unmount();

    view = await render(<MemoryRouter initialEntries={['/search?q=gazebo']}><SearchPage /></MemoryRouter>);
    await flush();
    expect(document.querySelector('.search-count')?.textContent).toMatch(/results? for “gazebo”/);
    const links = [...document.querySelectorAll('.search-result')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(expect.arrayContaining(['/gazebo-design-bhubaneswar', '/transform-my-space/gazebo', '/diy-ideas/mini-gazebos']));
    expect([...document.querySelectorAll('.search-types button')][0].textContent).toMatch(/^All/);
  });
});
