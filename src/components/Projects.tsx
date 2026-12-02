import { ArrowUpRight, CodeXml, Route } from 'lucide-react';

import { projectsData } from '@/constants';
import { cn } from '@/lib/utils';

const actionClass =
  'flex size-11 items-center justify-center rounded-xl border border-[var(--white-icon-tr)] bg-[#1414149c] text-[var(--white-icon)] transition duration-300 ease-in-out hover:bg-[var(--white-icon-tr)] hover:text-white';

const statusTone = (status: string) => {
  const normalized = status.toLowerCase();

  if (normalized.includes('deploy')) {
    return 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300';
  }

  if (normalized.includes('progress') || normalized.includes('development')) {
    return 'border-amber-400/25 bg-amber-400/10 text-amber-300';
  }

  if (normalized.includes('contributor')) {
    return 'border-violet-400/25 bg-violet-400/10 text-violet-300';
  }

  return 'border-white/10 bg-white/5 text-[var(--white-icon)]';
};

const ProjectPlaceholder = ({ title }: { title: string }) => {
  const head = title.slice(0, -2);
  const tail = title.slice(-2);

  return (
    <div className='relative flex h-48 items-center justify-center overflow-hidden bg-[#141414] md:h-72'>
      <svg
        aria-hidden
        viewBox='0 0 520 340'
        preserveAspectRatio='xMidYMid slice'
        className='absolute inset-0 h-full w-full text-[var(--sec)]/25'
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
        <circle
          cx='205'
          cy='134'
          r='7'
          fill='currentColor'
        />
        <circle
          cx='418'
          cy='223'
          r='7'
          fill='currentColor'
        />
        <circle
          cx='294'
          cy='86'
          r='7'
          fill='currentColor'
        />
      </svg>

      <div className='relative flex items-center gap-3 rounded-2xl border border-[#ffffff10] bg-[#101010]/85 px-5 py-4 shadow-lg backdrop-blur'>
        <Route
          className='size-6 text-[var(--sec)]'
          aria-hidden
        />
        <span className='text-2xl font-semibold tracking-tight text-[var(--white)]'>
          {head}
          <span className='text-[var(--sec)]'>{tail}</span>
        </span>
      </div>

      <span className='absolute bottom-4 left-4 text-[10px] tracking-[0.18em] text-[var(--white-icon)] uppercase'>
        Project in development
      </span>
    </div>
  );
};

export const Projects = () => {
  return (
    <section
      id='projects'
      aria-labelledby='projects-title'
      className='border-t border-[#ffffff10] py-12 text-[var(--white)]'
    >
      <div className='mx-auto max-w-5xl'>
        <p className='shiny-sec mb-2 text-lg'>My work</p>
        <h2
          id='projects-title'
          className='mb-8 text-4xl font-medium md:text-5xl'
        >
          Projects
        </h2>

        <div className='grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2'>
          {projectsData.map((project) => {
            const image = project.screenshots?.[0]?.src ?? project.image;
            const preview = project.projectLink;
            const status = project.status ?? 'Deployed';

            return (
              <article
                key={project.title}
                className='group flex flex-col'
              >
                <div className='relative mb-4 overflow-hidden rounded-2xl border border-[#ffffff10] shadow-lg shadow-black/20'>
                  {image ? (
                    preview ? (
                      <a
                        href={preview}
                        target='_blank'
                        rel='noreferrer'
                        aria-label={`Open ${project.title} live site`}
                        className='block'
                      >
                        <img
                          src={image}
                          alt={
                            project.screenshots?.[0]?.alt ??
                            `${project.title} project preview`
                          }
                          className='h-48 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] md:h-72'
                          loading='lazy'
                          decoding='async'
                        />
                      </a>
                    ) : (
                      <img
                        src={image}
                        alt={
                          project.screenshots?.[0]?.alt ??
                          `${project.title} project preview`
                        }
                        className='h-48 w-full object-cover object-top md:h-72'
                        loading='lazy'
                        decoding='async'
                      />
                    )
                  ) : (
                    <ProjectPlaceholder title={project.title} />
                  )}

                  {preview && (
                    <span className='pointer-events-none absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-[#ffffff12] bg-[#101010]/80 text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100'>
                      <ArrowUpRight
                        className='size-5'
                        aria-hidden
                      />
                    </span>
                  )}
                </div>

                <div className='flex flex-1 items-start gap-3 px-3'>
                  <div className='min-w-0 flex-1'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <h3 className='text-2xl font-semibold'>
                        {preview ? (
                          <a
                            href={preview}
                            target='_blank'
                            rel='noreferrer'
                            className='transition-colors hover:text-[var(--sec)]'
                          >
                            {project.title}
                          </a>
                        ) : (
                          project.title
                        )}
                      </h3>

                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium',
                          statusTone(status),
                        )}
                      >
                        <span className='size-1.5 rounded-full bg-current' />
                        {status}
                      </span>
                    </div>

                    <p className='mt-2 line-clamp-2 text-sm leading-6 text-[var(--white-icon)]'>
                      {project.description}
                    </p>

                    {project.tags.length > 0 && (
                      <ul className='mt-3 flex flex-wrap gap-2'>
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className='rounded-full border border-[var(--white-icon-tr)] px-2 py-0.5 text-[11px] text-[var(--white-icon)]'
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className='flex shrink-0 gap-2 pl-1'>
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target='_blank'
                        rel='noreferrer'
                        aria-label={`${project.title} source code on GitHub`}
                        className={actionClass}
                      >
                        <CodeXml
                          className='size-5'
                          aria-hidden
                        />
                      </a>
                    )}

                    {preview && (
                      <a
                        href={preview}
                        target='_blank'
                        rel='noreferrer'
                        aria-label={`Open ${project.title} live site`}
                        className={actionClass}
                      >
                        <ArrowUpRight
                          className='size-5'
                          aria-hidden
                        />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <a
          href='https://github.com/yoHannnic'
          target='_blank'
          rel='noreferrer'
          className='mt-12 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--white-icon-tr)] bg-[#1414149c] p-3 text-[var(--white-icon)] transition duration-300 ease-in-out hover:scale-[1.01] hover:bg-[var(--white-icon-tr)] hover:text-white'
        >
          <span className='text-base md:text-lg'>More projects on</span>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 24 24'
            fill='currentColor'
            className='size-6'
            aria-hidden
          >
            <path d='M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z' />
          </svg>
        </a>
      </div>
    </section>
  );
};
