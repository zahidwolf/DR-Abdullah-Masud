'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award, Building2, Globe, Languages } from 'lucide-react';
import AboutTiltCard from '@/components/AboutTiltCard';
import DesignationBlock from '@/components/ui/DesignationBlock';
import SectionHeader from '@/components/ui/SectionHeader';
import { DOCTOR_POSITION } from '@/lib/doctor';

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    icon: GraduationCap,
    flag: '🇧🇩',
    degree: 'BDS (2001)',
    institution: 'Dhaka Dental College',
  },
  {
    icon: Award,
    flag: '🇧🇩',
    degree: 'FCPS — Oral & Maxillofacial Surgery (2010)',
    institution: 'Bangladesh College of Physicians and Surgeons (BCPS)',
  },
];

const internationalTraining = [
  {
    flag: '🇿🇦',
    title: 'Orthognathic Surgery',
    trainer: 'Prof. J.P. Reyneke',
    location: 'South Africa',
    note: 'Author of "Essentials of Orthognathic Surgery"',
  },
  {
    flag: '🇿🇦',
    title: 'Dental Implantology',
    trainer: 'Dr. Wynand Van der Linden',
    location: 'South Africa',
    note: null,
  },
  {
    flag: '🇺🇸',
    title: 'Microtia Surgery / Total External Ear Replacement',
    trainer: 'Dr. David C. Labber',
    location: 'USA',
    note: 'American consultant',
  },
  {
    flag: '🇮🇳',
    title: 'Reconstructive Oral Cancer Surgery & Microvascular Surgery',
    trainer: null,
    location: 'India',
    note: null,
  },
  {
    flag: '🇮🇳',
    title: 'Craniofacial Surgery',
    trainer: null,
    location: 'India',
    note: null,
  },
];

function MedicalCross() {
  return (
    <svg
      className="absolute top-8 right-8 w-48 h-48 text-teal-primary opacity-[0.05] pointer-events-none"
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden
    >
      <rect x="40" y="10" width="20" height="80" rx="4" />
      <rect x="10" y="40" width="80" height="20" rx="4" />
    </svg>
  );
}

function DecorativeRings() {
  return (
    <div className="absolute bottom-8 left-8 pointer-events-none" aria-hidden>
      {[120, 90, 60].map((size) => (
        <div
          key={size}
          className="absolute rounded-full border border-teal-primary/10"
          style={{
            width: size,
            height: size,
            bottom: 0,
            left: 0,
            transform: `translate(-${size / 4}px, ${size / 4}px)`,
          }}
        />
      ))}
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-photo', {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 70%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      gsap.from('.about-content', {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 70%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      gsap.from('.education-item', {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.6,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.education-list',
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true,
        },
      });

      gsap.from('.training-item', {
        opacity: 0,
        x: 60,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.training-list',
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
    }, section);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="About the doctor" className="about-section bg-white section-padding relative">
        <MedicalCross />
        <DecorativeRings />

        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader
            title="About the Doctor"
            subtitle="Dedicated to providing exceptional oral and maxillofacial surgical care"
          />

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="about-photo relative lg:sticky lg:top-24">
              <AboutTiltCard />
            </div>

            <div className="about-content space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Dr. Abdullah Al Masud
                </h3>
                <DesignationBlock variant="light" className="mb-4" />
                <p className="text-teal-primary font-medium">
                  BDS, FCPS (Oral & Maxillofacial Surgery)
                </p>
              </div>

              <p className="text-gray-500 leading-relaxed text-lg">
                Dr. Abdullah Al Masud is one of Bangladesh&apos;s leading Oral and Maxillofacial
                Surgery specialists. He completed his BDS from Dhaka Dental College in 2001 and
                earned his FCPS in Oral & Maxillofacial Surgery from the Bangladesh College of
                Physicians and Surgeons (BCPS) in 2010. He has pursued advanced international
                training in Orthognathic Surgery under Professor J.P. Reyneke in South Africa,
                Implantology under Dr. Wynand Van der Linden, and Microtia Surgery under American
                consultant Dr. David C. Labber. He also trained in Microvascular and Craniofacial
                Surgery in India. {DOCTOR_POSITION.bioLead} He consults fluently in both English
                and Bengali. Dr. Masud currently practices at his dedicated Dental & Maxillofacial
                Surgery Center in Zigatola, Dhaka.
              </p>

              <div className="flex items-center gap-3 light-card p-4">
                <div className="p-2 rounded-lg bg-teal-muted">
                  <Languages className="w-5 h-5 text-teal-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Languages</p>
                  <p className="text-sm text-gray-500">English & Bengali</p>
                </div>
              </div>

              <div className="education-list space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Education</h4>
                {education.map((item) => (
                  <div
                    key={item.degree}
                    className="education-item flex items-start gap-4 light-card p-4"
                  >
                    <div className="p-2 rounded-lg bg-teal-muted">
                      <item.icon className="w-5 h-5 text-teal-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {item.flag} {item.degree}
                      </p>
                      <p className="text-sm text-gray-500">{item.institution}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="training-list space-y-4">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-teal-primary" />
                  <h4 className="text-lg font-semibold text-gray-900">International Training</h4>
                </div>
                {internationalTraining.map((item) => (
                  <div
                    key={item.title}
                    className="training-item flex items-start gap-4 light-card p-4"
                  >
                    <span className="text-2xl shrink-0 training-flag">{item.flag}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      {item.trainer && (
                        <p className="text-sm text-teal-primary font-medium">
                          Trained under {item.trainer}, {item.location}
                        </p>
                      )}
                      {!item.trainer && (
                        <p className="text-sm text-teal-primary font-medium">{item.location}</p>
                      )}
                      {item.note && <p className="text-xs text-gray-500 mt-1">{item.note}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-4 light-card p-4">
                <div className="p-2 rounded-lg bg-teal-muted">
                  <Building2 className="w-5 h-5 text-teal-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Current Position</p>
                  <p className="text-sm text-gray-900 font-medium mt-1">{DOCTOR_POSITION.title}</p>
                  <p className="text-sm text-gray-500">{DOCTOR_POSITION.department}</p>
                  <p className="text-sm text-gray-500">{DOCTOR_POSITION.institution}</p>
                  <p className="text-xs text-teal-primary mt-1">{DOCTOR_POSITION.bengali}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
