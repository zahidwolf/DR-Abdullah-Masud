import ContactPageContent from '@/components/ContactPageContent';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, clinicSchema } from '@/lib/seo';

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          clinicSchema,
          breadcrumbSchema([
            { name: 'Home', path: '' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <ContactPageContent />
    </>
  );
}
