/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { useState } from 'react';

/**
 * Custom modules
 */
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/lib/useActiveSection';

/**
 * Components
 */
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

/**
 * Constants
 */
import { navLinks, socialLinks } from '@/constants';

/**
 * Assets
 */
import { MenuIcon } from 'lucide-react';

export const Sidebar = () => {
  const ids = navLinks.map((link) => link.link);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant='ghost'
            size='icon'
            aria-label='Open menu'
            className='fixed right-4 top-4 z-50 m-4 size-11 cursor-pointer rounded-full border-2 border-border bg-neutral-800 hover:border-primary hover:text-primary lg:hidden'
          />
        }
      >
        <MenuIcon size={24} />
      </SheetTrigger>

      <SheetContent
        side='right'
        data-lenis-prevent
        className='w-80 overflow-y-auto border-border bg-neutral-900 py-6 pl-10'
      >
        <SheetTitle className='text-lg font-semibold'>Menu</SheetTitle>

        <nav className='mt-4 flex flex-col gap-4'>
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.link}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-2.5 text-base text-neutral-300 transition-colors duration-200 hover:text-primary',
                  active === link.link && 'text-primary',
                )}
              >
                <Icon className='size-4' />
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className='mt-20'>
          <p className='pb-2'>Socials</p>

          <div className='flex gap-3 text-neutral-500'>
            {socialLinks.map((social, i) => {
              const Icon = social.icon;

              return (
                <a
                  key={i}
                  href={social.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={social.label}
                  className='rounded-full border-2 border-neutral-500 p-2 transition duration-200 hover:border-primary hover:text-primary'
                >
                  <Icon className='size-4' />
                </a>
              );
            })}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
