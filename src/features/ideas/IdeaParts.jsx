// Shared pieces of the DIY Ideas and Transform My Space pages.
import { Link } from 'react-router-dom';

/** FAQ list: native <details>, so it works with keyboard and screen readers without script. */
export function Faqs({ faqs, title = 'Frequently asked questions', id = 'faqs' }) {
  return (
    <section className="ideas-faq" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {faqs.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}

/** "What next" band — every page ends with a next step (no dead ends). */
export function NextSteps({ items, title = 'What would you like to do next?' }) {
  return (
    <section className="ideas-next" aria-labelledby="ideas-next-h">
      <h2 id="ideas-next-h">{title}</h2>
      <ul>
        {items.map(([to, label, text, icon]) => (
          <li key={to + label}>
            <Link to={to} className="ideas-next-card">
              <span aria-hidden="true">{icon}</span>
              <strong>{label}</strong>
              <small>{text}</small>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const IDEAS_FAQ = [
  ['Do I need an account to browse ideas?', 'No. You can browse every DIY idea, transformation and example without signing up. You only need an account to submit, save or download a design.'],
  ['How does "Visualize My Version" work?', 'It opens Design Studio with the project already selected and a suggested idea filled in. Upload a photo of your space, adjust the idea if you like, and submit — the design is generated for your own photo.'],
  ['Can I build it at a Weekend-Live workshop?', 'Many of these projects are taught at our weekend DIY workshops in Bhubaneswar, with tools, materials and guidance provided.'],
  ['Are the times and budgets exact?', 'No — they are typical ranges to help you plan. Your actual time and cost depend on size, materials and finish.'],
];
