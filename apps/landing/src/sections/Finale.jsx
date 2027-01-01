import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { LINKS } from '../data/content.js';
import ArrowDot from '../components/ArrowDot.jsx';
import './Finale.css';

/**
 * Sahifa oxiri. Yozuv o'rtaga kelguncha sal kattalashadi va biroz turadi (CSS sticky),
 * keyin footer pastdan ko'tariladi, yozuv kichrayib tepaga, footer ustidagi joyga o'tadi.
 * Footer shu bo'lim ichida turishi shart: children orqali beriladi.
 */
export default function Finale({ children }) {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      const stage = root.current.querySelector('.finale__stage');
      const sign = root.current.querySelector('.finale__sign');
      const go = root.current.querySelector('.finale__go');
      const footer = root.current.querySelector('.footer');
      const SOFT = 0.7;

      // Footer sig'sa, yozuv uning ustidagi bo'sh joyga; sig'masa (telefon), ekran tepasiga o'tadi
      const end = () => {
        const H = stage.clientHeight;
        const top = window.innerWidth > 1000 ? 84 : 72;
        const fits = footer.offsetHeight < H * 0.75;
        const bottom = (fits ? H - footer.offsetHeight : H * 0.46) - 20;
        const scale = Math.min(0.8, (bottom - top) / sign.offsetHeight);
        return { scale, y: (top + bottom) / 2 - (sign.offsetTop + sign.offsetHeight / 2), fits };
      };

      gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top 80%', end: 'top top', scrub: SOFT } })
        .fromTo(sign, { scale: 0.84 }, { scale: 1, ease: 'sine.out', duration: 1 }, 0)
        .fromTo(go, { scale: 0.7 }, { scale: 1, ease: 'sine.out', duration: 0.8 }, 0.2);

      gsap.fromTo(sign, { scale: 1, y: 0 }, {
        scale: () => end().scale, y: () => end().y, ease: 'sine.inOut', immediateRender: false,
        scrollTrigger: { trigger: footer, start: 'top bottom', end: () => (end().fits ? 'bottom bottom' : 'top 46%'), scrub: SOFT, invalidateOnRefresh: true },
      });
      gsap.fromTo(footer, { clipPath: 'inset(0px 10px 0px 10px round 32px)' }, {
        clipPath: 'inset(0px 0px 0px 0px round 0px)', scrollTrigger: { trigger: footer, start: 'top 70%', end: () => (end().fits ? 'bottom bottom' : 'top 30%'), scrub: SOFT },
      });
    });
  }, { scope: root });

  return (
    <div className="ending" ref={root}>
      <section className="finale__stage">
        <div className="finale__sign">
          <h2><span>Hoziroq</span> <b>boshlang</b></h2>
          <a className="finale__go" href={LINKS.portal} target="_blank" rel="noopener">
            <span><b>Ariza topshirish</b><small>my.it-park.uz da, elektron imzo bilan</small></span>
            <ArrowDot />
          </a>
        </div>
      </section>
      {children}
    </div>
  );
}
