import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Send } from 'lucide-react';

import { contactEmail, contactLocation } from '@/constants';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fieldClass =
  'w-full rounded-lg border border-[var(--white-icon-tr)] bg-[#101010] px-4 py-3 text-sm text-[var(--white)] outline-none transition placeholder:text-[var(--white-icon)]/70 focus:border-[var(--sec)]/60 focus:ring-2 focus:ring-[var(--sec)]/30';

const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as
  string | undefined;

export const Contact = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);

      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.assign(`mailto:${contactEmail}`);
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (formEndpoint) {
      setStatus('sending');

      try {
        const response = await fetch(formEndpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) throw new Error('Form submission failed');

        form.reset();
        setStatus('sent');
      } catch (error) {
        console.error(error);
        setStatus('error');
      }

      return;
    }

    const name = String(data.get('from_name') ?? '');
    const email = String(data.get('reply_to') ?? '');
    const message = String(data.get('message') ?? '');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.assign(
      `mailto:${contactEmail}?subject=${subject}&body=${body}`,
    );
    setStatus('sent');
  };

  return (
    <section
      id='contact'
      aria-labelledby='contact-title'
      className='w-full border-t border-[#ffffff10] py-12'
    >
      <div className='mx-auto max-w-5xl'>
        <p className='shiny-sec mb-2 text-lg'>Let&apos;s talk</p>
        <h2
          id='contact-title'
          className='mb-8 text-4xl font-medium text-[var(--white)] md:text-5xl'
        >
          Contact
        </h2>

        <div className='grid grid-cols-1 gap-10 md:grid-cols-2'>
          <div className='text-[var(--white-icon)]'>
            <p className='max-w-sm'>
              Have a question, a project in mind, or a role you think I&apos;d
              be a good fit for? My inbox is always open.
            </p>

            <div className='mt-8 space-y-4 text-sm'>
              <div className='flex items-start gap-3'>
                <Mail
                  className='mt-0.5 size-4 shrink-0 text-[var(--sec)]'
                  aria-hidden
                />
                <div className='min-w-0'>
                  <p className='text-xs tracking-[0.16em] uppercase'>Email</p>
                  <div className='mt-1 flex flex-wrap items-center gap-2'>
                    <a
                      href={`mailto:${contactEmail}`}
                      className='text-[var(--white)] underline-offset-4 hover:underline'
                    >
                      {contactEmail}
                    </a>
                    <button
                      type='button'
                      onClick={copyEmail}
                      className='inline-flex items-center gap-1 rounded-full border border-[var(--white-icon-tr)] px-2 py-1 text-[11px] transition hover:bg-[var(--white-icon-tr)] hover:text-white'
                    >
                      {copied ? (
                        <Check
                          className='size-3'
                          aria-hidden
                        />
                      ) : (
                        <Copy
                          className='size-3'
                          aria-hidden
                        />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <MapPin
                  className='mt-0.5 size-4 shrink-0 text-[var(--sec)]'
                  aria-hidden
                />
                <div>
                  <p className='text-xs tracking-[0.16em] uppercase'>
                    Location
                  </p>
                  <p className='mt-1 text-[var(--white)]'>{contactLocation}</p>
                </div>
              </div>
            </div>

            <div className='mt-8 flex items-center gap-2 text-sm'>
              <span className='size-2 rounded-full bg-emerald-400' />
              Available for frontend roles and freelance work
            </div>

            <p className='mt-3 text-xs'>I usually reply within 1–2 days.</p>
          </div>

          {status === 'sent' ? (
            <div
              role='status'
              aria-live='polite'
              className='flex flex-col items-start justify-center rounded-2xl border border-[var(--white-icon-tr)] bg-[#141414]/70 p-6'
            >
              <CheckCircle2
                className='size-8 text-emerald-400'
                aria-hidden
              />
              <h3 className='mt-4 text-xl font-medium text-[var(--white)]'>
                {formEndpoint ? 'Message sent' : 'Message ready'}
              </h3>
              <p className='mt-2 text-sm leading-6 text-[var(--white-icon)]'>
                {formEndpoint
                  ? 'Thanks for reaching out. I’ll get back to you as soon as I can.'
                  : 'Your email app should open with the message ready to send. If it doesn’t, email me directly.'}
              </p>
              <button
                type='button'
                onClick={() => setStatus('idle')}
                className='mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--white-icon-tr)] px-4 py-2 text-sm text-[var(--white)] transition hover:bg-[var(--white-icon-tr)]'
              >
                <Send
                  className='size-4'
                  aria-hidden
                />
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className='flex flex-col gap-4 rounded-2xl border border-[var(--white-icon-tr)] bg-[#141414]/70 p-5 md:p-6'
            >
              <input
                type='hidden'
                name='_subject'
                value='New portfolio inquiry'
              />
              <input
                type='text'
                name='_gotcha'
                tabIndex={-1}
                autoComplete='off'
                aria-hidden
                className='hidden'
              />

              <div className='flex flex-col gap-1.5'>
                <label
                  htmlFor='contact-name'
                  className='sr-only'
                >
                  Name
                </label>
                <input
                  id='contact-name'
                  type='text'
                  name='from_name'
                  placeholder='Name'
                  required
                  autoComplete='name'
                  className={fieldClass}
                />
              </div>

              <div className='flex flex-col gap-1.5'>
                <label
                  htmlFor='contact-email'
                  className='sr-only'
                >
                  Email
                </label>
                <input
                  id='contact-email'
                  type='email'
                  name='reply_to'
                  placeholder='Email'
                  required
                  autoComplete='email'
                  className={fieldClass}
                />
              </div>

              <div className='flex flex-col gap-1.5'>
                <label
                  htmlFor='contact-message'
                  className='sr-only'
                >
                  Message
                </label>
                <textarea
                  id='contact-message'
                  name='message'
                  placeholder='Tell me a little about what you have in mind'
                  rows={6}
                  required
                  className={`${fieldClass} resize-none`}
                />
              </div>

              {status === 'error' && (
                <p
                  role='alert'
                  className='text-sm text-red-400'
                >
                  Something went wrong. Please email me at{' '}
                  <a
                    href={`mailto:${contactEmail}`}
                    className='underline'
                  >
                    {contactEmail}
                  </a>
                  .
                </p>
              )}

              <button
                type='submit'
                disabled={status === 'sending'}
                className='mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--white-icon-tr)] bg-[var(--white-icon-tr)] px-4 py-3 text-sm text-[var(--white)] transition hover:bg-[var(--sec)] hover:text-[#101010] disabled:cursor-not-allowed disabled:opacity-60'
              >
                <Send
                  className='size-4'
                  aria-hidden
                />
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>

              <p className='text-center text-[11px] leading-5'>
                {formEndpoint
                  ? 'Your message goes straight to my inbox.'
                  : 'This opens your email app with the message ready to send.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
