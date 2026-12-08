// /transform-my-space/:slug — one space type: before/after, budget, story, how to plan, FAQs.
import { Link, useParams } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import BeforeAfter from '../../components/common/BeforeAfter.jsx';
import NotFoundPage from '../NotFoundPage.jsx';
import { TRANSFORMATIONS, findTransformation, studioLink } from '../../data/ideas.js';
import usePageSeo, { breadcrumbs, faqPage, howTo } from '../../hooks/usePageSeo.js';
import { Faqs, GuideSections, NextSteps, VisualiseHowTo } from '../../features/ideas/IdeaParts.jsx';
import { TRANSFORM_GUIDES } from '../../data/transformGuides.js';
import { TransformCard } from './TransformPage.jsx';
import { localFor } from '../../data/localSlugs.js';
import '../../styles/ideas.css';

export default function TransformDetailPage() {
  const { slug } = useParams();
  const item = findTransformation(slug);
  const guide = (item && TRANSFORM_GUIDES[item.slug]) || { sections: [], faqs: [] };
  const faqs = item ? [...item.faqs, ...guide.faqs] : [];
  usePageSeo(item ? {
    description: `${item.title} transformation ideas: ${item.summary} Indicative budget ${item.budget}. Upload a photo and see your space transformed before you build — Weekend-Live, Bhubaneswar, Odisha.`,
    path: `/transform-my-space/${item.slug}`,
    jsonLd: [
      breadcrumbs([['Home', '/'], ['Transform My Space', '/transform-my-space'], [item.title, `/transform-my-space/${item.slug}`]]),
      howTo({ name: `How to plan a ${item.title.toLowerCase()} transformation`, description: item.summary, image: item.after, steps: item.steps }),
      faqPage(faqs),
    ],
  } : {});
  if (!item) return <NotFoundPage />;
  const visualize = studioLink({ studio: item.studio, prompt: item.prompt, goal: 'transform' });
  const related = TRANSFORMATIONS.filter((t) => t.slug !== item.slug && t.studio === item.studio).slice(0, 3);

  return (
    <PageShell className="ideas-page" title={`${item.title} Transformation Ideas`} eyebrow="Transform My Space" crumbs={[['/transform-my-space', 'Transform My Space'], [null, item.title]]} intro={item.summary}>
      <div className="idea-detail">
        <figure className="idea-detail-img">
          <BeforeAfter before={item.before} after={item.after} alt={`${item.title} before and after transformation by Weekend-Live`} eager sizes="(max-width: 760px) 100vw, 55vw" />
          <figcaption>Drag the slider to compare before and after. Illustrative example.</figcaption>
        </figure>
        <aside className="idea-detail-facts" aria-label="Transformation facts">
          <dl className="idea-facts">
            <div><dt>Budget range</dt><dd>{item.budget} <small className="muted">(indicative)</small></dd></div>
          </dl>
          {localFor({ transform: item.slug }) && <p className="local-link-note">Local service: <Link to={`/${localFor({ transform: item.slug })[0]}`}>{localFor({ transform: item.slug })[1]}</Link></p>}
          <p className="idea-story"><strong>Transformation story:</strong> {item.story}</p>
          <Link className="btn btn-primary btn-block" to={visualize}>Transform My Space</Link>
          <Link className="btn btn-outline btn-block" to="/contact">Get a Quote</Link>
        </aside>
      </div>

      <section className="ideas-section" aria-labelledby="about-h">
        <h2 id="about-h">Why transform your {item.title.toLowerCase()}?</h2>
        <p>{item.intro}</p>
      </section>

      <section className="ideas-section" aria-labelledby="plan-h">
        <h2 id="plan-h">How to plan it</h2>
        <ol className="ideas-steps">{item.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>

      <GuideSections sections={guide.sections} />

      <VisualiseHowTo name={item.title.toLowerCase()} to={visualize} cta="Transform My Space" />

      <div className="ideas-band">
        <div>
          <h2>Upload a photo and discover what's possible</h2>
          <p>Design Studio shows ideas for your own {item.title.toLowerCase()} — free to try before construction begins.</p>
        </div>
        <Link className="btn btn-primary" to={visualize}>Transform My Space</Link>
      </div>

      <Faqs faqs={faqs} />

      {related.length > 0 && (
        <section className="ideas-section" aria-labelledby="related-h">
          <h2 id="related-h">Similar transformations</h2>
          <ul className="idea-grid">{related.map((t) => <li key={t.slug}><TransformCard item={t} /></li>)}</ul>
        </section>
      )}

      <NextSteps items={[
        ['/transform-my-space', 'All transformations', 'Explore every space', '🏡'],
        ['/diy-ideas', 'DIY Ideas', 'Small projects to build yourself', '⭐'],
        ['/workshops', 'Join a Workshop', 'Learn to build with us', '🔨'],
      ]} />
    </PageShell>
  );
}
