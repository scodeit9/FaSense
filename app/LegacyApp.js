'use client';

import { useEffect } from 'react';

const scripts = [
  '/legacy/pages/Project.js',
  '/legacy/pages/Design.js',
  '/legacy/pages/Materials.js',
  '/legacy/pages/Accessibility.js',
  '/legacy/pages/Communication.js',
  '/legacy/pages/Saliency.js',
  '/legacy/pages/Compare.js',
  '/legacy/pages/Evaluation.js',
  '/legacy/pages/Report.js',
  '/legacy/app.js'
];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;

    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load ${src}`));

    document.body.appendChild(script);
  });
}

export default function LegacyApp() {
  useEffect(() => {
    if (!window.__fasenseLoadPromise) {
      window.__fasenseLoadPromise = (async () => {
        for (const src of scripts) {
          await loadScript(src);
        }
      })();
    }

    window.__fasenseLoadPromise.catch(error => {
      console.error('FASENSE loading error:', error);
    });
  }, []);

  return <div id="app"></div>;
}
