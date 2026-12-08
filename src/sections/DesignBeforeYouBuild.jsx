// Home, below the hero: the two new entry points (DIY Ideas, Transform My Space).
import { Link } from 'react-router-dom';
import Img from '../components/common/Img.jsx';
import '../styles/ideas.css';

const CARDS = [
  { to: '/diy-ideas', image: 'diy-bird-house-kids-workshop-bhubaneswar', title: 'DIY Ideas', text: 'Explore projects you can build yourself.', cta: 'Explore DIY Ideas' },
  { to: '/transform-my-space', image: 'roof-garden-design-bhubaneswar', title: 'Transform My Space', text: "Upload a photo and discover what's possible.", cta: 'Transform My Space' },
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
      </div>
    </section>
  );
}
