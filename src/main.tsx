/**
 * @copyright 2026 y.hann
 * @license Apache-2.0
 */

/**
 * Node modules
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/**
 * Styles
 */

import '@/index.css';

/**
 * Components
 */

import { App } from '@/App';
import { Header } from '@/components/Header';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <a
      href='#main-content'
      onClick={() => {
        document.getElementById('main-content')?.focus();
      }}
      className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground'
    >
      Skip to main content
    </a>
    <div className='min-h-screen'>
      <Header />
      <App />
    </div>
  </StrictMode>,
);
