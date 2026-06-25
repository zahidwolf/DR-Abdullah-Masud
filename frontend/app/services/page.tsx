import type { Metadata } from 'next';
import Services from '@/components/Services';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { createPageMetadata, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Services | Orthognathic Surgery, Oral Cancer, Implants - Dr. Abdullah Al Masud',
  description:
    'Comprehensive oral & maxillofacial surgery services: jaw correction, oral cancer surgery, dental implants, cleft lip & palate, TMJ surgery, facial trauma, craniofacial surgery in Dhaka Bangladesh.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <div className="pt-20 bg-white">
        <section className="section-padding pb-0" aria-label="Services page introduction">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="section-title">Our Services</h1>
            <p className="section-subtitle mx-auto mb-8">
              Comprehensive oral and maxillofacial surgical care tailored to your needs
            </p>
            <Link href="/appointment" className="btn-primary gap-2">
              <Calendar className="w-5 h-5" aria-hidden />
              Book an Appointment
            </Link>
          </div>
        </section>
        <Services />
      </div>
    </>
  );
}
