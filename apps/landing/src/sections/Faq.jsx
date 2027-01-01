import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap.js';
import { FAQ } from '../data/content.js';
import './Faq.css';

/**
 * Scroll qilganda belgi savollar bo'ylab pastga tushadi, yashil kartada javob almashadi.
 * Savol bosilsa, sahifa o'sha savolga boradi. Telefonda faqat karta ko'rinadi, savol uning ichida.
 * Harakat o'chirilgan yoki ekran juda past bo'lsa, hamma javob oddiy to'rda turadi.
 */
export default function Faq() {
  const root = useRef(null);

  const goTo = (i) => {
    const { top, height } = root.current.querySelector('.faq__track').getBoundingClientRect();
    const length = height - window.innerHeight;
    window.scrollTo(0, window.scrollY + top + (length * (i + 0.5)) / FAQ.length);
  };

  useGSAP(() => {
    const q = gsap.utils.selector(root);

    gsap.matchMedia().add(`${MQ.motion} and (min-height: 600px)`, () => {
      const track = q('.faq__track')[0];
      const mark = q('.faq__mark')[0];
      const asks = q('.faq__ask');
      const answers = q('.faq__answer');

      gsap.fromTo(q('.faq__view'), { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, ease: 'sine.out', scrollTrigger: { trigger: track, start: 'top 75%', end: 'top 25%', scrub: 1 },
      });

      // Vaqt birligi = bitta savol. Almashish har birlik chegarasida bo'ladi.
      const tl = gsap.timeline({
        defaults: { ease: 'sine.inOut' },
        scrollTrigger: {
          trigger: track, start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: ({ progress }) => {
            const now = Math.min(FAQ.length - 1, Math.floor(progress * FAQ.length));
            asks.forEach((el, i) => (i === now ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current')));
          },
        },
      });
      const spot = (i) => ({ y: () => asks[i].offsetTop, height: () => asks[i].offsetHeight });

      gsap.set(mark, { height: asks[0].offsetHeight });
      gsap.set(asks[0], { opacity: 1 });
      tl.set(mark, spot(0), 0).set({}, {}, FAQ.length);
      asks.forEach((ask, i) => {
        if (!i) return;
        const at = i - 0.22;
        tl.to(mark, { ...spot(i), duration: 0.44 }, at)
          .fromTo(asks[i - 1], { opacity: 1 }, { opacity: 0.42, duration: 0.3, immediateRender: false }, at)
          .fromTo(ask, { opacity: 0.42 }, { opacity: 1, duration: 0.3 }, at + 0.14)
          .fromTo(answers[i - 1], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, duration: 0.22, ease: 'sine.in', immediateRender: false }, at)
          .fromTo(answers[i], { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'sine.out' }, at + 0.18);
      });
    });
  }, { scope: root });

  return (
    <section className="faq" id="savol" ref={root} style={{ '--count': FAQ.length }}>
      <div className="faq__track">
        <div className="faq__view wrap">
          <h2><b>Ko‘p so‘raladigan</b> <span>savollar</span></h2>
          <div className="faq__asks">
            <span className="faq__mark" />
            {FAQ.map(([, ask], i) => <button type="button" className="faq__ask" key={ask} onClick={() => goTo(i)}>{ask}</button>)}
          </div>
          <div className="faq__card">
            {FAQ.map(([big, ask, text], i) => {
              const lines = big.split('\n');
              const chars = Math.max(3.6, ...lines.map((l) => l.length)); // 3.6: keng belgilar (%) ham sig'sin
              return (
                <article className="faq__answer" key={ask} style={{ '--chars': chars, '--lines': lines.length }}>
                  <h3>{ask}<i aria-hidden="true">{i + 1}/{FAQ.length}</i></h3>
                  <p className="faq__big">{big}</p>
                  <p className="faq__text">{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
