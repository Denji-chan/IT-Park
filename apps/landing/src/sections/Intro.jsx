import { useRef } from 'react';
import { gsap, useGSAP, MQ, countUp } from '../lib/gsap.js';
import { NUMBERS } from '../data/content.js';
import gate from '../assets/gate.webp';
import './Intro.css';

const words = (text) => text.split(' ').map((w, i) => <i key={i}>{w} </i>);

export default function Intro() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      // Sarlavha so'zma-so'z bo'yaladi
      gsap.from('.intro h2 i', {
        color: '#C3CCD5', stagger: 0.5, duration: 1,
        scrollTrigger: { trigger: '.intro h2', start: 'top 88%', end: 'top 40%', scrub: true },
      });

      // Surat kichik darchadan to'liq ochiladi, ichida bino sekin uzoqlashadi
      gsap.timeline({ scrollTrigger: { trigger: '.intro__pic', start: 'top 95%', end: 'top 18%', scrub: true } })
        .fromTo('.intro__mask', { clipPath: 'inset(34% 30% 20% 30% round 80px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', duration: 1 }, 0)
        .fromTo('.intro__mask img', { scale: 1.5 }, { scale: 1, duration: 1 }, 0)
        .from('.intro__tag', { scale: 0, rotation: -24, transformOrigin: '0 0', duration: 0.35, ease: 'back.out(1.6)' }, 0.65);

      const side = gsap.timeline({ scrollTrigger: { trigger: '.intro__trio', start: 'top 80%', end: 'top 15%', scrub: true } })
        .from('.intro__left', { y: 140 }, 0)
        .from('.intro__right', { y: 260 }, 0);
      countUp(side, root.current.querySelector('.intro__count b'), { duration: 0.5 }, 0);

      const nums = gsap.timeline({ scrollTrigger: { trigger: '.intro__nums', start: 'top 92%', end: 'top 45%', scrub: true } });
      gsap.utils.toArray('.intro__nums li').forEach((li, i) => {
        const b = li.querySelector('b');
        nums.from(b, { yPercent: 70, opacity: 0, duration: 1 }, i * 0.35);
        countUp(nums, b, { duration: 1 }, i * 0.35);
        nums.from(li.querySelector('span'), { clipPath: 'inset(0 100% 0 0)', duration: 0.7 }, i * 0.35 + 0.5);
      });
    });
  }, { scope: root });

  return (
    <div ref={root}>
      <section className="intro sec wrap">
        <h2><b>{words('IT biznesni Nukusda yuriting,')}</b> <span>{words('mijozni dunyodan toping')}</span></h2>
        <div className="intro__trio">
          <div className="intro__left">
            <div className="intro__count"><b data-count="108">108</b>Qoraqalpog‘istondagi rezident, 2024-yil avgust</div>
            <div><h3>Ofis shart emas</h3><p>Rezident respublikaning istalgan hududida ishlaydi. Ofis kerak bo‘lsa ijara, kerak bo‘lmasa virtual ofis bor.</p></div>
          </div>
          <div className="intro__pic">
            <div className="intro__mask"><img src={gate} alt="Binoning kirish qismi" /></div>
            <a className="intro__tag" href="#tekshir">To‘rtta savol, <b>bitta javob.</b><u>Tekshirish</u></a>
          </div>
          <div className="intro__right"><h3>Ariza onlayn</h3><p>Biznes-reja va elektron imzo yetadi. Nizomda yozilmagan hujjatni sizdan so‘rashga haqlari yo‘q.</p></div>
        </div>
        <ul className="intro__nums">
          {NUMBERS.map(([n, label]) => <li key={label}><b data-count={n}>{n}</b><span>{label}</span></li>)}
        </ul>
        <p className="note">Imtiyozlar eksport ulushi va joylashuvga bog‘liq. Viloyat markazlari uchun qoida o‘zgarmoqda, tafsiloti <a href="#savol">savollar</a> bo‘limida.</p>
      </section>
    </div>
  );
}
