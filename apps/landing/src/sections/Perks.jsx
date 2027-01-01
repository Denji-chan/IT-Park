import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { scrollToY } from '../lib/useSmoothScroll.js';
import { PERKS } from '../data/content.js';
import { FLOORS, VIEW_BOX, litShape } from '../lib/towerGeometry.js';
import dusk from '../assets/tower-dusk.webp';
import lit from '../assets/tower-lit.webp';
import './Perks.css';

const N = PERKS.length;
const full = litShape(FLOORS);

/** Bo'lim ekranda to'xtaydi. Scroll binoni qavatma-qavat yoritadi va qulayliklarni almashtiradi. */
export default function Perks() {
  const root = useRef(null);
  const trigger = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      const q = gsap.utils.selector(root);
      const clip = q('.perks__clip')[0];
      const edge = q('.perks__edge')[0];
      const light = { level: 0 };
      const draw = () => {
        const s = litShape(light.level);
        clip.setAttribute('points', s.clip);
        edge.setAttribute('points', s.edge);
      };
      draw();

      // Panel pastdan kelayotganda ramkaga kengayadi
      gsap.fromTo('.perks__frame', { clipPath: 'inset(0px 7% round 60px)' }, {
        clipPath: 'inset(0px 0% round 28px)',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: true },
      });

      const tl = gsap.timeline({
        onUpdate: () => setActive(Math.min(N - 1, Math.floor(tl.time()))),
        scrollTrigger: { trigger: '.perks__pin', start: 'top top', end: `+=${N * 70}%`, pin: true, scrub: true },
      });
      trigger.current = tl.scrollTrigger;

      // 1 birlik vaqt = 1 qulaylik, oxirida yarim birlik to'liq bino uchun
      tl.to(light, { level: FLOORS, duration: N, onUpdate: draw }, 0)
        .fromTo('.perks__camera', { yPercent: -17, scale: 1.5 }, { yPercent: 15, scale: 1.5, duration: N - 0.6 }, 0)
        .to('.perks__camera', { yPercent: 0, scale: 1, duration: 1, ease: 'power1.inOut' }, N - 0.6)
        .to('.perks__edge', { opacity: 0, duration: 0.3 }, N - 0.3)
        .fromTo('.perks__rail-fill', { scaleY: 0 }, { scaleY: 1, duration: N }, 0);

      q('.perk').forEach((el, i) => {
        if (i > 0) tl.fromTo(el, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.28, ease: 'power2.out' }, i - 0.06);
        if (i < N - 1) tl.to(el, { yPercent: -40, autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, i + 0.74);
      });
      tl.to({}, { duration: 0.1 }, N + 0.4);

      return () => { trigger.current = null; };
    });
  }, { scope: root });

  const goTo = (i) => {
    const st = trigger.current;
    if (!st) return;
    const at = (i + 0.4) / st.animation.duration();
    scrollToY(st.start + (st.end - st.start) * at);
  };

  return (
    <section className="perks" id="qulaylik" ref={root}>
      <div className="perks__pin">
        <div className="perks__frame">
          <div className="perks__scene" aria-hidden="true">
            <svg className="perks__camera" viewBox={VIEW_BOX} preserveAspectRatio="xMidYMid slice">
              <defs><clipPath id="lit"><polygon className="perks__clip" points={full.clip} /></clipPath></defs>
              <image href={dusk} x="430" y="0" width="484" height="756" />
              <image href={lit} x="430" y="0" width="484" height="756" clipPath="url(#lit)" />
              <polyline className="perks__edge" points={full.edge} />
            </svg>
          </div>
          <div className="perks__side">
            <h2><b>Har qavatda</b> <span>bitta qulaylik</span></h2>
            <div className="perks__body">
              <div className="perks__rail">
                <span className="perks__rail-fill" />
                {PERKS.map((p, i) => (
                  <button key={p.title} type="button" aria-label={p.title} aria-current={i === active} onClick={() => goTo(i)} />
                ))}
              </div>
              <div className="perks__stack">
                {PERKS.map((p) => (
                  <article className="perk" key={p.title}>
                    <p className="perk__short">{p.short}</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    {p.points && <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>}
                    {p.areas && <ul className="perk__areas">{p.areas.map((t) => <li key={t}>{t}</li>)}</ul>}
                    {p.after && <p>{p.after} <a href={p.link[0]} target="_blank" rel="noopener">{p.link[1]}</a></p>}
                  </article>
                ))}
              </div>
            </div>
            <p className="perks__note">Qavatlar ramziy: binodagi haqiqiy joylashuvni bildirmaydi.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
