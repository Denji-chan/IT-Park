import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { MUSTS } from '../data/content.js';
import './Requirements.css';

/** ARXIV: "Kim rezident bo‘la oladi". Hozir saytda yo'q, qaytarish App.jsx da. */
export default function Requirements() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      gsap.from('.req__intro h2 > *', { x: -120, opacity: 0, stagger: 0.2, ease: 'sine.out', scrollTrigger: { trigger: '.req__intro', start: 'top 95%', end: 'top 45%', scrub: 0.6 } });

      // Har shart ekran o'rtasiga yaqinlashganda belgilanadi, chapdagi hisob shunga qarab o'sadi
      const score = root.current.querySelector('.req__score b');
      const rows = gsap.utils.toArray('.must').map((row) => {
        const q = gsap.utils.selector(row);
        return gsap.timeline({ onUpdate: () => count(), scrollTrigger: { trigger: row, start: 'top 82%', end: 'top 48%', scrub: 0.6 } })
          .from(q('h3'), { color: '#B4BEC8', duration: 1 }, 0)
          .from(q('.must__box rect'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'sine.out' }, 0.25)
          .from(q('.must__box path'), { strokeDashoffset: 1, duration: 0.4 }, 0.7);
      });
      function count() {
        score.textContent = rows.filter((tl) => tl.progress() > 0.75).length;
      }
      score.textContent = 0;
      return () => { score.textContent = MUSTS.length; };
    });
  }, { scope: root });

  return (
    <section className="req sec" ref={root}>
      <div className="wrap req__top">
        <div className="req__intro">
          <h2><b>Kim rezident</b> <span>bo‘la oladi</span></h2>
          <p>Uchta belgi ham qo‘yilsa, ariza topshirasiz.</p>
          <p className="req__score" aria-hidden="true"><b>{MUSTS.length}</b><span>/{MUSTS.length}</span></p>
        </div>
        <ol className="req__sheet">
          {MUSTS.map(([title, text]) => (
            <li className="must" key={title}>
              <svg className="must__box" viewBox="0 0 64 64" aria-hidden="true">
                <rect width="64" height="64" rx="16" />
                <path pathLength="1" d="M18 33.5 28 43.5 47 22.5" />
              </svg>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
