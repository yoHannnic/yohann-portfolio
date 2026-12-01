/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

import { staggerContainer } from '@/lib/animations';
import { SectionHeader } from '@/components/SectionHeader';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { projectsData } from '@/constants';

export const Projects = () => {
  return (
    <motion.section
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0)}
      className='mt-20 scroll-mt-24 md:mt-28'
      id='projects'
    >
      <div className='flex items-end justify-between gap-6'>
        <SectionHeader subtitle='Selected work' title='Projects shaped from ideas to usable interfaces' />
        <Button
          variant='link'
          className='mb-5 hidden sm:inline-flex'
          nativeButton={false}
          render={
            <a href='https://github.com/yoHannnic' target='_blank' rel='noopener noreferrer' />
          }
        >
          GitHub
          <ArrowUpRight data-icon='inline-end' />
        </Button>
      </div>

      <motion.div
        className='mt-10'
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer(0.1)}
      >
        {projectsData.map((project) => (
          <ProjectCard
            key={project.title}
            projectLink={project.projectLink}
            tags={project.tags}
            title={project.title}
            description={project.description}
            image={project.image}
            screenshots={project.screenshots}
            status={project.status}
          />
        ))}
      </motion.div>
    </motion.section>
  );
};
