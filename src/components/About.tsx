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

export const About = () => {
  return (
    <motion.section
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0)}
      className='mt-30 scroll-mt-10'
      id='about'
    >
      <SectionHeader
        subtitle='About'
        title='Transforming complexity into effortless design'
      />

      <motion.p
        variants={fadeUp}
        className='mt-6 text-neutral-300'
      >
        I'm an aspiring <strong>Frontend Designer & Developer</strong> with a
        passion for creating modern, responsive, and user-centered digital
        experiences. I enjoy turning ideas into intuitive interfaces that
        combine thoughtful design with clean, maintainable code. For me, great
        web applications aren't just visually appealing—they should be
        accessible, performant, and designed with the user at the center of
        every decision.
      </motion.p>

      <motion.p
        variants={fadeUp}
        className='mt-5 text-neutral-300'
      >
        My journey into technology began with a curiosity about how software
        works, which eventually led me to pursue a degree in{' '}
        <strong>Computer Science</strong>. Throughout my academic journey, I've
        developed a strong foundation in frontend development while continuously
        expanding my knowledge through personal projects and hands-on learning.
        Every project has helped me become a more thoughtful developer,
        strengthening not only my technical skills but also my ability to solve
        problems, collaborate with others, and design experiences that feel
        natural and intuitive.
      </motion.p>

      <motion.p
        variants={fadeUp}
        className='mt-5 text-neutral-300'
      >
        While web development has become my primary focus, my interest in
        Computer Science extends far beyond building websites. I've explored
        areas such as <strong>data science</strong>,{' '}
        <strong>database systems</strong>, <strong>software engineering</strong>
        , and <strong>application development</strong>, gaining a broader
        understanding of how data, algorithms, and software architecture come
        together to solve real-world problems. Exploring these disciplines has
        shaped the way I approach development, encouraging me to think
        analytically while designing solutions that are both efficient and
        user-focused.
      </motion.p>

      <motion.p
        variants={fadeUp}
        className='mt-5 text-neutral-300'
      >
        I enjoy working with modern technologies such as{' '}
        <strong>
          React, TypeScript, JavaScript, Tailwind CSS, Node.js, and Git
        </strong>
        , while also using tools like <strong>Figma</strong> to prototype and
        refine user interfaces. I believe the best products are built through
        the combination of thoughtful design, clean architecture, and continuous
        iteration. Whether I'm building reusable components, optimizing user
        experiences, or experimenting with new technologies, I'm always looking
        for ways to improve both my craft and the products I create.
      </motion.p>

      <motion.p
        variants={fadeUp}
        className='mt-5 text-neutral-300'
      >
        Beyond writing code, I'm driven by curiosity and a desire to keep
        learning. Technology evolves constantly, and I enjoy exploring new
        frameworks, development practices, and emerging trends that challenge me
        to grow as a developer. As I begin my professional journey, I'm excited
        to contribute to meaningful projects, collaborate with talented teams,
        and         create digital experiences that not only look great but also make a
        lasting impact on the people who use them.
      </motion.p>
    </motion.section>
  );
};
