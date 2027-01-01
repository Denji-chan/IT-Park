import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { ACTIVITIES } from '../data/content.js';
import ArrowDot from '../components/ArrowDot.jsx';
import soft from '../assets/dirs/soft.webp';
import data from '../assets/dirs/data.webp';
import exp from '../assets/dirs/export.webp';
import hard from '../assets/dirs/hard.webp';
import media from '../assets/dirs/media.webp';
import edu from '../assets/dirs/edu.webp';
import './Directions.css';

const ICONS = { soft, data, export: exp, hard, media, edu };
const LIGHT = '#EEF1F4'; // --ground
const DARK = '#0E1113';
const INK = '#23272C'; // --ink

/**
 * Ekran to'xtamaydi: fon sekin qorayadi, rangli bloklar joyida ohista ko'tarilib chiqadi,
 * bo'lim oxirida fon yana ochiladi. Blok bosilsa, rasmiy faoliyatlar ro'yxati chiqadi.
 * Harakat o'chirilgan bo'lsa, tayyor to'r ko'rinadi.
 */
export default function Directions() {
  const root = useRef(null);
  const dialog = useRef(null);
  const [open, setOpen] = useState(ACTIVITIES[0]);

  const show = (dir) => {
    setOpen(dir);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  };

  useGSAP(() => {
    const section = root.current;
    const stage = section.querySelector('.dirs__stage');
    const q = gsap.utils.selector(section);

    gsap.matchMedia().add({ motion: MQ.motion, wide: MQ.wide }, ({ conditions: { motion, wide } }) => {
      if (!motion) return undefined;
      section.classList.add('is-live');
      const heading = q('h2')[0];
      const grid = q('.dirs__grid')[0];
      const tiles = q('.dir');
      const arts = q('.dir__art');
      const SOFT = 1.1; // scroll ortidan shuncha soniya kechikib, yumshoq yetib boradi

      // Ikki harakat (kirish va chiqish) bitta rangni boshqaradi, shuning uchun farqi olinadi
      const shade = { in: 0, out: 0 };
      const bg = gsap.utils.interpolate(LIGHT, DARK);
      const fg = gsap.utils.interpolate(INK, '#FFFFFF');
      const paint = () => {
        const k = gsap.utils.clamp(0, 1, shade.in - shade.out);
        document.body.style.backgroundColor = k ? bg(k) : '';
        // Matn rangi fon o'rtachaga yetganda tez almashadi, xira payt qolmaydi
        section.style.color = k ? fg(gsap.utils.clamp(0, 1, (k - 0.44) / 0.12)) : '';
      };

      gsap.to(shade, { in: 1, ease: 'sine.inOut', onUpdate: paint, scrollTrigger: { trigger: section, start: 'top 100%', end: 'top 32%', scrub: SOFT } });
      gsap.to(shade, { out: 1, ease: 'sine.inOut', onUpdate: paint, scrollTrigger: { trigger: section, start: wide ? 'bottom 98%' : 'bottom 116%', end: wide ? 'bottom 58%' : 'bottom 84%', scrub: SOFT } });
      gsap.fromTo(heading, { opacity: 0, y: 36 }, { opacity: 1, y: 0, ease: 'sine.out', scrollTrigger: { trigger: section, start: 'top 66%', end: 'top 26%', scrub: SOFT } });

      // Joylashuv offsetTop dan olinadi, chunki unga bloklarning o'z siljishi ta'sir qilmaydi.
      // Bir qatordagi bloklar chapdan o'ngga biroz kechikib chiqadi.
      tiles.forEach((tile, i) => {
        const from = () => tile.offsetTop - grid.offsetTop + ((tile.offsetLeft - grid.offsetLeft) / grid.offsetWidth) * (wide ? 130 : 70);
        const scrollTrigger = { trigger: grid, start: () => `top+=${from()} 98%`, end: () => `top+=${from()} 54%`, scrub: SOFT, invalidateOnRefresh: true };
        gsap.timeline({ scrollTrigger })
          .fromTo(tile, { y: wide ? 90 : 56, scale: 0.97 }, { y: 0, scale: 1, ease: 'sine.out', duration: 1 }, 0)
          .fromTo(tile, { opacity: 0 }, { opacity: 1, ease: 'sine.out', duration: 0.7 }, 0)
          .fromTo(arts[i], { y: wide ? 34 : 20, scale: 0.92 }, { y: 0, scale: 1, ease: 'sine.out', duration: 1 }, 0);
      });

      return () => {
        section.classList.remove('is-live');
        document.body.style.backgroundColor = '';
        section.style.color = '';
      };
    });
  }, { scope: root });

  return (
    <section className="dirs" id="talab" ref={root}>
      <div className="dirs__stage">
        <h2><b>6 ta yo‘nalish.</b> <span>Sizniki qaysi biri?</span></h2>
        <ul className="dirs__grid">
          {ACTIVITIES.map((d) => (
            <li className={`dir dir--${d.id}`} key={d.id}>
              <button type="button" onClick={() => show(d)} aria-haspopup="dialog">
                <span className="dir__art"><img src={ICONS[d.id]} alt="" width="720" height="720" /></span>
                <b>{d.name}</b>
                <span className="dir__text">{d.text}</span>
                <span className="sr">{d.items.length} ta faoliyat</span>
                <ArrowDot />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog className="acts" ref={dialog} aria-labelledby="acts-title" data-lenis-prevent onClick={(e) => e.target.closest('.acts__sheet') || dialog.current.close()}>
        <div className="acts__room">
          <div className="acts__sheet">
            <img src={ICONS[open.id]} alt="" width="720" height="720" />
            <h3 id="acts-title">{open.title}</h3>
            <ul>{open.items.map(([n, t]) => <li key={n}><i>{n}</i>{t}</li>)}</ul>
            <p>Raqamlar nizom ro‘yxatidagi tartib raqami. Matn qisqartirilgan. Kibersport uchun xalqaro sertifikat, soliq hisobini avtomatlashtiradigan dasturlar uchun soliq tizimi bilan integratsiya ham talab qilinadi.</p>
            <button type="button" className="btn" onClick={() => dialog.current.close()}>Yopish</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
