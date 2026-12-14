// "While you wait": shown under an AI image job's progress so the waiting time
// shows what Weekend-Live offers. One service at a time, changing every 6 s
// (paused for people who prefer reduced motion); the dots switch by hand.
// Links open in a new tab so the running job is not lost.
import { useEffect, useState } from 'react';
import Img from './Img.jsx';

export const SERVICES = [
  { icon: '🔨', title: 'Weekend DIY workshops', text: 'Hands-on weekend sessions for families, kids and first-time builders.', image: 'diy-woodworking-workshop-bhubaneswar', to: '/workshops' },
  { icon: '🌿', title: 'Outdoor spaces, built for you', text: 'Decks, pergolas, gazebos and roof gardens — designed and built by our team.', image: 'roof-garden-design-bhubaneswar', to: '/outdoor' },
  { icon: '🧓', title: 'Safer homes for parents', text: 'A free home assessment and simple safety upgrades for senior family members.', image: 'senior-friendly-living-bhubaneswar', to: '/seniors' },
  { icon: '🧒', title: 'Kids & family build days', text: 'Young builders aged 8–15, and build days the whole family can join.', image: 'diy-bird-house-kids-workshop-bhubaneswar', to: '/kids' },
  { icon: '🏛️', title: 'Heritage restoration', text: 'Bring old family furniture and wooden pieces back to life.', image: 'heritage-woodcraft', to: '/heritage' },
  { icon: '🏘️', title: 'Real estate: plots & homes', text: 'Explore our projects and available plots and homes.', image: 'orchard-before-gazebo-farmhouse-odisha', to: '/real-estate' },
  { icon: '🛒', title: 'Kits, tools & materials', text: 'Everything you need to build your design — delivered.', image: 'diy-wooden-toolbox-workshop-odisha', to: '/shop' },
];

export default function WhileYouWait({ every = 6000 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % SERVICES.length), every);
    return () => clearInterval(t);
  }, [paused, every]);
  const s = SERVICES[i];
  return (
    <aside className="wyw" aria-label="While you wait, see what we offer" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <p className="wyw-eyebrow">While you wait, see what we offer</p>
      <a key={s.to} className="wyw-card" href={s.to} target="_blank" rel="noopener">
        <Img name={s.image} alt="" className="wyw-img" sizes="(max-width: 640px) 100vw, 220px" />
        <span className="wyw-body">
          <span className="wyw-title"><span aria-hidden="true">{s.icon}</span> {s.title}</span>
          <span className="wyw-text">{s.text}</span>
          <span className="wyw-more">See more ↗</span>
        </span>
      </a>
      <div className="wyw-dots" role="tablist" aria-label="Services">
        {SERVICES.map((x, n) => (
          <button key={x.to} type="button" role="tab" aria-selected={n === i} aria-label={x.title}
            className={n === i ? 'is-on' : ''} onClick={() => { setI(n); setPaused(true); }} />
        ))}
      </div>
    </aside>
  );
}
