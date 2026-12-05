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

/** Long-form guide sections ([heading, [paragraphs]]) on the SEO detail pages. */
export function GuideSections({ sections = [], idPrefix = 'guide' }) {
  return sections.map(([heading, paras], i) => (
    <section key={heading} className="ideas-section" aria-labelledby={`${idPrefix}-${i}-h`}>
      <h2 id={`${idPrefix}-${i}-h`}>{heading}</h2>
      {paras.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
    </section>
  ));
}

/** "Visualise before you build": how Design Studio fits this project (named, so it reads per page). */
export function VisualiseHowTo({ name, to, cta }) {
  return (
    <section className="ideas-section" aria-labelledby="visualise-h">
      <h2 id="visualise-h">How to visualise your {name} before you build</h2>
      <ol className="ideas-steps">
        <li><strong>Take a clear photo of the space.</strong> Stand back far enough to show the whole area in daylight, with the floor, walls and anything that will stay in the picture. A second photo from another angle helps.</li>
        <li><strong>Open Design Studio and pick what you want to design.</strong> The {cta} button on this page fills in the category and a suggested idea for your {name}, so you only need to add your photos.</li>
        <li><strong>Describe your version.</strong> Mention sizes, colours, materials, who will use it and your rough budget. Add one or two reference images of styles you like, if you have them.</li>
        <li><strong>Compare and refine.</strong> Review the concept with your family, then adjust the idea and try again until it feels right. Visualising first costs far less than changing your mind after materials are bought.</li>
        <li><strong>Build it yourself or with us.</strong> Bring the image to a Weekend-Live workshop in Bhubaneswar to build it with guidance, use it as a brief for your carpenter or contractor, or ask our team for a quote.</li>
      </ol>
      <p>Browsing ideas is free and needs no sign-up. <Link to={to}>Start visualising your {name}</Link>.</p>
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
