import { useEffect } from 'react';

const ORIGIN = 'https://weekend-live.com';
const DEFAULT_DESCRIPTION = 'Weekend-Live helps families in Odisha learn DIY skills, build outdoor spaces and make homes safe for all generations — workshops, decks, pergolas, gazebos and senior home improvements in Bhubaneswar.';

function setMeta(selector, attr, value, create) {
  let el = document.head.querySelector(selector);
  if (!el && value) { el = create(); document.head.appendChild(el); }
  if (el) el.setAttribute(attr, value);
  return el;
}

/**
 * Per-page SEO for client-rendered pages: meta description, canonical URL and JSON-LD structured
 * data (schema.org). Everything is restored / removed when the page unmounts.
 *   usePageSeo({ description, path: '/diy-ideas', jsonLd: [{ '@type': 'BreadcrumbList', ... }] })
 */
export default function usePageSeo({ description, path, jsonLd = [] }) {
  const key = JSON.stringify([description, path, jsonLd]);
  useEffect(() => {
    const desc = document.head.querySelector('meta[name="description"]');
    const previous = desc?.getAttribute('content') || DEFAULT_DESCRIPTION;
    if (description) setMeta('meta[name="description"]', 'content', description, () => Object.assign(document.createElement('meta'), { name: 'description' }));
    const canonical = path ? setMeta('link[rel="canonical"]', 'href', `${ORIGIN}${path}`, () => Object.assign(document.createElement('link'), { rel: 'canonical' })) : null;
    const scripts = jsonLd.filter(Boolean).map((data) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.dataset.pageSeo = 'true';
      s.textContent = JSON.stringify({ '@context': 'https://schema.org', ...data });
      document.head.appendChild(s);
      return s;
    });
    return () => {
      if (description) setMeta('meta[name="description"]', 'content', previous, () => null);
      if (canonical) canonical.setAttribute('href', `${ORIGIN}/`);
      scripts.forEach((s) => s.remove());
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
}

/** schema.org helpers */
export const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${ORIGIN}${path}` })),
});
export const faqPage = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
export const howTo = ({ name, description, image, steps, time, supplies = [] }) => ({
  '@type': 'HowTo',
  name,
  description,
  ...(image ? { image: `${ORIGIN}/images/${image}-1280.webp` } : {}),
  ...(time ? { totalTime: time } : {}),
  supply: supplies.map((s) => ({ '@type': 'HowToSupply', name: s })),
  step: steps.map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
});
export const itemList = (items) => ({
  '@type': 'ItemList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, url: `${ORIGIN}${path}` })),
});

/** Local landing pages: a Service offered by the business, with its address, phone and area served. */
export const localService = ({ name, description, path, image, areaServed, contact }) => ({
  '@type': 'Service',
  name,
  description,
  url: `${ORIGIN}${path}`,
  ...(image ? { image: `${ORIGIN}/images/${image}-1280.webp` } : {}),
  areaServed: areaServed.map((a) => ({ '@type': 'Place', name: a })),
  provider: {
    '@type': 'LocalBusiness',
    name: 'Weekend-Live',
    url: ORIGIN,
    image: `${ORIGIN}/logo.webp`,
    telephone: contact.phone,
    email: contact.email,
    address: { '@type': 'PostalAddress', streetAddress: contact.address[0], addressLocality: 'Bhubaneswar', addressRegion: 'Odisha', addressCountry: 'IN' },
  },
});
