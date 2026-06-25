import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Dr. Abdullah Al Masud | Dental & Maxillofacial Surgery Center Dhaka',
  description:
    'Contact Dr. Abdullah Al Masud. Dental & Maxillofacial Surgery Center, 23/1 Zigatola (2nd floor Sonali Bank), Dhaka-1209. Phone: +8801711236437. Saturday-Thursday 5PM-10PM.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
