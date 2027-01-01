import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap.js';
import { FAQ } from '../data/content.js';
import './Faq.css';

export default function Faq() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      gsap.from('h2 b, h2 span', {
        x: -140, opacity: 0, stagger: 0.25, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 20%', scrub: true },
      });
      gsap.utils.toArray('details').forEach((el) => {
        gsap.from(el.querySelector('summary'), { x: 90, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 70%', scrub: true } });
      });
    });
  }, { scope: root });

  return (
    <section className="faq sec wrap" id="savol" ref={root}>
      <h2><b>Ko‘p so‘raladigan</b> <span>savollar</span></h2>
      <div>
        {FAQ.map(([q, a], i) => (
          // Ochilib-yopilganda sahifa balandligi o'zgaradi
          <details key={q} open={i === 0} onToggle={() => ScrollTrigger.refresh()}>
            <summary>{q}</summary><p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
