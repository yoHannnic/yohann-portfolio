import { useEffect } from 'react';
import Lenis from 'lenis';

import { setLenis } from '@/lib/lenis';
import { scrollToSection } from '@/lib/scroll';

/**
 * Global smooth scrolling. Lenis animates the real scroll position, so native
 * scroll events, the sticky nav, and the active-section observer all keep
 * working without any extra wiring.
 */
export const SmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    setLenis(lenis);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    // Landing directly on a #section URL should respect the nav offset too.
    if (window.location.hash) {
      const target = document.querySelector<HTMLElement>(window.location.hash);

      if (target) {
        requestAnimationFrame(() => scrollToSection(target));
      }
    }

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
};
