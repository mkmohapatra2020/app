// Local SEO landing page (/pergola-design-bhubaneswar, /outdoor-living-odisha, ...): one service in one
// place, with the business address and phone, areas served, related ideas and the Design Studio hand-off.
import { Link } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import Img from '../../components/common/Img.jsx';
import NotFoundPage from '../NotFoundPage.jsx';
import { contact } from '../../data/site.js';
import { studioLink } from '../../data/ideas.js';
import { LOCAL_SLUGS } from '../../data/localSlugs.js';
import { LOCAL_PAGES, areasFor } from '../../data/localPages.js';
import usePageSeo, { breadcrumbs, faqPage, localService } from '../../hooks/usePageSeo.js';
import { Faqs, GuideSections, NextSteps } from '../../features/ideas/IdeaParts.jsx';
import '../../styles/ideas.css';

export default function LocalPage({ slug }) {
  const page = LOCAL_PAGES[slug];
  const areas = page ? areasFor(page) : [];
  usePageSeo(page ? {
    description: `${page.title}: ${page.summary} Visualise your project online and contact Weekend-Live, ${contact.address.join(', ')}.`,
    path: `/${slug}`,
    jsonLd: [
      breadcrumbs([['Home', '/'], [page.title, `/${slug}`]]),
      localService({ name: `${page.service} — ${page.place}`, description: page.summary, path: `/${slug}`, image: page.image, areaServed: [page.place === 'Odisha' ? 'Odisha' : 'Bhubaneswar', ...areas], contact }),
      faqPage(page.faqs),
    ],
  } : {});
  if (!page) return <NotFoundPage />;
  const visualize = studioLink({ studio: page.studio, prompt: page.prompt, goal: page.studio === 'senior' ? 'senior' : page.studio === 'gazebo' || page.studio === 'pergola' ? 'outdoor' : 'transform' });
  const [ctaTo, ctaLabel] = page.cta || [visualize, 'Visualize My Project'];
  const others = LOCAL_SLUGS.filter(([s]) => s !== slug);

  return (
    <PageShell className="ideas-page" title={page.title} eyebrow={page.place === 'Odisha' ? 'Weekend-Live · Odisha' : 'Weekend-Live · Bhubaneswar, Odisha'} crumbs={[[null, page.title]]} intro={page.summary}>
      <div className="idea-detail">
        <figure className="idea-detail-img">
          <Img name={page.image} alt={`${page.title} — Weekend-Live`} eager sizes="(max-width: 760px) 100vw, 55vw" />
          <figcaption>Illustrative example. Upload a photo of your own space to see your version.</figcaption>
        </figure>
        <aside className="idea-detail-facts" aria-label="Contact Weekend-Live">
          <p className="local-nap">
            <strong>Weekend-Live</strong><br />
            {contact.address.map((l) => <span key={l}>{l}<br /></span>)}
            <a href={contact.phoneHref}>{contact.phone}</a><br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <Link className="btn btn-primary btn-block" to={ctaTo}>{ctaLabel}</Link>
          {page.cta && <Link className="btn btn-outline btn-block" to={visualize}>Visualize My Project</Link>}
          <Link className="btn btn-outline btn-block" to="/contact">Get a Quote</Link>
        </aside>
      </div>

      <section className="ideas-section" aria-labelledby="local-about-h">
        <h2 id="local-about-h">{page.service} in {page.place}</h2>
        <p>{page.lead}</p>
      </section>

      <GuideSections sections={page.sections} idPrefix="local" />

      <div className="ideas-band">
        <div>
          <h2>See it in your own space first</h2>
          <p>Upload a photo and Design Studio shows your version before any work begins — free to try, no sign-up needed to browse.</p>
        </div>
        <Link className="btn btn-primary" to={visualize}>Visualize My Project</Link>
      </div>

      <section className="ideas-section" aria-labelledby="local-process-h">
        <h2 id="local-process-h">How a project works with Weekend-Live</h2>
        <ol className="ideas-steps">
          <li><strong>Visualise it.</strong> Upload a photo of your space to Design Studio and see a concept for your {page.service.split(':')[0].toLowerCase()} project in minutes. Try a few versions and share them with your family.</li>
          <li><strong>Talk to us.</strong> Send the design you like through the contact page, or call {contact.phone}. Tell us about your space, timeline and rough budget.</li>
          <li><strong>Site visit and quote.</strong> For build projects in {page.place === 'Odisha' ? 'Bhubaneswar and across Odisha' : 'Bhubaneswar'}, we look at the space, check practical details such as drainage, structure and access, and give you a clear quote.</li>
          <li><strong>Build, or build it yourself.</strong> Our team can carry out the work, or you can learn to build suitable projects at a weekend workshop with expert guidance.</li>
          <li><strong>Enjoy and maintain.</strong> We share simple care tips for our climate so your space stays beautiful through summer and the monsoon.</li>
        </ol>
      </section>

      <section className="ideas-section" aria-labelledby="local-areas-h">
        <h2 id="local-areas-h">Areas we serve</h2>
        <p>Weekend-Live is based at {contact.address.join(', ')}. We work with homeowners in {page.place === 'Odisha' ? 'Bhubaneswar and across Odisha' : 'and around Bhubaneswar'}, including:</p>
        <ul className="local-areas">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
        <p className="muted">Elsewhere? Design Studio works from anywhere — <Link to="/contact">contact us</Link> to discuss your project.</p>
      </section>

      <Faqs faqs={page.faqs} />

      <section className="ideas-section" aria-labelledby="local-more-h">
        <h2 id="local-more-h">More from Weekend-Live in Odisha</h2>
        <ul className="local-links">
          {page.links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
          {others.map(([s, label]) => <li key={s}><Link to={`/${s}`}>{label}</Link></li>)}
        </ul>
      </section>

      <NextSteps items={[
        [visualize, 'Design Studio', 'Visualize your project', '🎨'],
        ['/workshops', 'Join a Workshop', 'Build it with expert guidance', '🔨'],
        ['/contact', 'Get a Quote', 'Talk to the Weekend-Live team', '📞'],
      ]} />
    </PageShell>
  );
}
