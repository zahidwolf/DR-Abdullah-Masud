'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  variant?: 'light' | 'dark';
}

export default function SectionHeader({
  title,
  subtitle,
  className = '',
  variant = 'light',
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDark = variant === 'dark';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll('[data-header-word]');
    const line = el.querySelector('[data-header-line]');

    const ctx = gsap.context(() => {
      gsap.from(words, {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'top 75%',
              toggleActions: 'play none none none',
              once: true,
            },
          }
        );
      }
    }, el);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [title]);

  const titleWords = title.split(' ');

  return (
    <div ref={ref} className={`text-center mb-16 ${className}`}>
      <h2
        className={`${
          isDark ? 'section-title-dark' : 'section-title'
        } flex flex-wrap justify-center gap-x-3 gap-y-1`}
      >
        {titleWords.map((word, i) => (
          <span key={`${word}-${i}`} data-header-word className="inline-block">
            {word}
          </span>
        ))}
      </h2>
      <div
        data-header-line
        className="h-0.5 w-24 mx-auto mt-4 bg-gradient-to-r from-teal-primary to-teal-light origin-left"
      />
      {subtitle && (
        <p
          className={`${isDark ? 'section-subtitle-dark' : 'section-subtitle'} mx-auto mt-4`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
