/** Local SEO pages: content length, business details, structured data, links and sitemap. */
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, flush } from '../../features/realEstate/__tests__/helpers.tsx';
import { LOCAL_SLUGS, localFor } from '../../data/localSlugs.js';
import { LOCAL_PAGES } from '../../data/localPages.js';
import { contact } from '../../data/site.js';
import { sitemapPaths } from '../../../scripts/generate-sitemap.mjs';
import LocalPage from './LocalPage.jsx';

let view = null;
afterEach(() => { view?.unmount(); view = null; document.head.querySelectorAll('script[data-page-seo]').forEach((s) => s.remove()); });

const words = () => {
  const root = document.body.cloneNode(true);
  root.querySelectorAll('[aria-labelledby="local-more-h"], .ideas-next').forEach((n) => n.remove());
  root.querySelectorAll('*').forEach((n) => n.append(' '));
  return root.textContent.split(/\s+/).filter(Boolean).length;
};

describe('local SEO pages', () => {
  it('has the seven pages from the plan, each with content', () => {
    expect(LOCAL_SLUGS.map(([, label]) => label)).toEqual([
      'Pergola Design Bhubaneswar', 'Gazebo Design Bhubaneswar', 'DIY Workshops Bhubaneswar', 'Roof Garden Design Bhubaneswar',
      'Outdoor Living Odisha', 'Farmhouse Design Odisha', 'Senior Home Improvements Odisha',
    ]);
    for (const [slug] of LOCAL_SLUGS) expect(LOCAL_PAGES[slug]).toBeTruthy();
  });

  it('every page has 1000+ words, the address and phone, and Service + FAQ structured data', async () => {
    const short = [];
    for (const [slug] of LOCAL_SLUGS) {
      view = await render(<MemoryRouter><LocalPage slug={slug} /></MemoryRouter>);
      await flush();
      const n = words();
      if (n < 1000) short.push(`${slug}: ${n}`);
      expect(document.querySelector('h1')?.textContent).toBe(LOCAL_PAGES[slug].title);
      expect(document.body.textContent).toContain(contact.phone);
      expect(document.body.textContent).toContain(contact.address[0]);
      const data = [...document.head.querySelectorAll('script[data-page-seo]')].map((s) => JSON.parse(s.textContent));
      const service = data.find((d) => d['@type'] === 'Service');
      expect(service.provider['@type']).toBe('LocalBusiness');
      expect(service.provider.telephone).toBe(contact.phone);
      expect(data.map((d) => d['@type'])).toEqual(expect.arrayContaining(['BreadcrumbList', 'FAQPage']));
      view.unmount(); view = null;
      document.head.querySelectorAll('script[data-page-seo]').forEach((s) => s.remove());
    }
    expect(short).toEqual([]);
  });

  it('links related idea pages to their local page, and lists every local page in the sitemap', () => {
    expect(localFor({ transform: 'pergola' })).toEqual(['pergola-design-bhubaneswar', 'Pergola Design Bhubaneswar']);
    expect(localFor({ diy: 'mini-gazebos' })?.[0]).toBe('gazebo-design-bhubaneswar');
    expect(localFor({ transform: 'balcony' })).toBeNull();
    const paths = sitemapPaths();
    for (const [slug] of LOCAL_SLUGS) expect(paths).toContain(`/${slug}`);
    expect(paths).toContain('/diy-ideas/house-numbers');
    expect(paths.some((p) => /admin|profile|checkout|real-estate/.test(p))).toBe(false);
  });
});
