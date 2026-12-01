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
 * Types
 */
import type { ToolsType } from '@/types';

export const ToolsCard = ({ tool }: { tool: ToolsType }) => {
  return (
    <motion.div
      variants={fadeUp}
      className='flex flex-col items-center justify-center gap-2 rounded-lg border border-border bg-card/40 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5'
    >
      <img
        src={tool.imgSrc}
        alt={`${tool.label} logo`}
        className='h-8 w-8 object-contain transition-transform duration-300 hover:scale-110'
      />

      <p className='text-sm font-medium'>{tool.label}</p>
    </motion.div>
  );
};
