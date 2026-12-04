// /diy-ideas — discover things you can build; each card opens Design Studio ("Visualize My Version").
import { Link } from 'react-router-dom';
import PageShell from '../../components/common/PageShell.jsx';
import Img from '../../components/common/Img.jsx';
import { DIY_IDEAS, studioLink } from '../../data/ideas.js';
import usePageSeo, { breadcrumbs, faqPage, itemList } from '../../hooks/usePageSeo.js';
import { Faqs, IDEAS_FAQ, NextSteps } from '../../features/ideas/IdeaParts.jsx';
import '../../styles/ideas.css';

export function IdeaCard({ idea, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <article className="idea-card">
      <Link to={`/diy-ideas/${idea.slug}`} className="idea-card-img" tabIndex={-1} aria-hidden="true">
        <Img name={idea.image} alt="" sizes="(max-width: 760px) 100vw, 33vw" />
      </Link>
      <div className="idea-card-body">
        <H className="idea-card-title"><Link to={`/diy-ideas/${idea.slug}`}><span aria-hidden="true">{idea.icon}</span> {idea.title}</Link></H>
        <p>{idea.summary}</p>
        <dl className="idea-facts">
          <div><dt>Difficulty</dt><dd><span className={`idea-level idea-level-${idea.difficulty.toLowerCase()}`}>{idea.difficulty}</span></dd></div>
          <div><dt>Build time</dt><dd>{idea.time}</dd></div>
          <div><dt>Materials</dt><dd>{idea.materials.slice(0, 2).join(', ')}</dd></div>
          <div><dt>Workshop</dt><dd>{idea.workshop ? <Link to="/workshops">Workshops available →</Link> : 'Build at home'}</dd></div>
        </dl>
        <div className="idea-card-actions">
          <Link className="btn btn-primary btn-small" to={studioLink({ studio: idea.studio, prompt: idea.prompt, goal: 'build' })}>Visualize My Version</Link>
          <Link className="btn btn-outline btn-small" to={`/diy-ideas/${idea.slug}`} aria-label={`How to build: ${idea.title}`}>How to build</Link>
        </div>
      </div>
    </article>
  );
}

export default function DiyIdeasPage() {
  usePageSeo({
    description: 'DIY project ideas you can build this weekend — house numbers, planters, benches, bird houses, pergolas and more. Upload a photo and visualize your version before you build. Workshops in Bhubaneswar, Odisha.',
    path: '/diy-ideas',
    jsonLd: [breadcrumbs([['Home', '/'], ['DIY Ideas', '/diy-ideas']]), itemList(DIY_IDEAS.map((i) => [i.title, `/diy-ideas/${i.slug}`])), faqPage(IDEAS_FAQ)],
  });
  return (
    <PageShell className="ideas-page" title="What Would You Like To Build This Weekend?" eyebrow="DIY Ideas" crumbs={[[null, 'DIY Ideas']]}
      intro="Upload a photo of your space and visualize your DIY project before building it.">
      <div className="ideas-ctas">
        <Link className="btn btn-primary" to="/design-studio?goal=build">Visualize My DIY Project</Link>
        <a className="btn btn-outline" href="#projects">Explore DIY Projects</a>
      </div>

      <section id="projects" className="ideas-section" aria-labelledby="projects-h">
        <h2 id="projects-h">DIY projects you can build</h2>
        <p className="muted">Pick a project, see how it's made, and visualize your own version on a photo of your space — free to browse, no sign-up needed.</p>
        <ul className="idea-grid">
          {DIY_IDEAS.map((idea) => <li key={idea.slug}><IdeaCard idea={idea} /></li>)}
        </ul>
      </section>

      <Faqs faqs={IDEAS_FAQ} />
      <NextSteps items={[
        ['/design-studio?goal=build', 'Create My Design', 'Upload a photo and visualize any project', '✨'],
        ['/workshops', 'Join a Workshop', 'Build it with tools and guidance', '🔨'],
        ['/transform-my-space', 'Transform My Space', 'Reimagine a terrace, garden or home', '🏡'],
      ]} />
    </PageShell>
  );
}
