import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap.js';
import { HERO, LINKS } from '../data/content.js';
import ArrowDot from '../components/ArrowDot.jsx';
import Logo from '../components/Logo.jsx';
import bg from '../assets/bg.webp';
import cut from '../assets/cut.webp';
import './Hero.css';

/**
 * Qatlamlar: fon surati -> ulkan so'z -> kesib olingan bino.
 * Shuning uchun so'z haqiqatan binoning orqasidan chiqadi.
 */
export default function Hero() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width:701px) and (min-aspect-ratio:1/1)', motion: MQ.motion }, ({ conditions }) => {
      if (!conditions.motion) return;
      const tl = gsap.timeline({
        defaults: { duration: 6.4 },
        scrollTrigger: { trigger: '.hero__pin', start: 'top top', end: '+=210%', pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });

      // Kamera uzoqlashadi. So'z o'lchami o'zgarmaydi, tagi esa doim suratdagi ufq chizig'iga bog'langan.
      const q = gsap.utils.selector(root);
      const stage = q('.hero__stage')[0];
      const word = q('.hero__word')[0];
      const line = q('.hero__half')[0]; // pastki cheti ufq chizig'idan 0.3em pastda
      const cam = { scale: conditions.wide ? 1.3 : 1.2 };
      const draw = () => {
        const fs = parseFloat(getComputedStyle(word).fontSize);
        const fromPivot = line.offsetHeight - 0.3 * fs - stage.offsetHeight * 0.24; // 0.24: transform-origin
        gsap.set(stage, { scale: cam.scale });
        gsap.set(word, { scale: 1 / cam.scale, y: fromPivot * (1 - 1 / cam.scale) });
      };
      draw();
      tl.eventCallback('onUpdate', draw);
      ScrollTrigger.addEventListener('refresh', draw); // shrift yuklanganda va oyna o'lchami o'zgarganda

      // 1. Kamera binodan uzoqlashadi, kadr atrofida ramka paydo bo'ladi
      tl.to(cam, { scale: 1, ease: 'sine.inOut' }, 0)
        .fromTo('.hero__frame', { clipPath: 'inset(0px round 0px)' }, { clipPath: 'inset(10px round 28px)' }, 0)
        .to('.hero__cue', { opacity: 0, y: 20, duration: 0.8 }, 0);

      // 2. So'z ufq ortidan ko'tariladi. Chiziqdan pasti .hero__half dagi clip-path bilan yopilgan
      tl.fromTo('.hero__word span', { yPercent: 80 }, { yPercent: 0, duration: 4.8, ease: 'sine.inOut' }, 0.3)
        // Birinchi ko'ringan bo'lagi keskin chiqmasin
        .fromTo('.hero__word span', { opacity: 0 }, { opacity: 0.94, duration: 1.8 }, 1);

      // 3. Kichkina matn va tugma joyida turib ko'rinadi
      tl.from('.hero__top', { opacity: 0, duration: 1.6 }, 4.4)
        .from('.hero__shade', { opacity: 0, duration: 2 }, 4)
        .from('.hero__cta', { opacity: 0, duration: 1.2 }, 5.4);

      // 4. Tayyor kadr biroz ushlanib turadi, keyin sahifa yuradi
      tl.to({}, { duration: 1.6 });

      return () => {
        ScrollTrigger.removeEventListener('refresh', draw);
        gsap.set([stage, word], { clearProps: 'transform' });
      };
    });
  }, { scope: root });

  return (
    <header className="hero" id="top" ref={root}>
      <h1 className="sr">{HERO.title}</h1>
      <div className="hero__pin">
        <div className="hero__frame" style={{ '--fit': HERO.fit, '--tuck-l': HERO.tuck[0], '--tuck-r': HERO.tuck[1], '--pivot': HERO.pivot }}>
          <div className="hero__stage">
            <img className="hero__bg" src={bg} alt="Nukusdagi IT Park binosi tong paytida, atrofida daraxtlar va past qavatli uylar" />
            <div className="hero__word" aria-hidden="true">
              {['l', 'r'].map((side, i) => (
                <div key={side} className={`hero__half hero__half--${side}`}>
                  <span>{HERO.word[i]}</span>
                </div>
              ))}
            </div>
            <img className="hero__cut" src={cut} alt="" />
          </div>
          <div className="hero__shade" />
          <a className="hero__brand" href="#top"><Logo /><small>Konsept, rasmiy sayt emas</small></a>
          <p className="hero__cue" aria-hidden="true">Pastga aylantiring</p>
          <p className="hero__top" aria-hidden="true">{HERO.top}</p>
          <a className="btn btn--green hero__cta" href={LINKS.portal} target="_blank" rel="noopener">{HERO.cta}<ArrowDot /></a>
        </div>
      </div>
    </header>
  );
}
