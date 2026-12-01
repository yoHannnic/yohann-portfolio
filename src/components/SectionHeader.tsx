/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { motion } from 'motion/react';

/**
 * Custom modules
 */
import { fadeUp } from '@/lib/animations';

/**
 * Assets
 */
import { Sparkles } from 'lucide-react';

export const SectionHeader = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <>
      <motion.p
        variants={fadeUp}
        className='mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary'
      >
        <Sparkles className='size-3.5' />
        {subtitle}
      </motion.p>

      <motion.h2
        variants={fadeUp}
        className='max-w-3xl text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl'
      >
        {title}
      </motion.h2>

      <motion.span
        variants={fadeUp}
        aria-hidden
        className='mt-5 block h-1 w-12 rounded-full bg-gradient-to-r from-primary to-primary/20'
      />
    </>
  );
};
