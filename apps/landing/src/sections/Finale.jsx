import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { LINKS } from '../data/content.js';
import './Finale.css';

export default function Finale() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      // Ikki so'z qarama-qarshi tomondan keladi, "bo'ling" yo'lda qalinlashadi
      gsap.timeline({ scrollTrigger: { trigger: '.finale__pin', start: 'top 85%', end: 'bottom bottom', scrub: true } })
        .from('.finale h2 span', { xPercent: -55, duration: 1 }, 0)
        .from('.finale h2 b', { xPercent: 75, duration: 1 }, 0)
        .fromTo('.finale h2 b', { fontWeight: 100 }, { fontWeight: 800, duration: 1 }, 0)
        .from('.finale__go', { scale: 0, rotation: -12, transformOrigin: '100% 100%', duration: 0.35, ease: 'back.out(1.5)' }, 0.65);
    });
  }, { scope: root });

  return (
    <div ref={root}>
      <section className="finale wrap"><div className="finale__pin">
        <h2><span>Rezident</span> <b>bo‘ling</b></h2>
        <a className="finale__go" href={LINKS.portal} target="_blank" rel="noopener"><b>my.it-park.uz ni ochish</b>Ariza rasmiy portalda, elektron imzo bilan topshiriladi.</a>
      </div></section>
    </div>
  );
}
