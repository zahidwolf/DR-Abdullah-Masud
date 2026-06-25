'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Calendar, Clock } from 'lucide-react';
import SectionBackground from '@/components/ui/SectionBackground';
import SectionHeader from '@/components/ui/SectionHeader';
import PulseRing from '@/components/ui/PulseRing';
import { VISITING_HOURS } from '@/lib/chamber';

gsap.registerPlugin(ScrollTrigger);

export default function ChamberInfo() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('.chamber-card', {
        scale: 0.85,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.4)',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.chamber-section',
          start: 'top 65%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
    }, section);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <SectionBackground
      id="chamber"
      imageUrl="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80"
      overlay="rgba(15,31,26,0.88)"
      kenBurns
      className="chamber-section section-padding"
    >
      <section ref={sectionRef} aria-label="Chamber location and visiting hours">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Visit & Appointment"
            subtitle="Dental & Maxillofacial Surgery Center, Zigatola, Dhaka"
            variant="dark"
          />

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="chamber-card glass-card p-8 space-y-6 backdrop-blur-xl relative">
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-green-400">Available Now</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-4">
                  Dental & Maxillofacial Surgery Center
                </h3>
                <address className="not-italic flex items-start gap-3 text-white">
                  <MapPin className="w-5 h-5 text-teal-primary shrink-0 mt-0.5" aria-hidden />
                  <span>23/1, Zigatola, 2nd floor of Sonali Bank, Dhaka-1209</span>
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-primary" aria-hidden />
                <a
                  href="tel:+8801711236437"
                  className="text-lg font-semibold text-white hover:text-teal-light transition-colors"
                >
                  +8801711236437
                </a>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-teal-primary" aria-hidden />
                  <h4 className="font-semibold text-white">Visiting Hours</h4>
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-white/[0.08]">
                      <td className="py-3 pr-4 text-muted-dark align-top">Days</td>
                      <td className="py-3 text-white font-medium">{VISITING_HOURS.days}</td>
                    </tr>
                    <tr className="border-b border-white/[0.08]">
                      <td className="py-3 pr-4 text-teal-primary align-top">Time</td>
                      <td className="py-3 text-teal-primary font-semibold">{VISITING_HOURS.time}</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-muted-dark align-top">Closed</td>
                      <td className="py-3 text-white font-medium">{VISITING_HOURS.closedDay}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="tel:+8801711236437"
                  className="relative inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-primary hover:bg-teal-dark text-white font-semibold transition-colors overflow-visible"
                >
                  <PulseRing />
                  <Phone className="w-4 h-4 relative z-10" aria-hidden />
                  <span className="relative z-10">Call Now</span>
                </a>
                <Link href="/appointment" className="btn-primary gap-2">
                  <Calendar className="w-4 h-4" aria-hidden />
                  Book Appointment
                </Link>
              </div>
            </div>

            <div className="glass-card overflow-hidden min-h-[400px] backdrop-blur-xl">
              <iframe
                title="Dental & Maxillofacial Surgery Center Location"
                src="https://www.google.com/maps?q=23/1+Zigatola+Dhaka+1209+Bangladesh&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}
