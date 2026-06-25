'use client';

import { useIsMobile } from '@/hooks/useIsMobile';

interface SectionBackgroundProps {
  imageUrl: string;
  overlay?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  parallax?: boolean;
  kenBurns?: boolean;
}

export default function SectionBackground({
  imageUrl,
  overlay = 'rgba(10,15,30,0.85)',
  children,
  className = '',
  id,
  parallax = false,
  kenBurns = false,
}: SectionBackgroundProps) {
  const isMobile = useIsMobile();

  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform ${
          kenBurns && !isMobile ? 'animate-ken-burns' : ''
        }`}
        style={{
          backgroundImage: `url(${imageUrl})`,
          ...(parallax && !isMobile ? { backgroundAttachment: 'fixed' } : {}),
        }}
        aria-hidden
      />
      <div className="absolute inset-0" style={{ backgroundColor: overlay }} aria-hidden />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
