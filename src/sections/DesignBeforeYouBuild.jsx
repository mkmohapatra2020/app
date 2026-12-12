// Home, below the hero: the two new entry points (DIY Ideas, Transform My Space).
import { Link } from 'react-router-dom';
import Img from '../components/common/Img.jsx';
import '../styles/ideas.css';

const CARDS = [
  { to: '/diy-ideas', image: 'diy-bird-house-kids-workshop-bhubaneswar', title: 'DIY Ideas', text: 'Explore projects you can build yourself.', cta: 'Explore DIY Ideas' },
  { to: '/transform-my-space', image: 'roof-garden-design-bhubaneswar', title: 'Transform My Space', text: "Upload a photo and discover what's possible.", cta: 'Transform My Space' },
];

// Four plain steps so visitors know what happens after they click.
const HOW = [
  ['📷', 'Upload a photo', 'Of your terrace, garden, room or wall.'],
  ['💬', 'Tell your idea', 'What you want and your budget.'],
  ['✨', 'See your design', 'Ready in a few minutes.'],
  ['🔨', 'Build it', 'Yourself, at a workshop, or our team builds it.'],
];

export default function DesignBeforeYouBuild() {
  return (
    <section className="dbyb" aria-labelledby="dbyb-h">
      <div className="wrap">
        <div className="dbyb-head">
          <span className="eyebrow">Build Better. Visualize First. Learn Together.</span>
          <h2 id="dbyb-h">Design Before You Build</h2>
          <p>Visualize ideas, compare possibilities, and build with confidence.</p>
        </div>
        <div className="dbyb-grid">
          {CARDS.map((c) => (
            <article key={c.to} className="dbyb-card">
              <Img name={c.image} alt="" sizes="(max-width: 640px) 100vw, 50vw" />
              <div className="dbyb-card-body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link className="btn btn-primary" to={c.to}>{c.cta}</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="dbyb-how" aria-labelledby="dbyb-how-h">
          <h3 id="dbyb-how-h">How it works</h3>
          <ol>
            {HOW.map(([icon, title, text], n) => (
              <li key={title}><span className="dbyb-how-num" aria-hidden="true">{icon}</span><b>{n + 1}. {title}</b><span>{text}</span></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
