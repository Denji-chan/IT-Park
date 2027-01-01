import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { AREAS, PERKS } from '../data/content.js';
import SectionHead from '../components/SectionHead.jsx';
import './Perks.css';

// Jamoa nuqtalari: markazdagi manzilga ulanadi
const TEAM = [[34, 30], [18, 92], [88, 128], [212, 26], [276, 72], [226, 126]];
const HUB = [152, 78];

/** Har qulaylikning o'z chizmasi: ma'noni ko'rsatadi, bezak emas. */
const ART = {
  tax: () => <p className="perk__zero">0<i>%</i></p>,
  // Kvadratlar yuzasi haqiqiy nisbatda: 30, 70 va 200 m²
  office: () => (
    <ul className="perk__areas">
      {AREAS.map((m2) => <li key={m2} style={{ '--side': Math.sqrt(m2 / 200) }}><span>{m2} m²</span></li>)}
    </ul>
  ),
  virtual: () => (
    <svg className="perk__net" viewBox="0 0 304 156">
      {TEAM.map(([x, y]) => <line key={`${x}-${y}`} pathLength="1" x1={HUB[0]} y1={HUB[1]} x2={x} y2={y} />)}
      {TEAM.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />)}
      <rect x={HUB[0] - 17} y={HUB[1] - 17} width="34" height="34" rx="7" />
    </svg>
  ),
  gear: () => <p className="perk__tag"><span>Boj</span><b>0</b></p>,
  money: () => <p className="perk__money"><span>$</span><span>€</span><span>¥</span></p>,
  talent: () => <p className="perk__visa">IT-visa</p>,
};

export default function Perks() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const on = (trigger, start, end) => ({ scrollTrigger: { trigger, start, end, scrub: 0.6 } });

    mm.add(MQ.motion, () => {
      // Har blok kirib kelganda sal kattalashib joyiga o'tiradi
      gsap.utils.toArray('.perk').forEach((el) => {
        gsap.from(el, { y: 70, scale: 0.94, opacity: 0, transformOrigin: '50% 100%', ease: 'sine.out', ...on(el, 'top 102%', 'top 68%') });
      });
      // Chizmalar ham scroll bilan "aytib beradi"
      gsap.from('.perk__zero', { scale: 0.45, transformOrigin: '0 100%', ease: 'sine.out', ...on('.perk--tax', 'top 90%', 'top 22%') });
      gsap.from('.perk__areas li', { scale: 0, transformOrigin: '0 100%', stagger: 0.25, ease: 'sine.out', ...on('.perk--office', 'top 85%', 'top 35%') });
      gsap.timeline(on('.perk--virtual', 'top 82%', 'top 35%'))
        .from('.perk__net line', { strokeDashoffset: 1, stagger: 0.12 }, 0)
        .from('.perk__net circle', { scale: 0, transformOrigin: '50% 50%', stagger: 0.12, duration: 0.3 }, 0.3);
      gsap.from('.perk__tag', { rotation: -28, transformOrigin: '14% 50%', ease: 'sine.out', ...on('.perk--gear', 'top 90%', 'top 40%') });
      gsap.from('.perk__money span', { yPercent: 75, opacity: 0, stagger: 0.25, ease: 'sine.out', ...on('.perk--money', 'top 88%', 'top 48%') });
      gsap.from('.perk__visa', { rotation: 14, x: 60, ease: 'sine.out', ...on('.perk--talent', 'top 88%', 'top 48%') });
    });
  }, { scope: root });

  return (
    <section className="perks sec wrap" id="qulaylik" ref={root}>
      <SectionHead strong="Rezident bo‘lsangiz," rest="nima o‘zgaradi">Soliqdan ofisgacha. Har birining sharti yonida yozilgan.</SectionHead>
      <div className="perks__grid">
        {PERKS.map((p) => {
          const Art = ART[p.id];
          return (
            <article className={`perk perk--${p.id}`} key={p.id}>
              <div className="perk__art" aria-hidden={p.id !== 'tax'}><Art /></div>
              <div className="perk__copy">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <small>{p.term}{p.link && <> <a href={p.link[0]} target="_blank" rel="noopener">{p.link[1]}</a></>}</small>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
