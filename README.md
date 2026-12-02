# Yohann Nicholo Matibag — Portfolio

A dark, minimal portfolio for a frontend developer and UI/UX designer, built
with React, TypeScript, Vite, and Tailwind CSS. The visual language is adapted
from the [DarkMinimal](https://github.com/themewagon/dark-minimal) template by
Andres Hernandez.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Lenis smooth scrolling
- Lucide icons
- Montserrat variable font (self-hosted)

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type-check and build for production
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Contact form

The form works out of the box by opening the visitor's email app with the
message pre-filled. To send messages directly from the site:

1. Create a form at [Formspree](https://formspree.io).
2. Copy `.env.example` to `.env`.
3. Set `VITE_FORMSPREE_ENDPOINT` to your form endpoint.
4. Rebuild the site.

## Project structure

```text
src/
  components/     UI sections (Home, Projects, About, Contact, Footer)
  constants/      Portfolio content, projects, tools, and links
  assets/         Local images
  index.css       Theme tokens, base styles, and shared animations
public/
  images/         Project screenshots
  *.svg           Technology logos
```

Most content lives in `src/constants/index.tsx` — update projects, experience,
tools, and social links there.

## Deploy

The project builds to static files in `dist/` and can be deployed to Vercel,
Netlify, or any static host. Update the canonical URL, Open Graph URL, robots
file, and sitemap if you use a custom domain.

## Credits

- Design and original template: [Andres Hernandez](https://github.com/Gothsec),
  distributed by [ThemeWagon](https://themewagon.com). The original template is
  MIT licensed; the portfolio code in this repository is Apache-2.0. The
  template attribution is retained in the footer.
- Letter glitch effect inspired by [ReactBits](https://www.reactbits.dev).
