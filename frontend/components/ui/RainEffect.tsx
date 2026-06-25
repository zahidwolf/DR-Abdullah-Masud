'use client';

import { useIsMobile } from '@/hooks/useIsMobile';

export default function RainEffect() {
  const isMobile = useIsMobile();
  if (isMobile) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40" aria-hidden>
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="rain-drop absolute w-px bg-white/10"
          style={{
            left: `${(i * 3.3) % 100}%`,
            height: `${8 + (i % 8)}px`,
            animationDelay: `${(i * 0.15) % 3}s`,
            animationDuration: `${0.8 + (i % 5) * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}
