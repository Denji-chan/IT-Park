import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: 'none' }); // scroll bilan 1:1 yurishi uchun
ScrollTrigger.config({ ignoreMobileResize: true }); // telefonda manzil satri yashirinsa sakramaydi

// Ekran shartlari. Harakatni o'chirgan odamga hech biri ishlamaydi.
const MOTION = '(prefers-reduced-motion: no-preference)';
export const MQ = {
  motion: MOTION,
  wide: `${MOTION} and (min-width: 1001px) and (min-height: 680px)`,
  narrow: `${MOTION} and (max-width: 1000px), ${MOTION} and (max-height: 679px)`,
};

/** Elementdagi raqamni timeline ichida sanaydi: "7,5%" -> 0,0% ... 7,5% */
export function countUp(tl, el, vars = {}, at) {
  const [, num, tail] = el.dataset.count.match(/^([\d,]+)(.*)$/);
  const to = parseFloat(num.replace(',', '.'));
  const digits = num.includes(',') ? 1 : 0;
  const state = { v: 0 };
  const draw = () => {
    el.textContent = state.v.toFixed(digits).replace('.', ',') + tail;
  };
  draw();
  return tl.to(state, { v: to, onUpdate: draw, ...vars }, at);
}

export { gsap, ScrollTrigger, useGSAP };
