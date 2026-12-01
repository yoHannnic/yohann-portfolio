/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';

/**
 * Components
 */
import { BackToTop } from '@/components/BackToTop';
import { SplashScreen } from '@/components/SplashScreen';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { About } from '@/components/About';
import { Resume } from '@/components/Resume';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export const App = () => {
  const [showSplash, setShowSplash] = useState(
    () => sessionStorage.getItem('portfolio-splash-seen') !== 'true',
  );

  const finishSplash = useCallback(() => {
    sessionStorage.setItem('portfolio-splash-seen', 'true');
    setShowSplash(false);
  }, []);

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');

      if (!anchor) return;

      const href = anchor.getAttribute('href');

      if (!href || href === '#') return;

      const target = document.querySelector<HTMLElement>(href);

      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
      window.history.replaceState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={finishSplash} />}
      </AnimatePresence>

      <main
        id='main-content'
        tabIndex={-1}
        className='mx-auto flex max-w-6xl flex-col px-5 pb-10 pt-24 outline-none focus:outline-none sm:px-8 md:px-10 md:pt-28'
      >
        <Hero />
        <Projects />
        <About />
        <Resume />
        <Contact />
        <Footer />
      </main>

      <BackToTop />
    </>
  );
};
