import { useRef } from 'react';
import { gsap, useGSAP, MQ, countUp } from '../lib/gsap.js';
import { FACTS } from '../data/content.js';
import bg from '../assets/bg.webp';
import cut from '../assets/cut.webp';
import './Hero.css';

/**
 * Qatlamlar: fon surati -> "Rezident" so'zi -> kesib olingan bino.
 * Shuning uchun so'z haqiqatan binoning orqasidan chiqadi.
 */
export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width:701px) and (min-aspect-ratio:1/1)', motion: MQ.motion }, ({ conditions }) => {
      if (!conditions.motion) return;
      const tl = gsap.timeline({
        defaults: { duration: 6 },
        scrollTrigger: { trigger: '.hero__pin', start: 'top top', end: '+=190%', pin: true, scrub: true },
      });

      // 1. Kamera binodan uzoqlashadi, kadr atrofida ramka paydo bo'ladi
      tl.fromTo('.hero__stage', { scale: 1.75 }, { scale: 1, ease: 'power1.inOut' }, 0)
        .fromTo('.hero__frame', { clipPath: 'inset(0px round 0px)' }, { clipPath: 'inset(10px round 28px)' }, 0)
        .to('.hero__cue', { opacity: 0, y: 20, duration: 0.8 }, 0);

      // 2. So'zning ikki yarmi bino orqasidan ikki tomonga chiqadi
      if (conditions.wide) {
        tl.fromTo('.hero__half--l span', { xPercent: 108 }, { xPercent: 0, duration: 4.4, ease: 'power2.out' }, 1.8)
          .fromTo('.hero__half--r span', { xPercent: -108 }, { xPercent: 0, duration: 4.4, ease: 'power2.out' }, 1.8);
      } else {
        tl.fromTo('.hero__half span', { yPercent: 95, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 4, ease: 'power2.out' }, 2);
      }

      // 3. Savol, izoh va raqamlar
      tl.from('.hero__pre', { opacity: 0, y: 40, duration: 1.4 }, 4.6)
        .from('.hero__lead', { opacity: 0, y: 40, duration: 1.4 }, 5.2)
        .from('.hero__shade', { opacity: 0, duration: 2 }, 4.4)
        .from('.hero__facts li', { opacity: 0, y: 50, duration: 1.2, stagger: 0.4 }, 5.4)
        .from('.hero__foot .btn', { opacity: 0, y: 50, duration: 1.2 }, 6.4);
      gsap.utils.toArray('.hero__facts b').forEach((el, i) => countUp(tl, el, { duration: 1.6 }, 5.4 + i * 0.4));

      // 4. Tayyor kadr biroz ushlanib turadi, keyin sahifa yuradi
      tl.to({}, { duration: 1.6 });
    });
  }, { scope: root });

  return (
    <header className="hero" id="top" ref={root}>
      <h1 className="sr">Nukusda IT Park rezidenti bo‘ling</h1>
      <div className="hero__pin">
        <div className="hero__frame">
          <div className="hero__stage">
            <img className="hero__bg" src={bg} alt="Nukusdagi IT Park binosi tong paytida, atrofida daraxtlar va past qavatli uylar" />
            <div className="hero__half hero__half--l" aria-hidden="true"><span>Rezi</span></div>
            <div className="hero__half hero__half--r" aria-hidden="true"><span>dent</span></div>
            <img className="hero__cut" src={cut} alt="" />
          </div>
          <div className="hero__shade" />
          <a className="hero__brand" href="#top">IT Park Qoraqalpog‘iston<small>Konsept, rasmiy sayt emas</small></a>
          <p className="hero__pre" aria-hidden="true">Nukusda kim bo‘lasiz?</p>
          <p className="hero__lead">IT Park rezidenti maqomi: kim oladi, nima beradi va evaziga nima talab qiladi. Ofis ijarasi ham shu qulayliklar ichida.</p>
          <p className="hero__cue" aria-hidden="true">Pastga aylantiring</p>
          <div className="hero__foot">
            <ul className="hero__facts">
              {FACTS.map(([n, label]) => <li key={label}><b data-count={n}>{n}</b><span>{label}</span></li>)}
            </ul>
            <a className="btn btn--green" href="#tekshir">Mos kelishimni tekshirish</a>
          </div>
        </div>
      </div>
    </header>
  );
}
