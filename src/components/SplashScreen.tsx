import { useEffect } from 'react';
import { motion } from 'motion/react';

export const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const timeout = window.setTimeout(onComplete, reducedMotion ? 100 : 820);

    return () => window.clearTimeout(timeout);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.24 } }}
      className='pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center bg-background'
      role='status'
      aria-label='Loading portfolio'
      aria-live='polite'
    >
      <div className='w-48'>
        <div className='flex items-center justify-between font-syne text-sm font-bold tracking-tight'>
          <span>
            Y<span className='text-primary'>/</span>NM
          </span>
          <span className='font-sans text-xs font-medium text-muted-foreground'>
            Portfolio
          </span>
        </div>
        <div className='mt-4 h-px overflow-hidden bg-border'>
          <motion.div
            className='h-full origin-left bg-primary'
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.78, ease: 'linear' }}
          />
        </div>
      </div>
    </motion.div>
  );
};
