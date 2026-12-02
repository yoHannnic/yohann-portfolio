/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

import { useEffect, useState } from 'react';

import { getLenis } from '@/lib/lenis';
import { getSectionTop } from '@/lib/scroll';

export const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id.replace('#', '')))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      // A few pixels of tolerance keeps the section under the nav active even
      // when Lenis lands on a fractional scroll position.
      const line = getSectionTop() + 8;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section.id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        current = sections[sections.length - 1].id;
      }

      setActive(`#${current}`);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Lenis suppresses the last native scroll event of a programmatic scroll,
    // so also listen to the instance itself to keep the active link accurate.
    const lenis = getLenis();
    lenis?.on('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      lenis?.off('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
};
