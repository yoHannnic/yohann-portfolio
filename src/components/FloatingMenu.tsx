/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Custom modules
 */
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/lib/useActiveSection';

/**
 * Constants
 */
import { navLinks } from '@/constants';

export const FloatingMenu = () => {
  const ids = navLinks.map((link) => link.link);
  const active = useActiveSection(ids);

  return (
    <div
      className='fixed right-10 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-border bg-black/70 py-3 backdrop-blur-sm lg:flex'
      aria-label='Section navigation'
    >
      {navLinks.map((link) => {
        const Icon = link.icon;
        const isActive = active === link.link;

        return (
          <a
            key={link.label}
            href={link.link}
            title={link.label}
            aria-label={link.label}
            className={cn(
              'relative flex size-10 items-center justify-center rounded-full text-neutral-400 transition-colors duration-200 hover:text-primary',
              isActive && 'text-primary',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'absolute left-0 h-5 w-0.5 rounded-full bg-primary opacity-0 transition-opacity duration-200',
                isActive && 'opacity-100',
              )}
            />
            <Icon className='size-5' />
          </a>
        );
      })}
    </div>
  );
};
