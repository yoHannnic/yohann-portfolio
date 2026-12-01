/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight, Clock3, Route } from 'lucide-react';

import { fadeUp } from '@/lib/animations';
import type { ProjectType } from '@/types';

export const ProjectCard = ({
  projectLink,
  tags,
  title,
  description,
  image,
  screenshots,
  status,
}: ProjectType) => {
  const previews =
    screenshots ??
    (image
      ? [
          {
            src: image,
            alt: `${title} project preview`,
            caption: 'Project preview',
          },
        ]
      : []);

  return (
    <motion.article
      variants={fadeUp}
      className='group grid overflow-hidden rounded-2xl border border-border bg-card/60 transition-colors duration-200 hover:border-primary/40 md:grid-cols-[1.15fr_.85fr]'
    >
      {previews.length > 0 ? (
        <div className='grid content-start grid-cols-2 gap-3 border-b border-border bg-muted/40 p-3 md:border-b-0 md:border-r md:p-4'>
          {previews.map((preview) => (
            <figure key={preview.src} className='min-w-0'>
              <a
                href={preview.src}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Open full-size screenshot: ${preview.caption}`}
                className='block overflow-hidden rounded-lg border border-border bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
              >
                <img
                  src={preview.src}
                  alt={preview.alt}
                  className='aspect-[1.31] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]'
                  loading='lazy'
                  decoding='async'
                />
              </a>
              <figcaption className='px-1 pt-2 text-xs text-muted-foreground'>
                {preview.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div
          role='img'
          aria-label='TransitPH project illustration, currently in development'
          className='relative flex min-h-64 items-center justify-center overflow-hidden border-b border-border bg-muted/40 md:min-h-[300px] md:border-b-0 md:border-r'
        >
          <svg
            aria-hidden='true'
            viewBox='0 0 520 340'
            preserveAspectRatio='xMidYMid slice'
            className='absolute inset-0 h-full w-full text-primary/35'
          >
            <path
              d='M-35 254C74 248 92 116 205 134s115 111 213 89 91-116 160-129'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeDasharray='5 9'
            />
            <path
              d='M41 360c8-98 97-98 118-176s54-100 135-98 101 74 203 44'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeDasharray='4 10'
            />
            <circle cx='205' cy='134' r='7' fill='currentColor' />
            <circle cx='418' cy='223' r='7' fill='currentColor' />
            <circle cx='294' cy='86' r='7' fill='currentColor' />
          </svg>
          <div className='relative flex items-center gap-3 rounded-2xl border border-border bg-background/85 px-5 py-4 shadow-lg backdrop-blur'>
            <Route className='size-6 text-primary' aria-hidden='true' />
            <span className='font-syne text-2xl font-bold tracking-tight'>
              Transit<span className='text-primary'>PH</span>
            </span>
          </div>
          <span className='absolute bottom-4 left-4 text-xs uppercase tracking-[0.16em] text-muted-foreground'>
            Project in development
          </span>
        </div>
      )}

      <div className='flex flex-col p-6 md:p-8'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h3 className='text-xl font-semibold tracking-tight'>{title}</h3>
          {status && (
            <span className='inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300'>
              <Clock3 className='size-3.5' aria-hidden='true' />
              {status}
            </span>
          )}
        </div>

        <p className='mt-3 text-sm leading-6 text-muted-foreground'>
          {description}
        </p>

        {tags.length > 0 && (
          <div className='mt-6 flex flex-wrap gap-2'>
            {tags.map((tag) => (
              <span
                key={tag}
                className='rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary'
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {projectLink ? (
          <a
            href={projectLink}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-foreground transition-colors hover:text-primary'
          >
            View project
            <ArrowUpRight className='size-4' aria-hidden='true' />
          </a>
        ) : (
          <p className='mt-auto pt-6 text-sm text-muted-foreground'>
            Preview coming soon
          </p>
        )}
      </div>
    </motion.article>
  );
};
