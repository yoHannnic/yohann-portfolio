import { Download, MapPin } from 'lucide-react';

import profilePic from '@/assets/images/yohann_grad_pic_640x640.webp';
import { education, experience, resumeUrl } from '@/constants';

const focusAreas = [
  'Frontend development',
  'UI/UX design',
  'Responsive layouts',
  'Accessibility',
  'Full-stack fundamentals',
];

export const About = () => {
  return (
    <section
      id='about'
      aria-labelledby='about-title'
      className='border-t border-[#ffffff10] py-12 text-[var(--white)]'
    >
      <div className='mx-auto max-w-5xl'>
        <p className='shiny-sec mb-2 text-lg'>Background</p>
        <h2
          id='about-title'
          className='mb-8 text-4xl font-medium md:text-5xl'
        >
          About
        </h2>

        <div className='grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start'>
          <div className='max-w-3xl'>
            <div className='space-y-5 text-[var(--white-icon)]'>
              <p>
                I&apos;m a frontend developer and UI/UX designer focused on
                modern, responsive, and user-centered interfaces. I turn ideas
                into experiences that stay accessible, fast, and maintainable.
              </p>
              <p>
                I graduated with a Bachelor of Computer Science from De La Salle
                Lipa in 2026 and now build with React, TypeScript, Tailwind CSS,
                and Figma. Coursework and personal projects keep stretching that
                into APIs, databases, and software engineering.
              </p>
              <p>
                I care about the details that make an interface feel effortless:
                clear hierarchy, thoughtful motion, keyboard access, and layouts
                that hold up at every screen size.
              </p>
            </div>

            <ul className='mt-6 flex flex-wrap gap-2'>
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className='rounded-full border border-[var(--white-icon-tr)] bg-[#1414149c] px-3 py-1 text-xs text-[var(--white-icon)]'
                >
                  {area}
                </li>
              ))}
            </ul>

            <a
              href={resumeUrl}
              download='Yohann-Matibag-Resume.pdf'
              className='mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--white-icon-tr)] bg-[#1414149c] px-5 py-3 text-sm text-[var(--white)] transition duration-300 hover:bg-[var(--white-icon-tr)]'
            >
              <Download
                className='size-4'
                aria-hidden
              />
              Download resume
            </a>
          </div>

          <div className='relative mx-auto w-full max-w-[280px] lg:mx-0'>
            <div
              aria-hidden
              className='absolute -inset-3 rounded-[2rem] border border-[var(--white-icon-tr)]'
            />
            <img
              src={profilePic}
              alt='Yohann Nicholo Matibag at his graduation'
              className='relative aspect-square w-full rounded-2xl border border-[#ffffff10] object-cover'
              loading='lazy'
              decoding='async'
            />
            <div className='relative mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--white-icon)]'>
              <span className='inline-flex items-center gap-1.5'>
                <MapPin
                  className='size-4 text-[var(--sec)]'
                  aria-hidden
                />
                Rosario, Batangas
              </span>
              <span className='inline-flex items-center gap-1.5'>
                <span className='size-1.5 rounded-full bg-emerald-400' />
                Open to work
              </span>
            </div>
          </div>
        </div>

        <div className='mt-14 grid gap-12 md:grid-cols-2'>
          <div>
            <div className='mb-6 flex flex-wrap items-center gap-3'>
              <h3 className='text-2xl font-medium'>Education</h3>
              <span className='rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300'>
                Graduated 2026
              </span>
            </div>
            <ul className='space-y-8 border-l border-[#ffffff10] pl-5'>
              {education.map((item) => (
                <li
                  key={item.title}
                  className='relative'
                >
                  <span
                    aria-hidden
                    className='absolute top-1.5 -left-[25px] size-2 rounded-full border border-[#101010] bg-[var(--sec)]'
                  />
                  <p className='text-sm text-[var(--sec)]'>{item.year}</p>
                  <h4 className='mt-1 text-lg font-medium'>{item.title}</h4>
                  <p className='text-sm text-[var(--white-icon)]'>
                    {item.institute}
                  </p>
                  <p className='mt-2 text-sm leading-6 text-[var(--white-icon)]'>
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className='mb-6 text-2xl font-medium'>Experience</h3>
            <ul className='space-y-8 border-l border-[#ffffff10] pl-5'>
              {experience.map((item) => (
                <li
                  key={item.title}
                  className='relative'
                >
                  <span
                    aria-hidden
                    className='absolute top-1.5 -left-[25px] size-2 rounded-full border border-[#101010] bg-[var(--sec)]'
                  />
                  <p className='text-sm text-[var(--sec)]'>{item.year}</p>
                  <h4 className='mt-1 text-lg font-medium'>{item.title}</h4>
                  <p className='text-sm text-[var(--white-icon)]'>
                    {item.institute}
                  </p>
                  <p className='mt-2 text-sm leading-6 text-[var(--white-icon)]'>
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
