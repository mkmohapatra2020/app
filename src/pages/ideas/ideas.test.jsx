/** DIY Ideas / Transform My Space: cards, SEO pages and the Design Studio hand-off. */
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, flush } from '../../features/realEstate/__tests__/helpers.tsx';
import { DIY_IDEAS, TRANSFORMATIONS, studioLink } from '../../data/ideas.js';
import { STUDIO_CATEGORIES } from '../../data/studioCategories.js';
import { mainNav } from '../../data/site.js';
import DiyIdeasPage from './DiyIdeasPage.jsx';
import DiyIdeaPage from './DiyIdeaPage.jsx';
import TransformPage from './TransformPage.jsx';
import TransformDetailPage from './TransformDetailPage.jsx';

let view = null;
afterEach(() => { view?.unmount(); view = null; document.head.querySelectorAll('script[data-page-seo]').forEach((s) => s.remove()); });

describe('ideas data', () => {
  it('has 12 DIY ideas and 12 transformations, each mapped to a real Design Studio category', () => {
    const codes = new Set(STUDIO_CATEGORIES.map((c) => c.code));
    expect(DIY_IDEAS).toHaveLength(12);
    expect(TRANSFORMATIONS).toHaveLength(12);
    for (const i of [...DIY_IDEAS, ...TRANSFORMATIONS]) {
      expect(codes.has(i.studio)).toBe(true);
      expect(i.faqs.length).toBeGreaterThan(0);
      expect(i.steps.length).toBeGreaterThan(0);
    }
  });

  it('links into Design Studio with goal, category and the suggested idea', () => {
    const url = new URL(studioLink({ studio: 'product', prompt: 'Design a house number sign', goal: 'build' }), 'https://x');
    expect(url.pathname).toBe('/design-studio');
    expect(Object.fromEntries(url.searchParams)).toEqual({ category: 'product', idea: 'Design a house number sign', goal: 'build' });
  });

  it('adds DIY Ideas and Transform My Space to the menu and keeps every existing item', () => {
    expect(mainNav.map((m) => m.label)).toEqual(['DIY Ideas', 'Transform My Space', 'DIY Workshops', 'Outdoor', 'Seniors', 'Kids', 'Design Studio']);
    expect(mainNav.find((m) => m.key === 'studio').to).toBe('/design-studio');
  });
});

describe('pages', () => {
  it('DIY Ideas lists every project with Visualize My Version, and adds structured data', async () => {
    view = await render(<MemoryRouter><DiyIdeasPage /></MemoryRouter>);
    await flush();
    expect(document.querySelector('h1')?.textContent).toBe('What Would You Like To Build This Weekend?');
    const visualize = [...document.querySelectorAll('a')].filter((a) => a.textContent === 'Visualize My Version');
    expect(visualize).toHaveLength(12);
    expect(visualize[0].getAttribute('href')).toContain('/design-studio?category=product');
    const types = [...document.head.querySelectorAll('script[data-page-seo]')].map((s) => JSON.parse(s.textContent)['@type']);
    expect(types).toEqual(expect.arrayContaining(['BreadcrumbList', 'ItemList', 'FAQPage']));
  });

  it('a DIY idea page has how-to steps, FAQs and HowTo data; unknown ideas show Not found', async () => {
    view = await render(<MemoryRouter initialEntries={['/diy-ideas/house-numbers']}><Routes><Route path="/diy-ideas/:slug" element={<DiyIdeaPage />} /></Routes></MemoryRouter>);
    await flush();
    expect(document.querySelector('h1')?.textContent).toBe('House Numbers — DIY Project');
    expect(document.querySelectorAll('[aria-labelledby="howto-h"] .ideas-steps li').length).toBe(6);
    expect(document.querySelector('#visualise-h')?.textContent).toBe('How to visualise your house numbers before you build');
    const types = [...document.head.querySelectorAll('script[data-page-seo]')].map((s) => JSON.parse(s.textContent)['@type']);
    expect(types).toEqual(expect.arrayContaining(['BreadcrumbList', 'HowTo', 'FAQPage']));
    view.unmount();
    view = await render(<MemoryRouter initialEntries={['/diy-ideas/nope']}><Routes><Route path="/diy-ideas/:slug" element={<DiyIdeaPage />} /></Routes></MemoryRouter>);
    await flush();
    expect(document.body.textContent).toMatch(/not found|404/i);
  });

  it('every DIY idea and transformation page has 1000+ words of its own (related cards excluded)', async () => {
    const words = () => {
      const root = document.body.cloneNode(true);
      root.querySelectorAll('[aria-labelledby="related-h"]').forEach((n) => n.remove());
      root.querySelectorAll('*').forEach((n) => n.append(' '));
      return root.textContent.split(/\s+/).filter(Boolean).length;
    };
    const short = [];
    for (const [base, list, Page] of [['/diy-ideas', DIY_IDEAS, DiyIdeaPage], ['/transform-my-space', TRANSFORMATIONS, TransformDetailPage]]) {
      for (const { slug } of list) {
        view = await render(<MemoryRouter initialEntries={[`${base}/${slug}`]}><Routes><Route path={`${base}/:slug`} element={<Page />} /></Routes></MemoryRouter>);
        await flush();
        const n = words();
        if (n < 1000) short.push(`${slug}: ${n}`);
        view.unmount(); view = null;
      }
    }
    expect(short).toEqual([]);
  });

  it('Transform My Space shows 12 spaces with budgets and Transform My Space buttons', async () => {
    view = await render(<MemoryRouter><TransformPage /></MemoryRouter>);
    await flush();
    expect(document.querySelector('h1')?.textContent).toBe('See What Your Space Could Become');
    expect([...document.querySelectorAll('.idea-card a')].filter((a) => a.textContent === 'Transform My Space')).toHaveLength(12);
    expect(document.body.textContent).toContain('(indicative)');
  });
});
