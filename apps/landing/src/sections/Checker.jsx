import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, MQ } from '../lib/gsap.js';
import { ACTIVITIES } from '../data/content.js';
import { REVENUES, evaluate } from '../lib/eligibility.js';
import './Checker.css';

function Choice({ name, value, options, onChange }) {
  return (
    <div className="seg">
      {options.map((o) => (
        <label key={String(o.id)}>
          <input type="radio" name={name} checked={o.id === value} onChange={() => onChange(o.id)} />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

export default function Checker() {
  const root = useRef(null);
  const [form, setForm] = useState({ hasCompany: true, activity: 'soft', revenue: 0, exportShare: 40 });
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const { title, notes, rate } = evaluate(form);

  useGSAP(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      // Panel kattalashadi, yashil javob qismi chapdan o'ngga ochiladi
      gsap.timeline({ scrollTrigger: { trigger: '.check', start: 'top 100%', end: 'top 30%', scrub: true } })
        .from('.check', { scale: 0.8, borderRadius: 90, ease: 'power1.out' }, 0)
        .fromTo('.check__res', { clipPath: 'inset(0 100% 0 0 round 18px)' }, { clipPath: 'inset(0 0% 0 0 round 18px)' }, 0.15)
        .from('.check__res > *', { x: -80, stagger: 0.06 }, 0.15);
    });
  }, { scope: root });

  // Foiz odamning harakatiga javoban almashadi
  useGSAP(() => {
    if (rate === null) return;
    gsap.matchMedia().add(MQ.motion, () => {
      gsap.fromTo('.check__rate b', { yPercent: 45, scaleY: 0.5, opacity: 0 }, { yPercent: 0, scaleY: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)' });
    });
  }, { scope: root, dependencies: [rate] });

  // Javob uzunligi o'zgarsa, pastdagi bo'limlar joyini qayta hisoblaymiz
  useEffect(() => {
    let h = 0;
    const ro = new ResizeObserver(([e]) => {
      const next = Math.round(e.contentRect.height);
      if (h && next !== h) ScrollTrigger.refresh();
      h = next;
    });
    ro.observe(root.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="sec wrap" id="tekshir" ref={root}>
      <div className="check">
        <form className="check__form" onSubmit={(e) => e.preventDefault()}>
          <h2><b>Mos kelamanmi?</b></h2>
          <fieldset><legend>O‘zbekistonda ro‘yxatdan o‘tgan kompaniyangiz bormi?</legend>
            <Choice name="company" value={form.hasCompany} onChange={set('hasCompany')} options={[{ id: true, label: 'Ha' }, { id: false, label: 'Hali yo‘q' }]} />
          </fieldset>
          <div className="field"><label htmlFor="activity">Nima bilan shug‘ullanasiz?</label>
            <select id="activity" value={form.activity} onChange={(e) => set('activity')(e.target.value)}>
              {ACTIVITIES.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
              <option value="none">Ro‘yxatda yo‘q</option>
            </select>
          </div>
          <fieldset><legend>Yillik daromad, so‘m</legend>
            <Choice name="revenue" value={form.revenue} onChange={set('revenue')} options={REVENUES} />
          </fieldset>
          <div className="field"><label htmlFor="export">Daromadda eksport ulushi <output htmlFor="export">{form.exportShare}%</output></label>
            <input id="export" type="range" min="0" max="100" step="5" value={form.exportShare} onChange={(e) => set('exportShare')(Number(e.target.value))} />
          </div>
        </form>
        <div className="check__res" aria-live="polite">
          <h3>{title}</h3>
          <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
          {rate !== null && <p className="check__rate"><b>{rate}%</b> jami daromaddan oylik ajratma</p>}
          <small>Dastlabki hisob. Yakuniy qarorni IT Park direksiyasi chiqaradi.</small>
        </div>
      </div>
    </section>
  );
}
