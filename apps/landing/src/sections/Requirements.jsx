import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { ACTIVITIES, MUSTS } from '../data/content.js';
import './Requirements.css';

// ARXIV (vaqtincha): "Kim rezident bo‘la oladi" qismi yashirilgan. Qaytarish uchun true qiling.
const SHOW_MUSTS = false;

/** Kompyuterda kartochkalar lentasi yonga yuradi, telefonda bir-birining ustiga taxlanadi. */
export default function Requirements() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    if (SHOW_MUSTS) mm.add(MQ.motion, () => {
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

    mm.add(MQ.wide, () => {
      const track = root.current.querySelector('.req__track');
      const distance = () => track.scrollWidth - window.innerWidth;
      const slide = gsap.to(track, {
        x: () => -distance(),
        scrollTrigger: { trigger: '.req__pin', start: 'top top', end: () => `+=${distance() * 1.15}`, pin: true, scrub: true, invalidateOnRefresh: true },
      });
      gsap.fromTo('.req__progress i', { scaleX: 0 }, { scaleX: 1, scrollTrigger: { trigger: '.req__pin', start: 'top top', end: () => `+=${distance() * 1.15}`, scrub: true } });

      // O'ngdan kirayotgan kartochka qiyshaygan holatdan tekislanadi
      gsap.utils.toArray('.act').forEach((card) => {
        if (card.offsetLeft < window.innerWidth * 0.75) return;
        gsap.from(card.firstElementChild, {
          rotation: 9, y: 110, scale: 0.86, transformOrigin: '0 100%', ease: 'power1.out',
          scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left 105%', end: 'left 58%', scrub: true },
        });
      });
    });

    mm.add(MQ.narrow, () => {
      // Keyingisi ustiga chiqqan sari oldingisi kichrayadi
      const cards = gsap.utils.toArray('.act');
      cards.slice(0, -1).forEach((card, i) => {
        gsap.fromTo(card.firstElementChild, { scale: 1, filter: 'brightness(1)' }, {
          scale: 0.92, filter: 'brightness(0.9)', transformOrigin: '50% 0',
          scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 90px', scrub: true },
        });
      });
    });
  }, { scope: root });

  return (
    <section className={SHOW_MUSTS ? 'req sec' : 'req sec req--short'} id="talab" ref={root}>
      {SHOW_MUSTS && <div className="wrap req__top">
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
      </div>}
      <div className="req__pin">
        <div className="wrap req__bar">
          <h3>30 ta faoliyat turi, 6 yo‘nalish</h3>
          <span className="req__progress"><i /></span>
        </div>
        <div className="req__track">
          {ACTIVITIES.map((g) => (
            <div className="act" key={g.id}>
              <div className="act__card">
                <h3>{g.title}</h3>
                <ul>{g.items.map(([n, t]) => <li key={n}><i>{n}</i>{t}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="note wrap">Raqamlar nizom ro‘yxatidagi tartib raqami. Matn qisqartirilgan. Kibersport uchun xalqaro sertifikat, soliq hisobini avtomatlashtiradigan dasturlar uchun soliq tizimi bilan integratsiya ham talab qilinadi.</p>
    </section>
  );
}
