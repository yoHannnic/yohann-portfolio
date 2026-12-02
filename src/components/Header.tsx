/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { useActiveSection } from '@/lib/useActiveSection';
import { ThemeToggle } from '@/components/ThemeToggle';

const links = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];
const sectionIds = links.map((link) => link.href);

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className='fixed inset-x-0 top-3 z-50 px-3'>
      <div
        className={cn(
          'mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border px-4 transition-[background-color,border-color,box-shadow] duration-300 sm:px-6',
          scrolled
            ? 'border-border/80 bg-background/90 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/20'
            : 'border-border/60 bg-background/75 backdrop-blur-lg',
        )}
      >
        <a
          href='#hero'
          aria-label='Go to introduction'
          className='font-syne text-sm font-bold tracking-tight'
        >
          Y<span className='text-primary'>.</span>NM
        </a>

        <nav
          className='hidden h-full items-center gap-7 md:flex'
          aria-label='Primary navigation'
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'relative flex h-full items-center text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground',
                active === link.href && 'font-medium text-foreground',
              )}
              aria-current={active === link.href ? 'location' : undefined}
            >
              {link.label}
              <span
                aria-hidden
                className={cn(
                  'absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-primary transition-transform duration-200',
                  active === link.href && 'scale-100',
                )}
              />
            </a>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          <a
            href='#contact'
            className='hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex'
          >
            Let's talk
          </a>
          <ThemeToggle />
          <button
            type='button'
            onClick={() => setOpen((value) => !value)}
            className='flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted md:hidden'
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
          >
            {open ? <X className='size-4' /> : <Menu className='size-4' />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className='mx-auto mt-2 max-w-5xl rounded-2xl border border-border bg-background/95 p-3 shadow-xl backdrop-blur-xl md:hidden'
            aria-label='Mobile navigation'
          >
            <div className='flex flex-col'>
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.href ? 'location' : undefined}
                  className={cn(
                    'rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-muted',
                    active === link.href
                      ? 'text-primary'
                      : 'text-muted-foreground',
                  )}
                >
                  {link.label}
                </a>
              ))}
              <a
                href='#contact'
                onClick={() => setOpen(false)}
                className='mt-2 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground'
              >
                Let's talk
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
