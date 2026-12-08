// /diy-ideas/:slug — one DIY project: facts, materials, how-to, FAQs and the Design Studio hand-off.
import { Link, useParams } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import Img from '../../components/common/Img.jsx';
import NotFoundPage from '../NotFoundPage.jsx';
import { DIY_IDEAS, findIdea, studioLink } from '../../data/ideas.js';
import usePageSeo, { breadcrumbs, faqPage, howTo } from '../../hooks/usePageSeo.js';
import { Faqs, GuideSections, NextSteps, VisualiseHowTo } from '../../features/ideas/IdeaParts.jsx';
import { DIY_GUIDES } from '../../data/diyGuides.js';
import { IdeaCard } from './DiyIdeasPage.jsx';
import { localFor } from '../../data/localSlugs.js';
import '../../styles/ideas.css';

export default function DiyIdeaPage() {
  const { slug } = useParams();
  const idea = findIdea(slug);
  const guide = (idea && DIY_GUIDES[idea.slug]) || { sections: [], faqs: [] };
  const faqs = idea ? [...idea.faqs, ...guide.faqs] : [];
  usePageSeo(idea ? {
    description: `${idea.title} DIY project: ${idea.summary} Difficulty ${idea.difficulty.toLowerCase()}, about ${idea.time}. Visualize your version and join a DIY workshop in Bhubaneswar.`,
    path: `/diy-ideas/${idea.slug}`,
    jsonLd: [
      breadcrumbs([['Home', '/'], ['DIY Ideas', '/diy-ideas'], [idea.title, `/diy-ideas/${idea.slug}`]]),
      howTo({ name: `How to build ${idea.title.toLowerCase()}`, description: idea.summary, image: idea.image, steps: idea.steps, supplies: idea.materials }),
      faqPage(faqs),
    ],
  } : {});
  if (!idea) return <NotFoundPage />;
  const visualize = studioLink({ studio: idea.studio, prompt: idea.prompt, goal: 'build' });
  const related = DIY_IDEAS.filter((i) => i.slug !== idea.slug && (i.difficulty === idea.difficulty || i.studio === idea.studio)).slice(0, 3);

  return (
    <PageShell className="ideas-page" title={`${idea.title} — DIY Project`} eyebrow="DIY Ideas" crumbs={[['/diy-ideas', 'DIY Ideas'], [null, idea.title]]} intro={idea.summary}>
      <div className="idea-detail">
        <figure className="idea-detail-img">
          <Img name={idea.image} alt={`${idea.title} DIY project idea by Weekend-Live, Bhubaneswar`} eager sizes="(max-width: 760px) 100vw, 55vw" />
          <figcaption>{idea.title} — an example of what you can build. Visualize your own version on a photo of your space.</figcaption>
        </figure>
        <aside className="idea-detail-facts" aria-label="Project facts">
          <dl className="idea-facts">
            <div><dt>Difficulty</dt><dd><span className={`idea-level idea-level-${idea.difficulty.toLowerCase()}`}>{idea.difficulty}</span></dd></div>
            <div><dt>Build time</dt><dd>{idea.time}</dd></div>
            <div><dt>Workshop</dt><dd>{idea.workshop ? <Link to="/workshops">Taught at our workshops →</Link> : 'Build at home'}</dd></div>
          </dl>
          {localFor({ diy: idea.slug }) && <p className="local-link-note">Local service: <Link to={`/${localFor({ diy: idea.slug })[0]}`}>{localFor({ diy: idea.slug })[1]}</Link></p>}
          <Link className="btn btn-primary btn-block" to={visualize}>Visualize My Version</Link>
          <Link className="btn btn-outline btn-block" to="/workshops">Join a Workshop</Link>
        </aside>
      </div>

      <section className="ideas-section" aria-labelledby="about-h">
        <h2 id="about-h">About this project</h2>
        <p>{idea.intro}</p>
      </section>

      <section className="ideas-section" aria-labelledby="materials-h">
        <h2 id="materials-h">What you'll need</h2>
        <ul className="ideas-list">{idea.materials.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>

      <section className="ideas-section" aria-labelledby="howto-h">
        <h2 id="howto-h">How to build it</h2>
        <ol className="ideas-steps">{idea.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <p className="muted">Safety first: an adult handles all cutting, drilling and power tools. New to tools? Our <Link to="/learn">Learn</Link> guides and <Link to="/workshops">weekend workshops</Link> cover the basics.</p>
      </section>

      <GuideSections sections={guide.sections} />

      <VisualiseHowTo name={idea.title.toLowerCase()} to={visualize} cta="Visualize My Version" />

      <div className="ideas-band">
        <div>
          <h2>See it on your own space first</h2>
          <p>Upload a photo and Design Studio shows your version of this {idea.title.toLowerCase()} project before you buy materials.</p>
        </div>
        <Link className="btn btn-primary" to={visualize}>Visualize My Version</Link>
      </div>

      <Faqs faqs={faqs} />

      {related.length > 0 && (
        <section className="ideas-section" aria-labelledby="related-h">
          <h2 id="related-h">Explore similar projects</h2>
          <ul className="idea-grid">{related.map((i) => <li key={i.slug}><IdeaCard idea={i} /></li>)}</ul>
        </section>
      )}

      <NextSteps items={[
        ['/diy-ideas', 'All DIY Ideas', 'Browse every project', '⭐'],
        ['/workshops', 'Join a Workshop', 'Build it with expert guidance', '🔨'],
        ['/transform-my-space', 'Transform My Space', 'Reimagine a whole space', '🏡'],
      ]} />
    </PageShell>
  );
}
