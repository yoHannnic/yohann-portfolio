/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });

  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const nextIsDark = !isDark;

    setIsDark(nextIsDark);
    document.body.classList.toggle('dark', nextIsDark);
    localStorage.setItem('portfolio-theme', nextIsDark ? 'dark' : 'light');

    document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute('content', nextIsDark ? '#0a0a0a' : '#ffffff');
  };

  return (
    <Button
      variant='outline'
      size='icon'
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className='size-9 rounded-full'
    >
      {isDark ? <Sun className='size-4' /> : <Moon className='size-4' />}
    </Button>
  );
};
