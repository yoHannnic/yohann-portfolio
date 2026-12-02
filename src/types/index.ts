/**
 * @copyright 2025 codewithsadee
 * @license Apache-2.0
 */

import type { JSX } from 'react';

export type ProjectType = {
  title: string;
  description: string;
  tags: string[];
  projectLink?: string;
  repoLink?: string;
  status?: string;
  image?: string;
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
};

export type ExperienceType = {
  year: string;
  title: string;
  institute: string;
  desc: string;
};

export type ServiceType = {
  title: string;
  desc: string;
  icon: JSX.Element;
};

export type ToolsType = {
  imgSrc: string;
  label: string;
};

export type LinksType = {
  label: string;
  link: string;
  icon: React.ElementType;
  target?: '_blank' | '_self';
};
