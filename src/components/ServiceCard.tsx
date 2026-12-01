/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Types
 */
import type { ServiceType } from '@/types';

/**
 * Assets
 */
import { ArrowUpRight } from 'lucide-react';

export const ServiceCard = ({ service }: { service: ServiceType }) => {
  return (
    <div className='group relative flex items-start justify-between gap-6 rounded-2xl border border-border bg-card/40 p-8 transition-all duration-300 hover:border-primary/40 hover:bg-muted/40'>
      <div>
        <h3 className='mb-1 text-lg font-medium text-foreground'>
          {service.title}
        </h3>

        <p className='mb-3 text-sm leading-6 text-muted-foreground'>
          {service.desc}
        </p>
      </div>

      <div className='flex shrink-0 flex-col items-end gap-4'>
        <div className='rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary transition-transform duration-300 group-hover:scale-105'>
          {service.icon}
        </div>

        <ArrowUpRight className='size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary' />
      </div>
    </div>
  );
};
