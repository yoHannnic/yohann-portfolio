/**
 * @copyright 2025 codewithsadee
 * @license Apache-2.0
 */

/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ServiceType,
  ToolsType,
} from '@/types';

/**
 * Assets
 */
import {
  Briefcase,
  FileText,
  Globe,
  Home,
  Layers,
  Mail,
  Palette,
  Rocket,
  Settings,
  ToolCaseIcon,
  User,
} from 'lucide-react';

import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6';

const navLinks: LinksType[] = [
  {
    label: 'Home',
    link: '#hero',
    icon: Home,
  },
  {
    label: 'Projects',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'About', link: '#about', icon: User },
  {
    label: 'Services',
    link: '#services',
    icon: Settings,
  },
  { label: 'Resume', link: '#resume', icon: FileText },
  {
    label: 'Technologies and Tools',
    link: '#techandtools',
    icon: ToolCaseIcon,
  },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  {
    icon: FaFacebook,
    label: 'Facebook',
    link: 'https://www.facebook.com/yohannnicholo.matibag',
    target: '_blank',
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    link: 'https://www.instagram.com/hann_ncm/',
    target: '_blank',
  },
  {
    icon: FaGithub,
    label: 'Github',
    link: 'https://github.com/yoHannnic',
    target: '_blank',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/yohannnicholomatibag',
    target: '_blank',
  },
];

const projectsData: ProjectType[] = [
  {
    title: 'Atmos',
    description:
      'A modern weather application built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui. It integrates real-time conditions, geolocation, weather search, and multi-location forecasts through external weather APIs.',
    tags: ['React', 'TypeScript', 'shadcn/ui'],
    projectLink: 'https://atmos-weather-app-pi.vercel.app',
    repoLink: 'https://github.com/yoHannnic/atmos-weather-app',
    screenshots: [
      {
        src: '/images/atmos/atmos-dashboard.webp',
        alt: 'Atmos weather dashboard with current conditions and forecast chart',
        caption: 'Forecast dashboard',
      },
      {
        src: '/images/atmos/atmos-rainfall-dark.webp',
        alt: 'Atmos dark theme showing the interactive rainfall probability chart',
        caption: 'Interactive rain chart',
      },
    ],
  },
  {
    title: 'TransitPH',
    description:
      'A project currently in development. More details, features, and a public preview will be shared as the work progresses.',
    tags: [],
    status: 'Work in progress',
  },
];

const education: ExperienceType[] = [
  {
    year: '2022 – 2026',
    title: 'Bachelor of Computer Science',
    institute: 'De La Salle Lipa',
    desc: 'Graduated 2026 with a GWA of 2.93. Coursework included Data Structures & Algorithms, Software Engineering, Operating Systems, Database Systems, Web & Mobile Development, and Human Computer Interaction.',
  },
  {
    year: 'November 2026',
    title: 'Responsive Web Design',
    institute: 'freeCodeCamp',
    desc: 'Certification in responsive web development, semantic HTML, modern CSS, and accessible interface implementation.',
  },
];

const experience: ExperienceType[] = [
  {
    year: 'February – April 2026',
    title: 'Web Developer Intern',
    institute: 'Knowles Training Institute - Singapore',
    desc: 'Developed training course webpages with WordPress and Elementor while collaborating remotely on project tasks and operational requirements.',
  },
  {
    year: '2025 - 2026',
    title: 'Statistics Officer',
    institute: 'DLSL Musikalista - De La Salle Lipa',
    desc: 'Handles data management and statistics for DLSL Musikalista operations.',
  },
  {
    year: '2024 - 2025',
    title: 'Associate Head of Operations',
    institute: 'DLSL Musikalista - De La Salle Lipa',
    desc: 'Assists the Executive Head of Operations in managing all organizational operations.',
  },
  {
    year: '2023 - 2024',
    title: 'Community Involvement Officer',
    institute: 'DLSL Musikalista - De La Salle Lipa',
    desc: 'Manages outreach initiatives of the organization',
  },
];

const tools: ToolsType[] = [
  {
    label: 'Figma',
    imgSrc: '/figma.svg',
  },
  {
    label: 'HTML5',
    imgSrc: '/html5.svg',
  },
  {
    label: 'CSS',
    imgSrc: '/css3.svg',
  },
  {
    label: 'Tailwind CSS',
    imgSrc: '/tailwindcss.svg',
  },
  {
    label: 'React',
    imgSrc: '/react.svg',
  },
  {
    label: 'TypeScript',
    imgSrc: '/typescript.svg',
  },
  {
    label: 'JavaScript',
    imgSrc: '/javascript.svg',
  },
  {
    label: 'Node.js',
    imgSrc: '/nodejs.svg',
  },
  {
    label: 'Express.js',
    imgSrc: '/expressjs.svg',
  },
  {
    label: 'MongoDB',
    imgSrc: '/mongodb.svg',
  },
  {
    label: 'MySQL',
    imgSrc: '/mysql.svg',
  },
  {
    label: 'Python',
    imgSrc: '/python.svg',
  },
  {
    label: 'C++',
    imgSrc: '/cpp.svg',
  },
  {
    label: 'C#',
    imgSrc: '/csharp.svg',
  },
  {
    label: 'Git',
    imgSrc: '/git.svg',
  },
];

const services: ServiceType[] = [
  {
    title: 'Frontend Development',
    desc: 'I develop responsive, accessible, and visually engaging web applications using modern frontend technologies. My focus is on creating intuitive user experiences with clean, maintainable, and scalable code.',
    icon: <Globe className='h-6 w-6 text-primary' />,
  },
  {
    title: 'UI/UX Design',
    desc: 'I design user-centered interfaces that balance aesthetics with functionality. From wireframes to high-fidelity prototypes, I aim to create experiences that are both intuitive and visually cohesive.',
    icon: <Palette className='h-6 w-6 text-primary' />,
  },
  {
    title: 'Full-Stack Development',
    desc: 'While my primary strength is frontend development, I continue to expand my backend knowledge by building full-stack applications and gaining experience with APIs, databases, and server-side technologies.',
    icon: <Layers className='h-6 w-6 text-primary' />,
  },
  {
    title: 'Data Analysis',
    desc: 'I have explored foundational data analysis using Python, applying techniques for data cleaning, visualization, and extracting meaningful insights from datasets as part of my broader computer science background.',
    icon: <Briefcase className='h-6 w-6 text-primary' />,
  },
  {
    title: 'AI-Assisted Development',
    desc: 'I integrate AI into my development workflow to accelerate research, debugging, and implementation. I use it as a collaborative tool while ensuring I understand, validate, and refine every solution I build.',
    icon: <Rocket className='h-6 w-6 text-primary' />,
  },
];

const contactEmail = 'matibagyohannnicholo@gmail.com';
const contactLocation = 'Rosario, Batangas, Philippines';
const resumeUrl = '/yohann-matibag-resume.pdf';
const siteUrl = 'https://yohann-portfolio-iota.vercel.app';

export {
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  services,
  navLinks,
  contactEmail,
  contactLocation,
  resumeUrl,
  siteUrl,
};
