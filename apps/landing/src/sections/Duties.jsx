import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { DUTIES, LOSS } from '../data/content.js';
import './Duties.css';

// ARXIV: sarlavha yonidagi izoh va "Maqom qachon olib qo‘yiladi" ro'yxati. Qaytarish uchun true qiling.
const SHOW_TEXTS = false;

/**
 * Yashil fon kengayib, butun ekranni egallaydi. Kompyuterda shu holatda biroz turadi
 * (CSS sticky, Duties.css), shu paytda kartochkalar va shartlar ohista chiqadi.
 */
export default function Duties() {
  const root = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const SOFT = 1.1; // scroll ortidan yumshoq ergashish, soniya
    const rise = (y) => [{ opacity: 0, y }, { opacity: 1, y: 0, ease: 'sine.out', duration: 1 }];

    gsap.matchMedia().add({ motion: MQ.motion, wide: MQ.wide }, ({ conditions: { motion, wide } }) => {
      if (!motion) return;
      const panel = q('.duty__panel')[0];
      const st = (trigger, start, end) => ({ trigger, start, end, scrub: SOFT });

      gsap.fromTo(q('.duty__bg'), { clipPath: wide ? 'inset(0% 13% 0% 13% round 64px)' : 'inset(0% 5% 0% 5% round 40px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'sine.inOut',
        scrollTrigger: { trigger: panel, start: 'top 96%', end: 'top 4%', scrub: 0.5 },
      });
      const intro = gsap.timeline({ scrollTrigger: st(panel, wide ? 'top 42%' : 'top 62%', wide ? 'top 6%' : 'top 24%') })
        .fromTo(q('.head h2'), ...rise(50), 0);
      if (SHOW_TEXTS) intro.fromTo(q('.head p'), ...rise(40), 0.25);

      if (wide) {
        // Hammasi bitta ekranda: umumiy vaqt chizig'i, fon to'lgandan keyin ham davom etadi
        const tl = gsap.timeline({ scrollTrigger: st(panel, 'top 30%', 'top -32%') });
        q('.duty__card').forEach((card, i) => {
          tl.fromTo(card, { ...rise(90)[0], scale: 0.97 }, { ...rise(90)[1], scale: 1 }, i * 0.38)
            .fromTo(card.querySelector('b'), ...rise(36), i * 0.38 + 0.25);
        });
        if (SHOW_TEXTS) tl.fromTo(q('.duty__loss'), ...rise(40), 1.35);
      } else {
        [...q('.duty__card'), ...q('.duty__loss')].forEach((el) => {
          // Joyi o'zgarmaydigan ota elementga qarab hisoblanadi
          const box = el.parentElement.matches('.duty__slot') ? el.parentElement : panel;
          const isLoss = box === panel;
          gsap.fromTo(el, ...rise(56).map((v, k) => (k ? { ...v, scrollTrigger: st(box, isLoss ? 'bottom 125%' : 'top 98%', isLoss ? 'bottom 100%' : 'top 62%') } : v)));
        });
      }
    });
  }, { scope: root });

  return (
    <section className="duty" ref={root}>
      <div className="duty__panel" id="majburiyat"><div className="duty__bg" /><div className="duty__view wrap">
        <div className="head">
          <h2><b>Evaziga</b> <span>nima qilasiz</span></h2>
          {SHOW_TEXTS && <p>Maqom bepul emas. Uchta muddatni o‘tkazib yubormang: kechiksangiz maqomdan ayrilishingiz mumkin.</p>}
        </div>
        <div className="duty__cards">
          {DUTIES.map(([date, title, text]) => (
            <div className="duty__slot" key={date}><div className="duty__card"><b>{date}</b><h3>{title}</h3><p>{text}</p></div></div>
          ))}
        </div>
        {SHOW_TEXTS && <div className="duty__loss"><h3>Maqom qachon olib qo‘yiladi</h3><ul>{LOSS.map((t) => <li key={t}>{t}</li>)}</ul></div>}
      </div></div>
    </section>
  );
}
