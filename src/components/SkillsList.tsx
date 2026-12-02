import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

import { services } from '@/constants';
import { cn } from '@/lib/utils';

export const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(
    services[0]?.title ?? null,
  );

  return (
    <div className='pt-3 text-left md:pt-9'>
      <h2 className='text-3xl font-semibold text-[var(--white)] md:mb-6 md:text-4xl'>
        What I do?
      </h2>

      <ul className='mt-4 space-y-4 text-lg'>
        {services.map((service, index) => {
          const open = openItem === service.title;
          const panelId = `service-panel-${index}`;

          return (
            <li key={service.title}>
              <button
                type='button'
                onClick={() => setOpenItem(open ? null : service.title)}
                aria-expanded={open}
                aria-controls={panelId}
                className='w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--white-icon-tr)] bg-[#1414149c] text-left transition-colors hover:bg-[#1c1c1c] md:w-[400px]'
              >
                <span className='flex items-center gap-3 p-4'>
                  {service.icon}
                  <span className='flex min-w-0 flex-1 items-center justify-between gap-2'>
                    <span className='truncate text-lg text-[var(--white)]'>
                      {service.title}
                    </span>
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        'size-6 shrink-0 text-[var(--white)] transition-transform duration-300',
                        open && 'rotate-180',
                      )}
                    />
                  </span>
                </span>

                <span
                  id={panelId}
                  className={cn(
                    'grid transition-all duration-300 ease-out',
                    open
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <span className='overflow-hidden'>
                    <span className='block px-4 pb-4 text-sm leading-6 text-[var(--white-icon)]'>
                      {service.desc}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
