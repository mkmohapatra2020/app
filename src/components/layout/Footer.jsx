import { Link } from 'react-router-dom';
import { contact, footerLinks, footerMore, tagline } from '../../data/site.js';
import { LOCAL_SLUGS } from '../../data/localSlugs.js';
import { THEMES, useTheme } from '../../theme/theme.js';

export default function Footer() {
  const socials = Object.entries(contact.social).filter(([, url]) => url);
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-logo"><img className="footer-logo-mark" src="/logo-mark.webp" alt="" width="145" height="96" loading="lazy" decoding="async" />Weekend-Live</div>
            <div className="footer-tag">Build • Learn • Live Outdoors</div>
            <p className="footer-mission">{tagline}</p>
          </div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <ul>{footerLinks.map(([href, label]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="More">
            <h2>More</h2>
            <ul className="footer-more">{footerMore.map(([href, label, sub]) => <li key={href}><Link to={href} title={sub}>{label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2>Location</h2>
            <address>{contact.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="footer-contact">
              <li><a href={`mailto:${contact.email}`}>✉️ {contact.email}</a></li>
              {socials.map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noopener">{name}</a></li>)}
            </ul>
          </div>
        </div>
        <nav className="footer-local" aria-label="Local services">
          <h2>Serving Bhubaneswar &amp; Odisha</h2>
          <ul>{LOCAL_SLUGS.map(([slug, label]) => <li key={slug}><Link to={`/${slug}`}>{label}</Link></li>)}</ul>
        </nav>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Weekend-Live · Bhubaneswar, Odisha</span>
          <FooterTheme />
          <span>Map data: <a href="https://github.com/datameet/maps" target="_blank" rel="noopener">DataMeet</a> (CC BY 4.0)</span>
        </div>
      </div>
    </footer>
  );
}

// Light / dark choice (moved here from the top bar to keep the header simple).
function FooterTheme() {
  const { pref, setTheme } = useTheme();
  return (
    <span className="footer-theme" role="radiogroup" aria-label="Colour theme">
      Theme:{' '}
      {THEMES.map((t) => (
        <button key={t.id} type="button" role="radio" aria-checked={pref === t.id} onClick={() => setTheme(t.id)}>{t.label}</button>
      ))}
    </span>
  );
}
