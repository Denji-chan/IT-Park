import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, MQ } from './gsap.js';

let lenis = null;

/** Berilgan balandlikka (px) yumshoq olib boradi. */
export const scrollToY = (y) => (lenis ? lenis.scrollTo(y) : window.scrollTo(0, y));

/** Sahifani yumshoq aylantiradi va ScrollTrigger bilan bitta soatda yuritadi. */
export function useSmoothScroll() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);

    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      lenis = new Lenis({ lerp: 0.09, anchors: true });
      const raf = (time) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        lenis = null;
      };
    });

    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);
}
