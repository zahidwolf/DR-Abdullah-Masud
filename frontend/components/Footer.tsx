'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Stethoscope, Phone, MapPin, Mail, Facebook, Linkedin, Clock, Youtube } from 'lucide-react';
import SectionBackground from '@/components/ui/SectionBackground';
import { VISITING_HOURS } from '@/lib/chamber';
import { SOCIAL_LINKS } from '@/lib/doctor';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/appointment', label: 'Appointment' },
  { href: '/contact', label: 'Contact' },
];

const serviceLinks = [
  'Orthognathic Surgery',
  'Oral Cancer Surgery',
  'Dental Implant',
  'Microtia Surgery',
  'Cleft Lip & Palate',
  'TMJ Surgery',
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 17) % 100}%`,
  delay: `${(i * 0.7) % 5}s`,
  duration: `${4 + (i % 4)}s`,
}));

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-item', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: footer,
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
    }, footer);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <SectionBackground
      imageUrl="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=1920&q=80"
      overlay="rgba(15,31,26,0.97)"
    >
      <footer ref={footerRef} className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {particles.map((p) => (
            <span
              key={p.id}
              className="footer-particle absolute w-1 h-1 rounded-full bg-teal-light/40"
              style={{
                left: p.left,
                bottom: `${(p.id * 13) % 80}%`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: 'linear-gradient(90deg, transparent, #0d9e8a, #14b8a0, transparent)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="footer-item lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-xl bg-gradient-accent">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white footer-name-glow">
                  Dr. Abdullah Al Masud
                </span>
              </Link>
              <p className="text-muted-dark text-sm leading-relaxed mb-4">
                Oral, Dental, Oral Cancer & Maxillofacial Surgery Specialist. Head of Department
                (HOD), Oral & Maxillofacial Surgery at Dhaka Dental College & Hospital.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-dark hover:text-teal-primary transition-colors social-flip"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" aria-hidden />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-dark hover:text-teal-primary transition-colors social-flip"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" aria-hidden />
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-dark hover:text-teal-primary transition-colors social-flip"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" aria-hidden />
                </a>
              </div>
            </div>

            <div className="footer-item">
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-dark text-sm hover:text-teal-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-item">
              <h4 className="font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="text-muted-dark text-sm hover:text-teal-primary transition-colors"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-item">
              <h4 className="font-semibold text-white mb-4">Contact Info</h4>
              <address className="not-italic">
                <ul className="space-y-3">
                  <li>
                    <a
                      href="tel:+8801711236437"
                      className="flex items-center gap-2 text-teal-light font-semibold hover:text-teal-light transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden />
                      +8801711236437
                    </a>
                  </li>
                  <li className="flex items-start gap-2 text-muted-dark text-sm">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden />
                    Dental & Maxillofacial Surgery Center, 23/1 Zigatola, 2nd floor Sonali Bank,
                    Dhaka-1209
                  </li>
                  <li className="flex items-start gap-2 text-muted-dark text-sm">
                    <Clock className="w-4 h-4 shrink-0 mt-0.5 text-teal-primary" aria-hidden />
                    <span>
                      {VISITING_HOURS.summary}
                      <br />
                      <span className="text-teal-primary">{VISITING_HOURS.closedSummary}</span>
                    </span>
                  </li>
                  <li className="flex items-center gap-2 text-muted-dark text-sm">
                    <Mail className="w-4 h-4" aria-hidden />
                    English & Bengali
                  </li>
                </ul>
              </address>
            </div>
          </div>

          <div className="footer-item border-t border-white/[0.08] mt-12 pt-8 text-center">
            <p className="text-muted text-sm">
              © 2025 Dr. Abdullah Al Masud. Developed By TrevioIT
            </p>
          </div>
        </div>
      </footer>
    </SectionBackground>
  );
}
