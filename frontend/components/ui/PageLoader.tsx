'use client';

import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [visible, setVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem('page-loader-shown');
    if (shown) return;

    setVisible(true);
    const fadeTimer = setTimeout(() => setFadeOut(true), 1600);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('page-loader-shown', '1');
    }, 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-dark-bg transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center">
        <svg className="absolute w-32 h-32 -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="rgba(13,158,138,0.15)"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#0d9e8a"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="339"
            className="animate-loader-ring"
          />
        </svg>
        <span className="text-4xl font-bold text-teal-primary tracking-widest">AAM</span>
      </div>
    </div>
  );
}
