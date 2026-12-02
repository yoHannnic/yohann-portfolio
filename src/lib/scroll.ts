import { getLenis } from '@/lib/lenis';

const DESKTOP_QUERY = '(min-width: 768px)';
const MOBILE_TOP = 16;
const DESKTOP_GAP = 24;
const FALLBACK_TOP = 96;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isDesktopNav = () => window.matchMedia(DESKTOP_QUERY).matches;

/**
 * Distance from the top of the viewport to where a section should stop.
 * The desktop nav floats over the page, so sections need to clear it; on
 * mobile the nav sits at the bottom and only a small breathing gap is needed.
 */
export const getSectionTop = () => {
  if (!isDesktopNav()) return MOBILE_TOP;

  const nav = document.getElementById('main-nav');
  if (!nav) return FALLBACK_TOP;

  return nav.getBoundingClientRect().bottom + DESKTOP_GAP;
};

/** Absolute scroll position that puts a section exactly below the nav. */
const getDestination = (target: HTMLElement) => {
  if (target.id === 'home') return 0;

  // Aim at the section content rather than its outer padding, so the heading
  // sits just below the nav and more of the section fits on screen.
  const anchor = target.querySelector<HTMLElement>(':scope > div') ?? target;

  return Math.max(
    0,
    window.scrollY + anchor.getBoundingClientRect().top - getSectionTop(),
  );
};

export const scrollToSection = (target: HTMLElement, href?: string) => {
  const lenis = getLenis();
  const reduceMotion = prefersReducedMotion();
  const destination = getDestination(target);

  if (lenis) {
    // Use a numeric target so Lenis does not apply the document's
    // scroll-padding-top on top of the offset we already calculated.
    lenis.scrollTo(destination, {
      immediate: reduceMotion,
      duration: reduceMotion ? 0 : 1.15,
      force: true,
    });
  } else {
    window.scrollTo({
      top: destination,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  if (href) window.history.replaceState(null, '', href);
};
