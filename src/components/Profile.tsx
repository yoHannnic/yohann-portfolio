/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Assets
 */
import profilePic from '@/assets/images/yohann_grad_pic_640x640.png';

/**
 * Constants
 */
import { socialLinks } from '@/constants';

/**
 * Components
 */
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';

/**
 * Node modules
 */
import { MapPin } from 'lucide-react';

export const Profile = () => {
  return (
    <aside
      data-lenis-prevent
      className='scrollbar-hidden my-6 flex w-full flex-col gap-6 self-start rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:w-80 lg:shrink-0 lg:overflow-y-auto'
    >
      <div className='flex items-center justify-between gap-4'>
        <h1 className='text-lg font-bold'>Yohann Nicholo Matibag</h1>
        <ThemeToggle />
      </div>

      <div className='relative'>
        <img
          src={profilePic}
          alt='Portrait of Yohann Nicholo Matibag'
          className='aspect-square w-full rounded-xl object-cover'
        />

        <span className='absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-background/80 px-2.5 py-1 text-xs font-medium text-primary backdrop-blur-sm'>
          <span className='size-1.5 animate-pulse rounded-full bg-primary' />
          Open to work
        </span>
      </div>

      <div className='space-y-4 text-sm'>
        <div>
          <p className='text-xs uppercase tracking-[0.16em] text-muted-foreground'>
            Specialization
          </p>
          <p className='mt-1 font-medium'>Frontend Development &amp; UI/UX</p>
        </div>

        <div>
          <p className='text-xs uppercase tracking-[0.16em] text-muted-foreground'>
            Based in
          </p>
          <p className='mt-1 flex items-center gap-1.5 font-medium'>
            <MapPin className='size-4 text-primary' />
            Rosario, Batangas
          </p>
        </div>
      </div>

      <div className='flex gap-3'>
        {socialLinks.map((social, i) => {
          const Icon = social.icon;

          return (
            <a
              key={i}
              href={social.link}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={social.label}
              className='rounded-full border border-border p-2.5 text-muted-foreground transition duration-200 hover:border-primary hover:text-primary'
            >
              <Icon className='size-5' />
            </a>
          );
        })}
      </div>

      <Button size='lg' nativeButton={false} render={<a href='#contact' />}>
        Let's Collaborate
      </Button>
    </aside>
  );
};
