import { useEffect, useRef } from 'react';

const lettersAndSymbols = [
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  ...'0123456789',
  '!',
  '@',
  '#',
  '$',
  '&',
  '*',
  '(',
  ')',
  '-',
  '_',
  '+',
  '=',
  '/',
];

type Letter = {
  char: string;
  color: string;
  targetColor: string;
  colorProgress: number;
};

const glitchColors = ['#5e4491', '#A476FF', '#241a38'];

const randomChar = () =>
  lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)];

const randomColor = () =>
  glitchColors[Math.floor(Math.random() * glitchColors.length)];

const parseColor = (value: string) => {
  if (value.startsWith('rgb')) {
    const nums = value.match(/\d+/g)?.map(Number);
    if (!nums || nums.length < 3) return null;
    return { r: nums[0], g: nums[1], b: nums[2] };
  }

  const normalized = value.replace(
    /^#?([a-f\d])([a-f\d])([a-f\d])$/i,
    (_, r: string, g: string, b: string) => r + r + g + g + b + b,
  );
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
  if (!match) return null;
  return {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16),
  };
};

export const LetterGlitch = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const fontSize = 16;
    const charWidth = 10;
    const charHeight = 20;
    let letters: Letter[] = [];
    let columns = 0;
    let frame = 0;
    let lastGlitch = 0;
    let active = false;
    let visible = false;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      context.clearRect(0, 0, width, height);
      context.font = `${fontSize}px monospace`;
      context.textBaseline = 'top';

      letters.forEach((letter, index) => {
        context.fillStyle = letter.color;
        context.fillText(
          letter.char,
          (index % columns) * charWidth,
          Math.floor(index / columns) * charHeight,
        );
      });
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(rect.width / charWidth);
      const rows = Math.ceil(rect.height / charHeight);
      letters = Array.from({ length: columns * rows }, () => ({
        char: randomChar(),
        color: randomColor(),
        targetColor: randomColor(),
        colorProgress: 1,
      }));
      draw();
    };

    const tick = (now: number) => {
      if (!active) return;

      if (now - lastGlitch >= 33) {
        const updateCount = Math.max(1, Math.floor(letters.length * 0.05));
        for (let i = 0; i < updateCount; i += 1) {
          const letter = letters[Math.floor(Math.random() * letters.length)];
          if (!letter) continue;
          letter.char = randomChar();
          letter.targetColor = randomColor();
          letter.colorProgress = 0;
        }
        lastGlitch = now;
      }

      let needsRedraw = false;
      letters.forEach((letter) => {
        if (letter.colorProgress >= 1) return;
        letter.colorProgress = Math.min(1, letter.colorProgress + 0.05);
        const start = parseColor(letter.color);
        const end = parseColor(letter.targetColor);
        if (!start || !end) return;
        const f = letter.colorProgress;
        letter.color = `rgb(${Math.round(start.r + (end.r - start.r) * f)}, ${Math.round(start.g + (end.g - start.g) * f)}, ${Math.round(start.b + (end.b - start.b) * f)})`;
        needsRedraw = true;
      });

      if (needsRedraw || now - lastGlitch < 20) draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduced || active || document.hidden) return;
      active = true;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      active = false;
      cancelAnimationFrame(frame);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else if (visible) {
        start();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.05 },
    );

    const resizeObserver = new ResizeObserver(() => resize());

    resize();
    intersectionObserver.observe(parent);
    resizeObserver.observe(parent);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div className='relative h-full w-full overflow-hidden bg-[#101010]'>
      <canvas
        ref={canvasRef}
        aria-hidden
        className='block h-full w-full'
      />
      <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(16,16,16,0)_60%,rgba(16,16,16,1)_100%)]' />
    </div>
  );
};
