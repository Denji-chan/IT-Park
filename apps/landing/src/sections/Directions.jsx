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
 * Fon qorayadi, sarlavha o'rtadan joyiga o'tadi, oltita rangli blok birma-bir yig'iladi,
 * oxirida fon yana ochiladi. Blok bosilsa, rasmiy faoliyatlar ro'yxati chiqadi.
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

    gsap.matchMedia().add({ wide: MQ.wide, narrow: MQ.narrow }, ({ conditions: { wide } }) => {
      section.classList.add('is-live');
      const heading = q('h2')[0];
      const tiles = q('.dir');
      const arts = q('.dir__art');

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

      // Sarlavhani ekran o'rtasiga olib boradigan masofa (joylashuvdan olinadi, transform ta'sir qilmaydi)
      const toCenter = (size, offset, full) => (full - size) / 2 - offset;

      gsap.to(shade, { in: 1, onUpdate: paint, scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 25%', scrub: true } });
      gsap.fromTo(heading, { opacity: 0 }, { opacity: 1, scrollTrigger: { trigger: section, start: 'top 28%', end: 'top top', scrub: true } });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: stage, start: 'top top', end: wide ? '+=320%' : '+=280%', pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });

      tl.fromTo(heading, {
        x: () => toCenter(heading.offsetWidth, heading.offsetLeft, stage.clientWidth),
        y: () => toCenter(heading.offsetHeight, heading.offsetTop, stage.clientHeight),
      }, { x: 0, y: 0, duration: 0.7, ease: 'sine.inOut' }, 0.2);

      // Kompyuterda Dizayn eng pastki qatorda, shuning uchun oxirida keladi
      const order = wide ? [0, 1, 2, 3, 5, 4] : [0, 1, 2, 3, 4, 5];
      tiles.forEach((tile, i) => {
        const at = 0.65 + order[i] * 0.5;
        const side = i % 2 ? 1 : -1;
        tl.fromTo(tile, { y: () => stage.clientHeight, rotation: 5 * side }, { y: 0, rotation: 0, duration: 0.7, ease: 'sine.out' }, at)
          .fromTo(arts[i], { scale: 0.55, rotation: -16 * side }, { scale: 1, rotation: 0, duration: 0.65, ease: 'sine.out' }, at + 0.25);
      });

      tl.to(shade, { out: 1, duration: 0.5, onUpdate: paint }, 4.55).to({}, { duration: 0.3 });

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
