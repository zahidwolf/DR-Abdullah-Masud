'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export default function ConfettiBurst() {
  const [particles, setParticles] = useState<
    Array<{ id: number; tx: number; ty: number; color: string }>
  >([]);
  const fired = useRef(false);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (!inView || fired.current) return;
    fired.current = true;

    const colors = ['#0d9e8a', '#22d3ee', '#0d9e8a', '#67e8f9'];
    const burst = Array.from({ length: 15 }, (_, i) => {
      const angle = ((360 / 15) * i * Math.PI) / 180;
      return {
        id: i,
        tx: Math.cos(angle) * (80 + Math.random() * 40),
        ty: Math.sin(angle) * (80 + Math.random() * 40),
        color: colors[i % colors.length],
      };
    });
    setParticles(burst);

    const timer = setTimeout(() => setParticles([]), 1200);
    return () => clearTimeout(timer);
  }, [inView]);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="confetti-particle absolute w-2 h-2 rounded-full left-1/2 top-1/2"
          style={{
            backgroundColor: p.color,
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
