import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Health Blog | Oral & Maxillofacial Surgery Insights',
  description:
    'Expert articles on dental health, oral cancer awareness, and maxillofacial surgery by Dr. Abdullah Al Masud, HOD at Dhaka Dental College & Hospital.',
  path: '/blog',
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
