// Design Studio, right after Submit: a pop-up in front of the page with the spinning ring
// (wait time inside), "Creating your design…" and "While you wait, see what we offer".
// The design is made in the background; the page closes this as soon as the request stops
// generating, and the finished design is shown in its card.
import { useEffect, useRef } from 'react';
import WhileYouWait from '../../components/common/WhileYouWait.jsx';
import { WaitTimer } from './RequestCard.jsx';

export default function GeneratingPopup({ request, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; prev?.focus?.(); };
  }, [onClose]);

  return (
    <div className="genpop" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="genpop-card" role="dialog" aria-modal="true" aria-labelledby="genpop-h">
        <button ref={closeRef} type="button" className="genpop-x" aria-label="Close" onClick={onClose}>×</button>
        <div className="wf-making genpop-making">
          <WaitTimer since={request?.submittedAt} />
          <h2 id="genpop-h" className="wf-making-h">Creating your design…</h2>
        </div>
        <WhileYouWait />
      </div>
    </div>
  );
}
