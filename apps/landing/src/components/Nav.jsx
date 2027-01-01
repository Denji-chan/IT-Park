import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap.js';
import { NAV } from '../data/content.js';
import './Nav.css';

export default function Nav() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      // Menyu ostidagi chiziq sahifaning qancha qismi o'tilganini ko'rsatadi
      gsap.fromTo('.nav__bar', { scaleX: 0 }, { scaleX: 1, scrollTrigger: { start: 0, end: 'max', scrub: true } });

      // Telefonda tugma matnni to'smasin: pastga yurganda yashirinadi, tepaga yurganda chiqadi
      const hide = gsap.quickTo('.nav__btn', 'yPercent', { duration: 0.3, ease: 'power2.out' });
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: ({ direction, scroll }) => hide(window.innerWidth <= 1000 && direction > 0 && scroll() > 200 ? -180 : 0),
      });
    });
  }, { scope: root });

  return (
    <nav className="nav" ref={root} aria-label="Asosiy">
      <div className="nav__pill">
        {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        <span className="nav__bar" />
      </div>
      <a className="btn nav__btn" href="#tekshir">Tekshirish</a>
    </nav>
  );
}
