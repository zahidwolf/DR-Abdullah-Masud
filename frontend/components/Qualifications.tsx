'use client';

import dynamic from 'next/dynamic';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionBackground from '@/components/ui/SectionBackground';
import SectionHeader from '@/components/ui/SectionHeader';
import ConfettiBurst from '@/components/ui/ConfettiBurst';
import { useGsapCountUp } from '@/hooks/useGsapScroll';
import { useIsMobile } from '@/hooks/useIsMobile';

const StatsParticles = dynamic(() => import('@/components/three/StatsParticles'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 20, suffix: '+', label: 'Years of Experience' },
  { value: 5000, suffix: '+', label: 'Patients Treated' },
  { value: 13, suffix: '', label: 'Surgical Specialties' },
  { value: 100, suffix: '%', label: 'Patient Satisfaction' },
  { value: 3, suffix: '', label: 'Countries Trained' },
];

const milestones = [
  { year: '2001', title: 'BDS Graduation', desc: 'Dhaka Dental College' },
  { year: '2010', title: 'FCPS Certification', desc: 'BCPS — Oral & Maxillofacial Surgery' },
  { year: '2012', title: 'International Training', desc: 'South Africa, USA & India' },
  { year: 'Present', title: 'Head of Department (HOD)', desc: 'Oral & Maxillofacial Surgery, Dhaka Dental College & Hospital' },
  { year: '2024', title: '5000+ Patients', desc: 'Milestone Achievement' },
];

function GsapCountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGsapCountUp(ref, target, suffix);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
      0{suffix}
    </div>
  );
}

export default function Qualifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      gsap.from('.stat-card', {
        scale: 0.8,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: grid,
          start: 'top 75%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      gsap.from('.stats-glow-line', {
        scaleX: 0,
        duration: 1.2,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: grid,
          start: 'top 70%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
    }, grid);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <SectionBackground
      imageUrl="https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1920&q=80"
      overlay="rgba(15,31,26,0.90)"
      parallax={!isMobile}
    >
      <section ref={sectionRef} aria-label="Qualifications and experience" className="section-padding relative overflow-hidden">
        {!isMobile && <StatsParticles />}
        <ConfettiBurst />

        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionHeader
            title="Qualifications & Experience"
            subtitle="A track record of excellence in oral and maxillofacial surgery"
            variant="dark"
          />

          <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="stat-card glass-card p-4 sm:p-6 text-center backdrop-blur-xl will-change-transform"
              >
                <GsapCountUp target={stat.value} suffix={stat.suffix} />
                <p className="text-teal-primary mt-2 text-xs sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>

          <div
            className="stats-glow-line h-px w-full mb-16 origin-left"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(13,158,138,0.6), rgba(13,158,138,0.4), transparent)',
              boxShadow: '0 0 20px rgba(13,158,138,0.3)',
            }}
          />

          <div>
            <h3 className="text-xl font-bold text-white mb-6 text-center">Career Milestones</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className="glass-card p-6 min-w-[240px] shrink-0 relative backdrop-blur-xl"
                >
                  <div className="text-teal-light font-bold text-lg mb-2">
                    <time dateTime={milestone.year === 'Present' ? new Date().getFullYear().toString() : milestone.year}>
                      {milestone.year}
                    </time>
                  </div>
                  <h4 className="font-semibold text-white mb-1">{milestone.title}</h4>
                  <p className="text-sm text-slate-400">{milestone.desc}</p>
                  {index < milestones.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-teal-primary/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}
