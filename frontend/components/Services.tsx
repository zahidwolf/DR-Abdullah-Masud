'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/ui/SectionHeader';
import {
  MoveHorizontal,
  ShieldAlert,
  Bone,
  CircleDot,
  Expand,
  Scan,
  ScanFace,
  Sparkles,
  Baby,
  Droplets,
  Ear,
  Grip,
  Brain,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: MoveHorizontal,
    title: 'Orthognathic Surgery',
    description: 'Correction of jaw deformities, improving bite function and facial harmony.',
  },
  {
    icon: ShieldAlert,
    title: 'Reconstructive Oral Cancer Surgery',
    description: 'Tumor resection and microvascular reconstruction.',
  },
  {
    icon: Bone,
    title: 'Facial Trauma / Fracture Management',
    description: 'Complex repair of facial fractures from accidents or injuries.',
  },
  {
    icon: CircleDot,
    title: 'Dental Implant',
    description: 'Advanced tooth replacement for optimal functional restoration.',
  },
  {
    icon: Expand,
    title: 'Distraction Osteogenesis',
    description: 'Bone lengthening technique for jaw and facial bones.',
  },
  {
    icon: Scan,
    title: 'Dental Cyst / Tumor Surgery',
    description: 'Removal of cysts and benign tumors of the jaw.',
  },
  {
    icon: ScanFace,
    title: 'Facial Deformity Correction',
    description: 'Surgical correction of congenital and acquired facial deformities.',
  },
  {
    icon: Brain,
    title: 'Craniofacial Deformity Surgery',
    description: 'Complex surgery for skull and facial bone abnormalities.',
  },
  {
    icon: Sparkles,
    title: 'Facial Cosmetic Surgery',
    description: 'Aesthetic enhancement of facial structures.',
  },
  {
    icon: Baby,
    title: 'Cleft Lip & Palate Surgery',
    description: 'Surgical repair for children and adults.',
  },
  {
    icon: Droplets,
    title: 'Salivary Gland Pathology Management',
    description: 'Treatment of salivary gland diseases and tumors.',
  },
  {
    icon: Ear,
    title: 'Microtia Surgery',
    description: 'Total external ear reconstruction.',
  },
  {
    icon: Grip,
    title: 'TMJ Surgery',
    description: 'Surgical solutions for temporomandibular joint disorders and chronic jaw pain.',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 60,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 75%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
    }, grid);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    const cards = grid.querySelectorAll('.service-card');
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const icon = card.querySelector('.service-icon');
      const onMove = (e: Event) => {
        const me = e as MouseEvent;
        const rect = card.getBoundingClientRect();
        const x = (me.clientX - rect.left) / rect.width - 0.5;
        const y = (me.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: x * 15,
          rotateX: -y * 15,
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
        });
      };
      const onLeave = () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.5 });
        if (icon) gsap.to(icon, { rotation: 0, duration: 0.5 });
      };
      const onEnter = () => {
        if (icon) gsap.to(icon, { rotation: 360, duration: 0.6, ease: 'power2.out' });
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      card.addEventListener('mouseenter', onEnter);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        card.removeEventListener('mouseenter', onEnter);
      });
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section id="services" ref={sectionRef} aria-label="Surgical services" className="section-padding relative overflow-hidden bg-gray-50">
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          title="Our Services"
          subtitle="Comprehensive oral and maxillofacial surgical care tailored to your needs"
          variant="light"
        />

        <div ref={gridRef} className="services-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card light-card p-6 group hover:border-teal-primary hover:shadow-md transition-all duration-300 will-change-transform"
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              <div className="service-icon p-3 rounded-full bg-teal-muted w-fit mb-4 group-hover:bg-teal-primary/20 transition-colors will-change-transform">
                <service.icon className="w-6 h-6 text-teal-primary" aria-hidden />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
