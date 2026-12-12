// Home, top of the page: "What brings you here today?" — two big, clearly coloured choices.
// Replaces the photo banner so a first-time visitor sees exactly two things to click.
import { Link } from 'react-router-dom';
import Img from '../components/common/Img.jsx';
import { hero } from '../data/site.js';

const CHOICES = [
  {
    id: 'diy', tone: 'gold', image: 'diy-bird-house-kids-workshop-bhubaneswar', icon: '🔨', title: 'DIY Ideas & Workshops', to: '/diy-ideas', cta: 'Explore DIY Ideas',
    who: 'For DIY enthusiasts, families, kids, retirees and creative makers.',
    points: ['DIY projects', 'Weekend workshops', 'Learn new skills', 'Visualize before building'],
  },
  {
    id: 'transform', tone: 'green', image: 'roof-garden-design-bhubaneswar', icon: '🏡', title: 'Transform My Space', to: '/transform-my-space', cta: 'Start From a Photo',
    who: 'For homeowners, architects, builders and first-time home owners.',
    points: ['Upload a photo', 'Visualize concepts', 'Compare designs', 'Plan before construction'],
  },
];

export default function StartChooser() {
  return (
    <header className="chooser" id="top" aria-labelledby="chooser-h">
      {/* The family photo stays as the background; the two cards sit on top of it. */}
      <div className="chooser-media" aria-hidden="true">
        <Img name={hero.slides[0].src} alt="" sizes="100vw" eager fetchpriority="high" />
        <div className="chooser-shade" />
      </div>
      <div className="wrap">
        <p className="chooser-eyebrow">Build Better. Visualize First. Learn Together.</p>
        <h1 id="chooser-h">Design Before You Build</h1>
        <p className="chooser-sub">Visualize ideas, compare possibilities, and build with confidence.</p>
        <div className="chooser-grid">
          {CHOICES.map((c) => (
            <Link key={c.id} to={c.to} className={`chooser-card chooser-${c.tone}`} aria-label={`${c.title}: ${c.cta}`}>
              <Img name={c.image} alt="" className="chooser-card-img" sizes="(max-width: 700px) 100vw, 480px" eager />
              {/* Photo stays clear; the text sits on its own dark panel at the bottom. */}
              <div className="chooser-body">
                <span className="chooser-icon" aria-hidden="true">{c.icon}</span>
                <h2>{c.title}</h2>
                <p className="chooser-who">{c.who}</p>
                <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <span className="chooser-btn">{c.cta} <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
        <p className="chooser-free">✓ Free to browse · ✓ No sign-up needed</p>
      </div>
    </header>
  );
}
