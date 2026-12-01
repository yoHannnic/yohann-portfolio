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
import { ExpCard } from '@/components/ExpCard';
import { ToolsCard } from '@/components/ToolsCard';
import { Button } from '@/components/ui/button';

/**
 * Constants
 */
import { education, experience, tools } from '@/constants';
import { Download } from 'lucide-react';

export const Resume = () => {
  return (
    <motion.section
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0)}
      className='mt-30 scroll-mt-10'
      id='resume'
    >
      <SectionHeader
        subtitle='Resume'
        title='Education and Practical Experience'
      />

      <motion.div variants={fadeUp} className='mt-6'>
        <Button
          nativeButton={false}
          render={
            <a
              href='/yohann-matibag-resume.pdf'
              download='Yohann-Matibag-Resume.pdf'
            />
          }
        >
          <Download data-icon='inline-start' />
          View resume PDF
        </Button>
      </motion.div>

      <motion.p
        variants={fadeUp}
        className='mt-4 text-neutral-300'
      >
        My journey as a developer has been shaped by a combination of academic
        learning and hands-on experience. Through my Computer Science education,
        leadership roles, industry internship, and personal projects, I've
        developed a strong foundation in software development while continuously
        refining my technical skills, problem-solving abilities, and
        collaborative mindset. Each experience has reinforced my commitment to
        building thoughtful, user-centered solutions and growing into a
        well-rounded software engineer.
      </motion.p>

      <div className='grid gap-x-10 my-16 md:grid-cols-2'>
        <motion.div
          variants={fadeUp}
          className='mb-16 md:mb-0'
        >
          <h2 className='text-3xl font-semibold mb-8'>Education</h2>

          <div className='space-y-8 border-l border-border pl-6 '>
            {education.map((item, i) => (
              <ExpCard
                key={i}
                item={item}
                kind='education'
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className='mb-16 md:mb-0'
        >
          <h2 className='text-3xl font-semibold mb-8'>Work Experience</h2>

          <div className='space-y-8 border-l border-border pl-6 '>
            {experience.map((item, i) => (
              <ExpCard
                key={i}
                item={item}
                kind='experience'
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div className='my-16 scroll-mt-10' id='techandtools'>
        <SectionHeader
          subtitle='Tech Stack'
          title='Technologies & Tools'
        />

        <motion.div
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer(0.5)}
          className='mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5'
        >
          {tools.map((tool, i) => (
            <ToolsCard
              key={i}
              tool={tool}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
