/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';

import { fadeUp, staggerContainer } from '@/lib/animations';
import { Button } from '@/components/ui/button';
import profilePic from '@/assets/images/yohann_grad_pic_640x640.webp';

export const Hero = () => {
  return (
    <motion.section
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0)}
      className='relative min-h-[calc(100vh-6rem)] pb-16 md:flex md:items-center'
      id='hero'
    >
      <div className='grid items-center gap-10 md:grid-cols-[1.35fr_.65fr] lg:gap-16'>
        <div>
          <motion.div
            variants={fadeUp}
            className='mb-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary'
          >
            <span className='size-2 animate-pulse rounded-full bg-primary' />
            Available for opportunities
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className='max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-[5.25rem]'
          >
            I build digital products that feel{' '}
            <span className='text-primary'>obvious.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className='mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg'
          >
            Yohann Nicholo Matibag — aspiring frontend developer and UI/UX
            designer creating fast, accessible experiences with React and
            TypeScript.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className='mt-8 flex flex-wrap gap-3'
          >
            <Button
              size='lg'
              nativeButton={false}
              render={<a href='#projects' />}
            >
              Explore my work
              <ArrowUpRight data-icon='inline-end' />
            </Button>
            <Button
              size='lg'
              variant='outline'
              nativeButton={false}
              render={<a href='#contact' />}
            >
              Start a conversation
              <ArrowDown data-icon='inline-end' />
            </Button>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className='relative mx-auto w-full max-w-sm md:mx-0'
        >
          <div className='absolute -inset-3 -z-10 rounded-[2rem] border border-primary/20' />
          <img
            src={profilePic}
            alt='Yohann Nicholo Matibag'
            className='aspect-[4/5] w-full rounded-[1.5rem] object-cover grayscale-[15%]'
            fetchPriority='high'
            decoding='async'
          />
          <div className='absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/70 px-4 py-3 text-white backdrop-blur-md'>
            <span className='text-xs font-medium'>
              Based in Rosario, Batangas
            </span>
            <MapPin className='size-4 text-primary' />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
