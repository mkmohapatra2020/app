import { Link } from 'react-router-dom';
import Section from '../components/common/Section.jsx';
import Img from '../components/common/Img.jsx';
import { pillars } from '../data/site.js';

export default function Pillars() {
  return (
    <Section id="about" eyebrow="Start here" title="What would you like to do?"
      intro="Choose what fits you — we'll take you straight to the right place.">
      <div className="pillar-grid pillar-grid-4">
        {pillars.map((p) => (
          <article className="pillar reveal" key={p.id}>
            <div className="pillar-img"><Img name={p.image} alt="" sizes="(max-width: 760px) 100vw, 33vw" /></div>
            <div className="pillar-body">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="ticks">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              <Link className="btn btn-primary" to={p.href}>{p.cta} <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
