// Analytics: page views and the key events from the platform plan (DIY Ideas / Transform My Space
// visits, workshop signups, gallery engagement, image downloads, Design Studio opens and submissions,
// search, popular categories and transformations, returning visitors).
//
// Google Analytics 4 loads only when VITE_GA_MEASUREMENT_ID is set at build time (e.g. G-XXXXXXX), and
// only after the page has loaded, so it never slows the first paint. Every event is also pushed to
// window.dataLayer, so Google Tag Manager can be used instead. With no ID set, nothing is sent anywhere.
// No personal data (names, emails, phone numbers, prompts) is ever passed to track().

const GA_ID = (import.meta.env?.VITE_GA_MEASUREMENT_ID || '').trim();
let started = false;

function gtag() { window.dataLayer = window.dataLayer || []; window.dataLayer.push(arguments); } // eslint-disable-line prefer-rest-params

/** Which part of the site a path belongs to — reported with every page view. */
export function pageGroup(path = '/') {
  const p = path.split('?')[0];
  if (p === '/') return 'home';
  if (p.startsWith('/diy-ideas')) return 'diy_ideas';
  if (p.startsWith('/transform-my-space')) return 'transform_my_space';
  if (p.startsWith('/weekend-transformations')) return 'gallery';
  if (p.startsWith('/design-studio')) return 'design_studio';
  if (p.startsWith('/workshops') || p.startsWith('/learn/workshops')) return 'workshops';
  if (p.startsWith('/search')) return 'search';
  if (/-(bhubaneswar|odisha)$/.test(p)) return 'local';
  return p.split('/')[1] || 'other';
}

/** Counts visits on this device so reports can split new and returning visitors. */
function visitorType() {
  try {
    const n = Number(localStorage.getItem('wl-visits') || 0) + (sessionStorage.getItem('wl-visit') ? 0 : 1);
    sessionStorage.setItem('wl-visit', '1');
    localStorage.setItem('wl-visits', String(n));
    return n > 1 ? 'returning' : 'new';
  } catch { return 'unknown'; }
}

/** Starts analytics once (called from App). Safe to call when no measurement ID is configured. */
export function initAnalytics() {
  if (started || typeof window === 'undefined') return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  gtag('set', 'user_properties', { visitor_type: visitorType() });
  if (!GA_ID) return;
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });
  };
  if (document.readyState === 'complete') setTimeout(load, 1500);
  else window.addEventListener('load', () => setTimeout(load, 1500), { once: true });
}

/** Sends one event. `params` must not contain personal data. */
export function track(name, params = {}) {
  if (typeof window === 'undefined') return;
  gtag('event', name, params);
}

/** Page view for the current route, with its site section. */
export function trackPageView(path, { search = '', title = document.title } = {}) {
  const group = pageGroup(path);
  track('page_view', { page_path: path, page_title: title, page_group: group });
  if (group === 'design_studio') {
    // Where the visitor came from: the category / goal an idea or gallery card pre-selected (never the typed text).
    const q = new URLSearchParams(search);
    track('studio_open', { page_path: path, category: q.get('category') || '', goal: q.get('goal') || '', from_idea: q.has('idea') });
  }
  if (group === 'local') track('local_page_view', { page_path: path });
}
