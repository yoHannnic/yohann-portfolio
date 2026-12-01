/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Types
 */
import type { ExperienceType } from '@/types';

export const ExpCard = ({
  item,
  kind = 'education',
}: {
  item: ExperienceType;
  kind?: 'education' | 'experience';
}) => {
  return (
    <div className='group relative'>
      <div className='absolute -left-7.5 top-2 size-3 rounded-full border-2 border-background bg-muted-foreground transition-colors duration-300 group-hover:bg-primary' />

      <span className='text-sm font-medium tracking-wide text-muted-foreground transition-colors duration-300 group-hover:text-primary'>
        {item.year}
      </span>

      <h3 className='mt-1 text-lg font-semibold'>{item.title}</h3>

      <p className='mb-1 text-sm text-muted-foreground'>
        {kind === 'education' ? 'Course by' : 'At'}{' '}
        <span className='font-medium text-foreground'>{item.institute}</span>
      </p>

      <p className='text-sm leading-6 text-muted-foreground'>{item.desc}</p>
    </div>
  );
};
