import type { Metadata } from 'next';
import ChamberInfo from '@/components/ChamberInfo';
import AppointmentPageContent from '@/components/AppointmentPageContent';
import JsonLd from '@/components/JsonLd';
import { createPageMetadata, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Book Appointment | Dr. Abdullah Al Masud | Zigatola Dhaka',
  description:
    'Book an appointment with Dr. Abdullah Al Masud at Dental & Maxillofacial Surgery Center, 23/1 Zigatola, Dhaka. Saturday to Thursday, 5PM-10PM. Call: +8801711236437',
  path: '/appointment',
});

export default function AppointmentPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '' },
          { name: 'Appointment', path: '/appointment' },
        ])}
      />
      <AppointmentPageContent />
      <ChamberInfo />
    </>
  );
}
