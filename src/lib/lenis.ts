import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export const getLenis = () => lenis;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};
