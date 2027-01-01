import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';

/** Sarlavha chapdan, izoh o'ngdan scroll bilan kirib keladi. */
export default function SectionHead({ strong, rest, children }) {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      const far = Math.min(window.innerWidth * 0.14, 220);
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 98%', end: 'top 55%', scrub: true } })
        .from('h2 b', { x: -far, opacity: 0, ease: 'power2.out' }, 0)
        .from('h2 span', { x: -far * 1.8, opacity: 0, ease: 'power2.out' }, 0)
        .from('p', { x: far, opacity: 0, ease: 'power2.out' }, 0);
    });
  }, { scope: root });

  return (
    <div className="head" ref={root}>
      <h2><b>{strong}</b> <span>{rest}</span></h2>
      <p>{children}</p>
    </div>
  );
}
