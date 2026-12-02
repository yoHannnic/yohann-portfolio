import { contactEmail } from '@/constants';
import { LetterGlitch } from '@/components/LetterGlitch';
import { LogoWall } from '@/components/LogoWall';
import { SkillsList } from '@/components/SkillsList';

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/yoHannnic',
    path: 'M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yohannnicholomatibag',
    path: 'M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z',
  },
];

const iconButtonClass =
  'rounded-xl border border-[var(--white-icon-tr)] bg-[#1414149c] p-3 text-[var(--white-icon)] transition duration-300 ease-in-out hover:bg-[var(--white-icon-tr)] hover:text-white';

export const Home = () => {
  return (
    <section
      id='home'
      aria-labelledby='home-title'
      className='mt-12 text-[var(--white)] md:mt-0'
    >
      <div className='mx-auto max-w-5xl space-y-8 pb-14 md:py-36'>
        <div className='space-y-4 text-left'>
          <p className='shiny-white text-base md:text-lg'>
            Hi, I&apos;m Yohann Nicholo Matibag
          </p>
          <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8'>
            <h1
              id='home-title'
              className='text-5xl leading-none font-medium text-pretty text-[var(--white)] md:text-6xl'
            >
              Frontend <br /> Developer
            </h1>
            <p className='text-base text-[var(--white-icon)] md:text-2xl'>
              Transforming ideas into interactive and seamless digital
              experiences with cutting-edge{' '}
              <span className='shiny-sec'>frontend</span> development.
            </p>
          </div>
          <div className='flex justify-start gap-2 pt-3 md:pt-6'>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target='_blank'
                rel='noreferrer'
                aria-label={social.label}
                title={social.label}
                className={iconButtonClass}
              >
                <svg
                  viewBox='0 0 24 24'
                  className='size-8'
                  fill='currentColor'
                  aria-hidden
                >
                  <path d={social.path} />
                </svg>
              </a>
            ))}
            <a
              href={`mailto:${contactEmail}`}
              aria-label='Email'
              title='Email'
              className={iconButtonClass}
            >
              <svg
                viewBox='0 0 24 24'
                className='size-8'
                fill='currentColor'
                aria-hidden
              >
                <path d='m18.73 5.41l-1.28 1L12 10.46L6.55 6.37l-1.28-1A2 2 0 0 0 2 7.05v11.59A1.36 1.36 0 0 0 3.36 20h3.19v-7.72L12 16.37l5.45-4.09V20h3.19A1.36 1.36 0 0 0 22 18.64V7.05a2 2 0 0 0-3.27-1.64' />
              </svg>
            </a>
          </div>
          <p className='flex items-center gap-2 pt-1 text-sm text-[var(--white-icon)]'>
            <span className='size-2 rounded-full bg-emerald-400' />
            Available for frontend roles and freelance work
          </p>
        </div>

        <LogoWall />

        <div className='flex flex-col items-center gap-8 lg:flex-row lg:items-start'>
          <SkillsList />
          <div
            aria-hidden
            className='h-[280px] w-full max-w-md shrink-0 overflow-hidden rounded-2xl border border-[#ffffff08] lg:ml-16 lg:h-[320px] lg:w-[360px]'
          >
            <LetterGlitch />
          </div>
        </div>
      </div>
    </section>
  );
};
