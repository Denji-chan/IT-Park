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

export { gsap, ScrollTrigger, useGSAP };
