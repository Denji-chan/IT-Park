import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { DUTIES, LOSS } from '../data/content.js';
import SectionHead from '../components/SectionHead.jsx';
import './Duties.css';

export default function Duties() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo('.duty__panel', { clipPath: 'inset(0px 4% 0px round 90px)' }, {
        clipPath: 'inset(0px 0% 0px round 28px)',
        scrollTrigger: { trigger: '.duty__panel', start: 'top bottom', end: 'top 35%', scrub: true },
      });
      gsap.from('.duty__loss li', {
        opacity: 0.15, x: 30, stagger: 0.4,
        scrollTrigger: { trigger: '.duty__loss', start: 'top 90%', end: 'bottom 70%', scrub: true },
      });
    });
    // Taqvim varaqlari: kompyuterda birga, telefonda har biri o'z joyida ochiladi
    const flip = { rotationX: -88, opacity: 0, transformOrigin: '50% 0', transformPerspective: 1400, ease: 'power1.out' };
    mm.add(`${MQ.motion} and (min-width:701px)`, () => {
      gsap.from('.duty__card', { ...flip, stagger: 0.3, scrollTrigger: { trigger: '.duty__cards', start: 'top 88%', end: 'top 30%', scrub: true } });
    });
    mm.add(`${MQ.motion} and (max-width:700px)`, () => {
      gsap.utils.toArray('.duty__slot').forEach((slot) => gsap.from(slot.firstElementChild, { ...flip, scrollTrigger: { trigger: slot, start: 'top 92%', end: 'top 55%', scrub: true } }));
    });
  }, { scope: root });

  return (
    <section className="duty" id="majburiyat" ref={root}>
      <div className="duty__panel"><div className="wrap">
        <SectionHead strong="Evaziga" rest="nima qilasiz">Maqom bepul emas. Uchta muddatni o‘tkazib yubormang: kechiksangiz maqomdan ayrilishingiz mumkin.</SectionHead>
        <div className="duty__cards">
          {DUTIES.map(([date, title, text]) => (
            <div className="duty__slot" key={date}><div className="duty__card"><b>{date}</b><h3>{title}</h3><p>{text}</p></div></div>
          ))}
        </div>
        <div className="duty__loss"><h3>Maqom qachon olib qo‘yiladi</h3><ul>{LOSS.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div></div>
    </section>
  );
}
