import type { Metadata } from 'next';
import About from '@/components/About';
import Qualifications from '@/components/Qualifications';
import JsonLd from '@/components/JsonLd';
import { createPageMetadata, breadcrumbSchema, physicianSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About Dr. Abdullah Al Masud | BDS FCPS Oral Maxillofacial Surgeon',
  description:
    'Learn about Dr. Abdullah Al Masud - BDS (2001), FCPS (2010), internationally trained in South Africa, India & USA. HOD at Dhaka Dental College & Hospital. Expert in orthognathic surgery & oral cancer.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          physicianSchema,
          breadcrumbSchema([
            { name: 'Home', path: '' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <div className="pt-20 bg-white">
        <section className="section-padding pb-0" aria-label="About page introduction">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="section-title">About Dr. Abdullah Al Masud</h1>
            <p className="section-subtitle mx-auto">
              Head of Department, Oral & Maxillofacial Surgery — Dhaka Dental College & Hospital
            </p>
          </div>
        </section>
        <About />
        <Qualifications />
      </div>
    </>
  );
}
