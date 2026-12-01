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
import { fadeUp, staggerContainer } from '@/lib/animations';

/**
 * Components
 */
import { SectionHeader } from '@/components/SectionHeader';
import { Card, CardContent } from '@/components/ui/card';

/**
 * Assets
 */
import {
  Accessibility,
  BookOpen,
  BrainCircuit,
  Code2,
  Lightbulb,
  Palette,
} from 'lucide-react';

const principles = [
  {
    title: 'User-Centered Design',
    description:
      'Every design decision begins with the user. I prioritize usability, accessibility, and intuitive interactions to create digital experiences that are both functional and enjoyable.',
    icon: Accessibility,
  },
  {
    title: 'Clean & Maintainable Code',
    description:
      'I believe well-structured code is the foundation of quality software. I focus on readability, reusability, and maintainability to create solutions that can evolve over time.',
    icon: Code2,
  },
  {
    title: 'Continuous Learning',
    description:
      'Technology evolves rapidly, and so do I. I continuously explore new frameworks, tools, and best practices to strengthen my skills and adapt to an ever-changing industry.',
    icon: BookOpen,
  },
  {
    title: 'Thoughtful UI Design',
    description:
      'I strive to create interfaces that balance aesthetics with functionality. Simplicity, consistency, and attention to detail are at the core of every design decision.',
    icon: Palette,
  },
  {
    title: 'Problem-Driven Development',
    description:
      'Before writing code, I focus on understanding the problem. My goal is to build practical, scalable solutions that address real user needs while remaining efficient and maintainable.',
    icon: Lightbulb,
  },
  {
    title: 'AI-Assisted Engineering',
    description:
      'I leverage AI to accelerate research, debugging, and development while ensuring every solution is carefully understood, validated, and refined through my own reasoning.',
    icon: BrainCircuit,
  },
];

export const Principles = () => {
  return (
    <motion.section
      id='principles'
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      className='mt-30 scroll-mt-10'
    >
      <SectionHeader
        subtitle='Principles'
        title='The values that shape how I build software'
      />

      <motion.p
        variants={fadeUp}
        className='mt-6 max-w-3xl text-neutral-300'
      >
        Great software is built on more than technical skills alone. These
        principles guide how I approach development, design, collaboration, and
        continuous learning, shaping the way I create thoughtful, reliable, and
        user-focused digital experiences.
      </motion.p>

      <motion.div
        variants={staggerContainer(0.1)}
        className='mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3'
      >
        {principles.map((principle) => (
          <motion.div
            key={principle.title}
            variants={fadeUp}
            whileHover={{
              y: -6,
              transition: { duration: 0.2 },
            }}
          >
            <Card className='group h-full border-border bg-card/60 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl'>
              <CardContent className='flex h-full flex-col p-6'>
                <div className='mb-6 inline-flex w-fit rounded-xl border border-primary/20 bg-primary/10 p-3 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground'>
                  <principle.icon className='h-6 w-6' />
                </div>

                <h3 className='mb-3 text-xl font-semibold tracking-tight'>
                  {principle.title}
                </h3>

                <p className='leading-7 text-muted-foreground'>
                  {principle.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};
