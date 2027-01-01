import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { NUMBERS } from '../data/content.js';
import ArrowDot from '../components/ArrowDot.jsx';
import gate from '../assets/gate.webp';
import './Intro.css';

/**
 * Kompyuterda bo'lim ekranda to'xtaydi: surat kichrayadi va o'rnini pastdan chiqqan raqamlarga beradi.
 * Hammasini bitta --k (0..1) boshqaradi, o'lchamlar Intro.css da.
 */
export default function Intro() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MQ.wide, () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', pin: true, scrub: 0.6 } })
        .to({}, { duration: 0.15 }) // to'liq surat bir zum turadi
        .fromTo(root.current, { '--k': 0 }, { '--k': 1, duration: 1, ease: 'sine.inOut' })
        .to({}, { duration: 0.3 });
    });

    mm.add(MQ.narrow, () => {
      gsap.fromTo('.intro__mask', { scale: 1 }, { scale: 0.86, transformOrigin: '100% 0', ease: 'sine.inOut', scrollTrigger: { trigger: '.intro__pic', start: 'top 20%', end: 'bottom 30%', scrub: 0.6 } });
      gsap.from('.intro__nums', { y: 70, ease: 'sine.out', scrollTrigger: { trigger: '.intro__nums', start: 'top 100%', end: 'top 60%', scrub: 0.6 } });
    });
  }, { scope: root });

  return (
    <section className="intro" ref={root}>
      <div className="wrap">
        <h2><b>Rezident nima to‘laydi,</b> <span>nima to‘lamaydi</span></h2>
        <div className="intro__trio">
          <div className="intro__left">
            <div className="intro__count"><b>108</b>Qoraqalpog‘istondagi rezident, 2024-yil avgust</div>
            <div><h3>Ofis shart emas</h3><p>Rezident respublikaning istalgan hududida ishlaydi. Ofis kerak bo‘lsa ijara, kerak bo‘lmasa virtual ofis bor.</p></div>
          </div>
          <div className="intro__pic">
            <div className="intro__mask"><img src={gate} alt="Binoning kirish qismi" /></div>
            <a className="intro__tag" href="#tekshir"><span>Kompaniyangiz<br />mos keladimi? <b>Hozir<br />tekshiring.</b></span><ArrowDot /></a>
          </div>
          <div className="intro__right"><h3>Ariza onlayn</h3><p>Biznes-reja va elektron imzo yetadi. Nizomda yozilmagan hujjatni sizdan so‘rashga haqlari yo‘q.</p></div>
        </div>
        <ul className="intro__nums">
          {NUMBERS.map(([n, label]) => <li key={label}><b>{n}</b><span>{label}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
