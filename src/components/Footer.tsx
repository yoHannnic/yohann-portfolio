import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';

import {
  contactEmail,
  contactLocation,
  resumeUrl,
  socialLinks,
} from '@/constants';

const stack = [
  { label: 'Built with', name: 'React', icon: '/react.svg' },
  { label: 'Styled with', name: 'Tailwind CSS', icon: '/tailwindcss.svg' },
  { label: 'Deployed on', name: 'Vercel', icon: '/vercel.svg' },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className='w-full px-9 sm:px-16 lg:px-20'>
      <div className='mx-auto max-w-5xl border-t border-[#ffffff10] py-12'>
        <div className='grid gap-10 lg:grid-cols-3'>
          <div>
            <p className='text-xs tracking-[0.18em] text-[var(--white-icon)] uppercase'>
              Let&apos;s connect
            </p>
            <p className='mt-3 max-w-xs text-sm leading-6 text-[var(--white-icon)]'>
              I&apos;m always happy to talk about frontend work, design, or a
              good collaboration.
            </p>

            <div className='mt-6 flex flex-wrap gap-3'>
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.link}
                    target={social.target ?? '_blank'}
                    rel='noreferrer'
                    aria-label={social.label}
                    title={social.label}
                    className='flex size-10 items-center justify-center rounded-xl border border-[var(--white-icon-tr)] bg-[#1414149c] text-[var(--white-icon)] transition duration-300 hover:bg-[var(--white-icon-tr)] hover:text-white'
                  >
                    <Icon
                      className='size-4'
                      aria-hidden
                    />
                  </a>
                );
              })}
            </div>

            <a
              href={`mailto:${contactEmail}`}
              className='mt-6 inline-flex items-center gap-2 text-sm text-[var(--white-icon)] transition hover:text-[var(--white)]'
            >
              <Mail
                className='size-4 text-[var(--sec)]'
                aria-hidden
              />
              {contactEmail}
            </a>
          </div>

          <div>
            <p className='text-xs tracking-[0.18em] text-[var(--white-icon)] uppercase'>
              This site
            </p>

            <ul className='mt-4 space-y-3'>
              {stack.map((item) => (
                <li
                  key={item.name}
                  className='flex items-center gap-3 text-sm'
                >
                  <span className='w-24 text-[var(--white-icon)]'>
                    {item.label}
                  </span>
                  <img
                    src={item.icon}
                    alt=''
                    className='size-5 object-contain opacity-70'
                    width={20}
                    height={20}
                    loading='lazy'
                  />
                  <span className='text-[var(--white)]'>{item.name}</span>
                </li>
              ))}
            </ul>

            <a
              href='https://github.com/yoHannnic/yohann-portfolio'
              target='_blank'
              rel='noreferrer'
              className='mt-6 inline-flex items-center gap-1.5 text-sm text-[var(--white-icon)] transition hover:text-[var(--white)]'
            >
              View source
              <ArrowUpRight
                className='size-4'
                aria-hidden
              />
            </a>
          </div>

          <div>
            <p className='text-xs tracking-[0.18em] text-[var(--white-icon)] uppercase'>
              Currently
            </p>

            <div className='mt-4 rounded-2xl border border-[var(--white-icon-tr)] bg-[#141414]/70 p-5'>
              <p className='flex items-center gap-2 text-sm text-[var(--white)]'>
                <span className='size-2 rounded-full bg-emerald-400' />
                Open to frontend roles
              </p>

              <p className='mt-3 text-sm leading-6 text-[var(--white-icon)]'>
                Building <span className='text-[var(--white)]'>TransitPH</span>,
                a public transport companion for the Philippines.
              </p>

              <p className='mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--white-icon)]'>
                <MapPin
                  className='size-3.5 text-[var(--sec)]'
                  aria-hidden
                />
                {contactLocation}
              </p>

              <a
                href={resumeUrl}
                download='Yohann-Matibag-Resume.pdf'
                className='mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--white-icon-tr)] px-4 py-2 text-xs text-[var(--white)] transition hover:bg-[var(--white-icon-tr)]'
              >
                <Download
                  className='size-3.5'
                  aria-hidden
                />
                Download resume
              </a>
            </div>
          </div>
        </div>

        <div className='mt-12 flex flex-col gap-3 border-t border-[#ffffff10] pt-8 text-center text-xs text-[var(--white-icon)] sm:flex-row sm:items-center sm:justify-between sm:text-left'>
          <p>© {year} Yohann Nicholo Matibag. All rights reserved.</p>
          <p>
            Template design by{' '}
            <a
              href='https://github.com/Gothsec'
              target='_blank'
              rel='noreferrer'
              className='transition hover:text-[var(--white)]'
            >
              Andres Hernandez
            </a>{' '}
            · Distributed by{' '}
            <a
              href='https://themewagon.com'
              target='_blank'
              rel='noreferrer'
              className='transition hover:text-[var(--white)]'
            >
              ThemeWagon
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
