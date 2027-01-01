import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { STEPS, TOTAL_DAYS } from '../data/content.js';
import './Steps.css';

/** Scroll vaqtni yuritadi: 1 birlik timeline = 1 ish kuni. */
export default function Steps() {
  const root = useRef(null);

  useGSAP(() => {
    const build = (scrollTrigger) => {
      const q = gsap.utils.selector(root);
      const counter = q('.steps__day')[0];
      const day = { n: 0 };
      counter.textContent = 0;
      const tl = gsap.timeline({ scrollTrigger: { scrub: true, ...scrollTrigger } });
      tl.to(day, { n: TOTAL_DAYS, duration: TOTAL_DAYS, onUpdate: () => { counter.textContent = Math.round(day.n); } }, 0)
        .fromTo('.steps__now', { left: '0%' }, { left: '100%', duration: TOTAL_DAYS }, 0);
      q('.step').forEach((el, i) => {
        const s = STEPS[i];
        tl.fromTo(el.querySelector('.step__bar'), { clipPath: 'inset(0 100% 0 0 round 12px)' }, { clipPath: 'inset(0 0% 0 0 round 12px)', duration: s.days }, s.from);
        const text = el.querySelector('.step__text');
        // Oxirgi bosqich matni ham 18-kungacha to'liq ko'rinsin
        tl.from(text, { opacity: 0, x: s.side === 'left' ? 50 : -50, duration: 1.5, ease: 'power2.out' }, s.from + Math.min(s.days * 0.4, 1.4));
      });
      tl.to({}, { duration: 1.5 });
    };

    const mm = gsap.matchMedia();
    const reset = () => { root.current.querySelector('.steps__day').textContent = TOTAL_DAYS; };
    mm.add(MQ.wide, () => { build({ trigger: '.steps__pin', start: 'top top', end: '+=200%', pin: true }); return reset; });
    mm.add(MQ.narrow, () => { build({ trigger: '.steps__chart', start: 'top 80%', end: 'bottom 70%' }); return reset; });
  }, { scope: root });

  return (
    <section className="steps" id="ariza" ref={root}>
      <div className="steps__pin">
        <div className="wrap">
          <div className="head">
            <h2><b>Arizadan guvohnomagacha</b> <span><em className="steps__day">{TOTAL_DAYS}</em> ish kuni</span></h2>
            <p>18 ish kuni eng uzoq muddat. Hujjatda kamchilik topilsa, uni tuzatishga 5 ish kuni beriladi.</p>
          </div>
          <div className="steps__chart" style={{ '--total': TOTAL_DAYS }}>
            <span className="steps__now" />
            {STEPS.map((s) => (
              <div className={`step step--${s.side} ${s.tone ? `step--${s.tone}` : ''}`} key={s.title} style={{ '--from': s.from, '--days': s.days }}>
                <div className="step__bar"><strong>{s.time}</strong></div>
                <div className="step__text"><h3>{s.title}</h3><p>{s.text}</p></div>
              </div>
            ))}
            <div className="steps__ticks"><span>Ariza kuni</span><span>18-ish kuni</span></div>
          </div>
        </div>
      </div>
      <div className="wrap steps__after">
        <div><h3>Oldindan tayyorlang</h3><p>Kompaniyaning elektron imzosi va direksiya shaklidagi biznes-reja. Ma’lumot to‘g‘riligiga arizachi javob beradi.</p></div>
        <div><h3>Fikringiz o‘zgarsa</h3><p>Ariza bergandan keyin 3 ish kuni ichida yozma xabar bilan uni qaytarib olasiz.</p></div>
      </div>
    </section>
  );
}
