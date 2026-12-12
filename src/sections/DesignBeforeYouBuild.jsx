// Home, right under the start screen: "How it works" in four plain steps.
// (The two DIY / Transform cards live in the start screen above, so they are not repeated here.)
import '../styles/ideas.css';

// Four plain steps so visitors know what happens after they click.
const HOW = [
  ['📷', 'Upload a photo', 'Of your terrace, garden, room or wall.'],
  ['💬', 'Tell your idea', 'What you want and your budget.'],
  ['✨', 'See your design', 'Ready in a few minutes.'],
  ['🔨', 'Build it', 'Yourself, at a workshop, or our team builds it.'],
];

export default function DesignBeforeYouBuild() {
  return (
    <section className="dbyb dbyb-only-how" aria-labelledby="dbyb-how-h">
      <div className="wrap">
        <div className="dbyb-how" aria-labelledby="dbyb-how-h">
          <span className="how-eyebrow">4 simple steps</span>
          <h3 id="dbyb-how-h">How it works</h3>
          <ol className="how-steps">
            {HOW.map(([icon, title, text], n) => (
              <li key={title} className={`how-step how-step-${n + 1}`}>
                <span className="how-badge" aria-hidden="true">
                  <span className="how-icon">{icon}</span>
                  <span className="how-n">{n + 1}</span>
                </span>
                <b>{title}</b>
                <span className="how-text">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
