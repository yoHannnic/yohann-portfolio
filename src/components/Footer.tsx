/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Constants
 */
import { socialLinks } from '@/constants';

/**
 * Node modules
 */
import { useEffect, useState } from 'react';

/**
 * Assets
 */
import { Check, Link2 } from 'lucide-react';

/**
 * Components
 */
import { Button } from '@/components/ui/button';

export const Footer = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      window.prompt('Copy this portfolio link:', window.location.href);
    }
  };

  return (
    <footer className='mt-24 border-t border-border py-10 text-center'>
      <p className='text-sm text-muted-foreground'>
        © 2026 Yohann Nicholo Matibag. Built with React, TypeScript &amp;
        Tailwind CSS.
      </p>

      <div className='mt-4 flex flex-wrap items-center justify-center gap-4'>
        {socialLinks.map((social, i) => {
          const Icon = social.icon;

          return (
            <a
              key={i}
              href={social.link}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={social.label}
              className='text-muted-foreground transition-colors duration-200 hover:text-primary'
            >
              <Icon className='size-5' />
            </a>
          );
        })}

        <Button
          variant='ghost'
          size='sm'
          onClick={copyPortfolioLink}
          aria-live='polite'
          className='text-muted-foreground'
        >
          {copied ? <Check className='size-4' /> : <Link2 className='size-4' />}
          {copied ? 'Link copied' : 'Share portfolio'}
        </Button>
      </div>
    </footer>
  );
};
