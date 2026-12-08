// /transform-my-space — reimagine existing spaces; each card opens Design Studio for that space.
import { Link } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import BeforeAfter from '../../components/common/BeforeAfter.jsx';
import { TRANSFORMATIONS, studioLink } from '../../data/ideas.js';
import usePageSeo, { breadcrumbs, faqPage, itemList } from '../../hooks/usePageSeo.js';
import { Faqs, IDEAS_FAQ, NextSteps } from '../../features/ideas/IdeaParts.jsx';
import '../../styles/ideas.css';

export function TransformCard({ item, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <article className="idea-card">
      <div className="idea-card-img">
        <BeforeAfter before={item.before} after={item.after} alt={`${item.title} transformation`} sizes="(max-width: 760px) 100vw, 33vw" />
      </div>
      <div className="idea-card-body">
        <H className="idea-card-title"><Link to={`/transform-my-space/${item.slug}`}><span aria-hidden="true">{item.icon}</span> {item.title}</Link></H>
        <p>{item.summary}</p>
        <dl className="idea-facts">
          <div><dt>Budget range</dt><dd>{item.budget} <small className="muted">(indicative)</small></dd></div>
        </dl>
        <p className="idea-story"><strong>Story:</strong> {item.story}</p>
        <div className="idea-card-actions">
          <Link className="btn btn-primary btn-small" to={studioLink({ studio: item.studio, prompt: item.prompt, goal: 'transform' })}>Transform My Space</Link>
          <Link className="btn btn-outline btn-small" to={`/transform-my-space/${item.slug}`} aria-label={`Ideas and guide: ${item.title}`}>Ideas &amp; guide</Link>
        </div>
      </div>
    </article>
  );
}

export default function TransformPage() {
  usePageSeo({
    description: 'See what your space could become. Upload a photo of your home, terrace, garden, balcony or farmhouse and explore transformation ideas before construction — pergolas, gazebos, roof gardens and senior-friendly upgrades in Bhubaneswar, Odisha.',
    path: '/transform-my-space',
    jsonLd: [breadcrumbs([['Home', '/'], ['Transform My Space', '/transform-my-space']]), itemList(TRANSFORMATIONS.map((t) => [t.title, `/transform-my-space/${t.slug}`])), faqPage(IDEAS_FAQ)],
  });
  return (
    <PageShell className="ideas-page" title="See What Your Space Could Become" eyebrow="Transform My Space" crumbs={[[null, 'Transform My Space']]}
      intro="Upload a photo of your home, terrace, garden, rooftop, or outdoor space and explore transformation ideas before construction begins.">
      <div className="ideas-ctas">
        <Link className="btn btn-primary" to="/design-studio?goal=transform">Transform My Space</Link>
        <a className="btn btn-outline" href="#spaces">Explore transformations</a>
      </div>

      <section id="spaces" className="ideas-section" aria-labelledby="spaces-h">
        <h2 id="spaces-h">Choose a space to transform</h2>
        <p className="muted">Drag each slider to compare before and after. Budgets are indicative ranges to help you plan.</p>
        <ul className="idea-grid">
          {TRANSFORMATIONS.map((t) => <li key={t.slug}><TransformCard item={t} /></li>)}
        </ul>
      </section>

      <Faqs faqs={IDEAS_FAQ} />
      <NextSteps items={[
        ['/design-studio?goal=transform', 'Upload My Space', 'Get design ideas for your own photo', '✨'],
        ['/weekend-transformations', 'Weekend Transformations', 'Real before & after makeovers', '🖼️'],
        ['/diy-ideas', 'DIY Ideas', 'Projects you can build yourself', '⭐'],
        ['/contact', 'Get a Quote', 'Our team can build it for you', '📞'],
      ]} />
    </PageShell>
  );
}
