import { useEffect } from 'react';
import { Folder, House, Send, User } from 'lucide-react';

import { useActiveSection } from '@/lib/useActiveSection';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', href: '#home', icon: House },
  { label: 'Projects', href: '#projects', icon: Folder },
  { label: 'About', href: '#about', icon: User },
  { label: 'Contact', href: '#contact', icon: Send },
];

const navHrefs = navItems.map((item) => item.href);

export const Nav = () => {
  const active = useActiveSection(navHrefs);

  useEffect(() => {
    const nav = document.getElementById('main-nav');
    let frame = 0;

    const update = () => {
      if (!nav) return;

      const scrolling = window.scrollY > 0;
      nav.classList.toggle('scrolling', scrolling);

      if (window.innerWidth >= 768) {
        if (!scrolling) {
          nav.style.width = '80%';
        } else {
          const progress = Math.min(window.scrollY / 1000, 1);
          const eased = 1 - (1 - progress) ** 4;
          const minWidth = 560;
          const maxWidth = window.innerWidth * 0.8;
          nav.style.width = `${maxWidth - (maxWidth - minWidth) * eased}px`;
        }
      } else {
        nav.style.width = '100%';
      }

      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className='flex w-full justify-center'>
      <nav
        id='main-nav'
        aria-label='Primary'
      >
        <ul className='mx-auto flex items-center justify-between gap-4 p-3 md:justify-center md:gap-12'>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.href;

            return (
              <li
                key={item.href}
                className='flex-1 md:flex-none'
              >
                <a
                  href={item.href}
                  className={cn(
                    'relative flex flex-col items-center gap-1 text-xs text-[var(--white-icon)] transition-colors md:text-base',
                    isActive && 'text-white',
                  )}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span
                    className={cn(
                      'absolute top-1/2 -left-6 hidden size-2 -translate-y-1/2 rounded-full bg-[#A9FF5B] transition-all duration-300 md:block',
                      isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                    )}
                  />
                  <Icon
                    className='size-5 md:hidden'
                    aria-hidden
                  />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};
