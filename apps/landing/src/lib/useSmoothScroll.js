import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger, MQ } from './gsap.js';

/** Sahifani yumshoq aylantiradi va ScrollTrigger bilan bitta soatda yuritadi. */
export function useSmoothScroll() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);

    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const lenis = new Lenis({ lerp: 0.09, anchors: true });
      const raf = (time) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });

    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);
}
