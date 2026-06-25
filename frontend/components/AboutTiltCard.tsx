'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { DOCTOR_PHOTO } from '@/lib/doctor';
import { DOCTOR_ALT } from '@/lib/seo';

export default function AboutTiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const inner = innerRef.current;
    if (!card || !inner) return;

    const handleMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      gsap.to(inner, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 1000,
      });
    };

    const handleLeave = () => {
      gsap.to(inner, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'power2.out',
      });
    };

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', handleLeave);

    return () => {
      card.removeEventListener('mousemove', handleMove);
      card.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div ref={cardRef} className="relative max-w-md mx-auto" style={{ perspective: '1000px' }}>
      <div className="absolute -inset-4 bg-gradient-to-br from-teal-primary/20 to-teal-light/10 rounded-3xl blur-2xl animate-blob" />
      <div
        ref={innerRef}
        className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-teal-primary/30 bg-white shadow-xl shadow-teal-primary/10 transition-shadow duration-300 hover:border-teal-primary hover:shadow-teal-primary/20"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image
          src={DOCTOR_PHOTO}
          alt={DOCTOR_ALT}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 448px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
