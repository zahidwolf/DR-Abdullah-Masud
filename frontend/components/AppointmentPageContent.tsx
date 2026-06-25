'use client';

import { Stethoscope, Cross, Activity } from 'lucide-react';
import SectionBackground from '@/components/ui/SectionBackground';
import AppointmentForm from '@/components/AppointmentForm';
import { useSectionReveal } from '@/hooks/useGsapScroll';
import { DOCTOR_POSITION } from '@/lib/doctor';

const floatingIcons = [
  { Icon: Stethoscope, top: '10%', left: '8%', size: 48, duration: 22 },
  { Icon: Cross, top: '60%', left: '85%', size: 40, duration: 18 },
  { Icon: Activity, top: '75%', left: '12%', size: 36, duration: 25 },
  { Icon: Stethoscope, top: '30%', left: '90%', size: 32, duration: 20 },
];

export default function AppointmentPageContent() {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <>
      <SectionBackground
        imageUrl="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80"
        overlay="rgba(15,31,26,0.90)"
        className="pt-20 relative"
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {floatingIcons.map(({ Icon, top, left, size, duration }, i) => (
            <Icon
              key={i}
              className="absolute text-teal-primary/5 animate-spin-slow"
              style={{ top, left, width: size, height: size, animationDuration: `${duration}s` }}
            />
          ))}
        </div>

        <section className="section-padding pb-12 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="section-title-dark">Book an Appointment</h1>
            <p className="section-subtitle-dark mx-auto">
              Schedule your visit with Dr. Abdullah Al Masud, {DOCTOR_POSITION.title},{' '}
              {DOCTOR_POSITION.department}, at Dental & Maxillofacial Surgery Center, Zigatola,
              Dhaka.
            </p>
          </div>
        </section>
      </SectionBackground>

      <section ref={sectionRef} className="section-padding bg-gray-50 -mt-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}
