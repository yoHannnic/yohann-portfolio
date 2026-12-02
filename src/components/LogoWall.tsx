import { tools } from '@/constants';

export const LogoWall = () => {
  const row = [...tools, ...tools];

  return (
    <div className='group relative overflow-x-hidden py-8'>
      <div className='pointer-events-none absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-[#101010] to-transparent md:w-32' />
      <div className='pointer-events-none absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-[#101010] to-transparent md:w-32' />
      <div className='animate-logo-scroll flex w-max will-change-transform group-hover:[animation-play-state:paused] motion-reduce:animate-none'>
        {row.map((tool, index) => (
          <div
            key={`${tool.label}-${index}`}
            className='flex items-center gap-2 pr-12 md:pr-20'
            aria-hidden={index >= tools.length}
          >
            <img
              src={tool.imgSrc}
              alt=''
              className='h-7 w-auto object-contain opacity-60 transition-transform duration-300 group-hover:scale-110'
              width={28}
              height={28}
              loading='lazy'
              decoding='async'
              draggable={false}
            />
            <span className='text-lg font-medium whitespace-nowrap text-[var(--white-icon)]'>
              {tool.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
