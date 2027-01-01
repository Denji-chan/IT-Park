import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { ACTIVITIES, MUSTS } from '../data/content.js';
import SectionHead from '../components/SectionHead.jsx';
import './Requirements.css';

/** Kompyuterda kartochkalar lentasi yonga yuradi, telefonda bir-birining ustiga taxlanadi. */
export default function Requirements() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      gsap.timeline({ scrollTrigger: { trigger: '.req__musts', start: 'top 92%', end: 'top 50%', scrub: true } })
        .from('.req__line', { scaleX: 0, duration: 1.4 }, 0)
        .from('.req__musts div', { y: 90, opacity: 0, stagger: 0.3, duration: 0.8, ease: 'power2.out' }, 0.1);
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
    <section className="req sec" id="talab" ref={root}>
      <div className="wrap">
        <SectionHead strong="Kim rezident" rest="bo‘la oladi">Uchta shart bir vaqtda bajarilishi kerak. Faoliyatingiz quyidagi 30 turdan kamida bittasiga tushsin.</SectionHead>
        <div className="req__musts">
          <span className="req__line" />
          {MUSTS.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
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
