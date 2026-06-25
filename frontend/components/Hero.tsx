'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Calendar, ArrowRight } from 'lucide-react';
import DesignationBlock from '@/components/ui/DesignationBlock';
import TypewriterText from '@/components/ui/TypewriterText';
import { DOCTOR_PHOTO } from '@/lib/doctor';
import { DOCTOR_ALT } from '@/lib/seo';

const HeroCanvas = dynamic(() => import('@/components/three/HeroCanvas'), { ssr: false });

const stats = [
  { value: '20+', label: 'Years Experience' },
  { value: '5000+', label: 'Patients Treated' },
  { value: '13', label: 'Surgical Specialties' },
  { value: '20+', label: 'Years of Excellence' },
];

const HERO_NAME = 'Dr. Abdullah Al Masud';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    const ctx = gsap.context(() => {
      gsap.from(title, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        immediateRender: false,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="Dr. Abdullah Al Masud — Oral and Maxillofacial Surgery Specialist"
      className="relative min-h-screen flex items-center overflow-hidden isolate bg-dark-bg"
    >
      <HeroCanvas />

      <div className="absolute inset-0 grid-bg pointer-events-none z-[1]" />

      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none z-[1] animate-float-orb will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(13,158,138,0.15) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[1] animate-float-orb-reverse will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(13,158,138,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full pointer-events-none z-[1] animate-orb-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(13,158,138,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-r from-dark-bg via-dark-bg/70 to-transparent md:via-dark-bg/50" />
      <div className="absolute inset-0 pointer-events-none z-[1] bg-gradient-to-b from-dark-bg/30 via-transparent to-dark-bg" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2 w-full">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-accent rounded-full blur-2xl opacity-30 scale-110 animate-pulse-glow" />
              <div
                className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[28rem] lg:h-[28rem] rounded-full overflow-hidden border-4 border-teal-primary/60"
                style={{
                  boxShadow:
                    '0 0 40px rgba(13,158,138,0.5), 0 0 80px rgba(13,158,138,0.2)',
                }}
              >
                <Image
                  src={DOCTOR_PHOTO}
                  alt={DOCTOR_ALT}
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 448px"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 order-2 lg:order-1 w-full min-w-0">
            <h1
              ref={titleRef}
              className="hero-title text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-bold text-white leading-snug mb-4"
              aria-label={HERO_NAME}
            >
              Dr. Abdullah{' '}
              <span className="text-gradient">Al Masud</span>
            </h1>

            <DesignationBlock className="mb-6" variant="dark" />

            <TypewriterText
              text="Oral & Maxillofacial Surgery Specialist"
              className="text-lg sm:text-xl text-teal-light font-medium mb-4 min-h-[2rem]"
            />

            <p className="text-lg sm:text-xl text-slate-400 font-medium mb-4">
              BDS, FCPS (Oral & Maxillofacial Surgery)
            </p>

            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl">
              Specialist in Oral Cancer, Dental Surgery, and Maxillofacial Surgery.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/appointment" className="btn-primary gap-2">
                <Calendar className="w-5 h-5" aria-hidden />
                Book Appointment
              </Link>
              <Link href="/services" className="btn-outline-dark gap-2">
                View Services
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-4 pt-2 border-t border-white/[0.08]">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-teal-primary mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
