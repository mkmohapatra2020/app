/** Weekend Transformations gallery and analytics helpers. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, flush } from '../../features/realEstate/__tests__/helpers.tsx';
import { GALLERY, GALLERY_CATEGORIES, categoryForProject } from '../../data/gallery.js';
import { pageGroup, track, trackPageView } from '../../services/analytics.js';
import { sitemapPaths } from '../../../scripts/generate-sitemap.mjs';
import { searchEntries, staticEntries } from '../../features/search/searchIndex.js';

vi.mock('../../services/projectService.js', () => ({
  projectService: {
    gallery: vi.fn(async () => ({ success: true, data: [
      { id: 7, title: 'Terrace pergola for the Das family', image: 'https://x.test/after.jpg', before: 'https://x.test/before.jpg', tags: ['pergola'], text: 'Shade over a bare roof.', materials: ['Teak'] },
      { id: 8, title: 'No before photo', image: 'https://x.test/a.jpg', before: '' },
    ] })),
  },
}));

const { default: GalleryPage } = await import('./GalleryPage.jsx');

let view = null;
beforeEach(() => { window.dataLayer = []; });
afterEach(() => { view?.unmount(); view = null; document.head.querySelectorAll('script[data-page-seo]').forEach((s) => s.remove()); });

const events = () => window.dataLayer.filter((a) => a[0] === 'event').map((a) => [a[1], a[2]]);

describe('gallery data', () => {
  it('covers every category from the plan with complete items', () => {
    const cats = new Set(GALLERY.map((g) => g.category));
    for (const [c] of GALLERY_CATEGORIES) expect(cats.has(c), c).toBe(true);
    for (const g of GALLERY) {
      expect(g.after, g.id).toBeTruthy();
      expect(g.description.length, g.id).toBeGreaterThan(40);
      expect(g.materials.length, g.id).toBeGreaterThan(0);
      expect(g.budget, g.id).toBeTruthy();
      expect(g.similar, g.id).toMatch(/^\/design-studio\?/);
    }
    expect(new Set(GALLERY.map((g) => g.id)).size).toBe(GALLERY.length);
  });

  it('maps customer projects to a category', () => {
    expect(categoryForProject({ title: 'Garden gazebo', tags: [] })).toBe('gazebos');
    expect(categoryForProject({ title: 'Roof terrace', tags: [] })).toBe('terraces');
  });

  it('is in the sitemap and site search', () => {
    expect(sitemapPaths()).toContain('/weekend-transformations');
    const hits = searchEntries(staticEntries(), 'pergola before after');
    expect(hits.some((h) => h.to.startsWith('/weekend-transformations#'))).toBe(true);
  });
});

describe('gallery page', () => {
  it('renders every item, customer projects with both photos, CTAs and ImageObject data', async () => {
    view = await render(<MemoryRouter initialEntries={['/weekend-transformations']}><GalleryPage /></MemoryRouter>);
    await flush();
    expect(document.querySelector('h1')?.textContent).toBe('Weekend Transformations');
    const cards = document.querySelectorAll('.gallery-card');
    expect(cards.length).toBe(GALLERY.length + 1);
    expect(document.body.textContent).toContain('Terrace pergola for the Das family');
    expect(document.body.textContent).not.toContain('No before photo');
    expect([...document.querySelectorAll('a')].filter((a) => a.textContent === 'Create Similar Design').length).toBe(cards.length);
    expect(document.querySelectorAll('button[aria-label^="Share "]').length).toBe(cards.length);
    const data = [...document.head.querySelectorAll('script[data-page-seo]')].map((s) => JSON.parse(s.textContent));
    const list = data.flat().find((d) => d['@type'] === 'ItemList');
    expect(list.itemListElement[0].item['@type']).toBe('ImageObject');
  });

  it('filters by category and tracks the filter and Create Similar clicks', async () => {
    view = await render(<MemoryRouter initialEntries={['/weekend-transformations']}><GalleryPage /></MemoryRouter>);
    await flush();
    const btn = [...document.querySelectorAll('.gallery-filters button')].find((b) => b.textContent.includes('Gazebos'));
    await act(async () => { btn.click(); });
    expect(btn.getAttribute('aria-pressed')).toBe('true');
    const shown = document.querySelectorAll('.gallery-card');
    expect(shown.length).toBe(GALLERY.filter((g) => g.category === 'gazebos').length);
    expect(events()).toContainEqual(['gallery_filter', { category: 'gazebos' }]);
    const cta = [...document.querySelectorAll('a')].find((a) => a.textContent === 'Create Similar Design');
    await act(async () => { cta.click(); });
    expect(events().some(([n]) => n === 'gallery_create_similar')).toBe(true);
  });
});

describe('analytics', () => {
  it('groups pages by site section', () => {
    expect(pageGroup('/')).toBe('home');
    expect(pageGroup('/diy-ideas/garden-planter')).toBe('diy_ideas');
    expect(pageGroup('/transform-my-space')).toBe('transform_my_space');
    expect(pageGroup('/weekend-transformations')).toBe('gallery');
    expect(pageGroup('/design-studio')).toBe('design_studio');
    expect(pageGroup('/pergola-design-bhubaneswar')).toBe('local');
    expect(pageGroup('/workshops/12')).toBe('workshops');
  });

  it('pushes events to the dataLayer and adds studio_open / local_page_view', () => {
    track('image_download', { item_id: 'x' });
    trackPageView('/design-studio', { search: '?category=pergola&goal=transform&idea=x', title: 't' });
    trackPageView('/gazebo-design-bhubaneswar', { title: 't' });
    const e = events();
    expect(e[0]).toEqual(['image_download', { item_id: 'x' }]);
    expect(e).toContainEqual(['studio_open', { page_path: '/design-studio', category: 'pergola', goal: 'transform', from_idea: true }]);
    expect(e.some(([n, p]) => n === 'page_view' && p.page_group === 'local')).toBe(true);
    expect(e.some(([n]) => n === 'local_page_view')).toBe(true);
  });
});
