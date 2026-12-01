/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';

/**
 * Custom modules
 */
import { fadeUp } from '@/lib/animations';

/**
 * Components
 */
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SectionHeader } from '@/components/SectionHeader';

/**
 * Constants
 */
import { contactEmail, socialLinks } from '@/constants';

/**
 * Assets
 */
import { Mail, Send } from 'lucide-react';

/**
 * Types
 */
type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'sent' | 'unconfigured'>('idle');

  const form = useForm<ContactFormValues>({
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const { errors } = form.formState;

  const onSubmit = (values: ContactFormValues) => {
    if (!contactEmail) {
      setStatus('unconfigured');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    );

    window.location.assign(
      `mailto:${contactEmail}?subject=${subject}&body=${body}`,
    );
  };

  return (
    <motion.section
      id='contact'
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.8 }}
      variants={fadeUp}
      className='mt-30 scroll-mt-10'
    >
      <SectionHeader
        subtitle='Contact'
        title="Let's Make Something Awesome Together!"
      />

      <motion.p
        variants={fadeUp}
        className='mt-6 max-w-3xl text-neutral-300'
      >
        Have a project in mind, a question, or just want to say hi? Fill out the
        form and I'll get back to you as soon as I can.
      </motion.p>

      {status === 'unconfigured' ? (
        <div
          role='alert'
          className='mt-10 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-8 text-center'
        >
          <p className='text-lg font-semibold text-amber-300'>
            Email delivery hasn't been configured yet
          </p>

          <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground'>
            The form is ready, but I haven't added a destination email yet.
            LinkedIn is the fastest way to reach me right now.
          </p>

          <Button
            variant='outline'
            className='mt-5'
            onClick={() => setStatus('idle')}
          >
            Write another message
          </Button>
        </div>
      ) : (
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='mx-auto mt-10 w-full'
        noValidate
      >
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <div className='space-y-1.5'>
            <Input
              placeholder='Name'
              aria-label='Your name'
              autoComplete='name'
              aria-invalid={!!errors.name}
              className='h-12 border-border bg-card'
              {...form.register('name', {
                required: 'Please enter your name',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
            />
            {errors.name && (
              <p className='text-sm text-destructive' role='alert'>
                {errors.name.message}
              </p>
            )}
          </div>

          <div className='space-y-1.5'>
            <Input
              type='email'
              placeholder='you@example.com'
              aria-label='Your email'
              autoComplete='email'
              aria-invalid={!!errors.email}
              className='h-12 border-border bg-card'
              {...form.register('email', {
                required: 'Please enter your email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address',
                },
              })}
            />
            {errors.email && (
              <p className='text-sm text-destructive' role='alert'>
                {errors.email.message}
              </p>
            )}
          </div>

        </div>

        <div className='mt-4 space-y-1.5'>
          <Textarea
            placeholder='Write your message...'
            aria-label='Message'
            autoComplete='off'
            aria-invalid={!!errors.message}
            className='min-h-52 resize-none border-border bg-card'
            {...form.register('message', {
              required: 'Please write a message',
              minLength: {
                value: 10,
                message: 'Message should be at least 10 characters',
              },
            })}
          />
          {errors.message && (
            <p className='text-sm text-destructive' role='alert'>
              {errors.message.message}
            </p>
          )}
        </div>

        <Button
          type='submit'
          size='lg'
          className='mt-6'
        >
          Send Message
          <Send data-icon='inline-end' />
        </Button>
      </form>
      )}

      <div className='mt-10 flex flex-col items-center gap-2 text-sm text-muted-foreground'>
        <p className='flex items-center gap-1.5'>
          <Mail className='size-4 text-primary' />
          <span>Prefer email?</span>
          <a
            href='mailto:matibagyohannnicholo@gmail.com'
            className='font-medium text-foreground underline-offset-4 hover:text-primary hover:underline'
          >
            matibagyohannnicholo@gmail.com
          </a>
        </p>

        <div className='mt-2 flex gap-3'>
          {socialLinks.map((social, i) => {
            const Icon = social.icon;

            return (
              <a
                key={i}
                href={social.link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={social.label}
                className='rounded-full border border-border p-2 text-muted-foreground transition duration-200 hover:border-primary hover:text-primary'
              >
                <Icon className='size-4' />
              </a>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};
