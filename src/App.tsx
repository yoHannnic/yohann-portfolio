import { useEffect } from 'react';

import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Home } from '@/components/Home';
import { Nav } from '@/components/Nav';
import { Projects } from '@/components/Projects';
import { SmoothScroll } from '@/components/SmoothScroll';
import { scrollToSection } from '@/lib/scroll';

export const App = () => {
  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();
      scrollToSection(target, href);
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main
        id='main-content'
        tabIndex={-1}
        className='px-9 outline-none sm:px-16 lg:px-20'
      >
        <Home />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
};
