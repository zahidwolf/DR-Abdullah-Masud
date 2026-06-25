import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Qualifications from '@/components/Qualifications';
import ChamberInfo from '@/components/ChamberInfo';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import { BlogPreviewSection } from '@/components/BlogCard';
import WaveDividerDown from '@/components/ui/WaveDividerDown';
import JsonLd from '@/components/JsonLd';
import { getBlogPosts, BlogPost } from '@/lib/api';
import {
  createPageMetadata,
  physicianSchema,
  clinicSchema,
} from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Dr. Abdullah Al Masud | Best Oral & Maxillofacial Surgeon in Dhaka',
  description:
    'Dr. Abdullah Al Masud - Head of Department, Oral & Maxillofacial Surgery, Dhaka Dental College & Hospital. 20+ years experience. Specialist in jaw surgery, oral cancer, implants. Book now: +8801711236437',
  path: '',
});

async function getPosts(): Promise<BlogPost[]> {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const res = await fetch(`${API_URL}/blog`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd data={[physicianSchema, clinicSchema]} />
      <Hero />
      <WaveDividerDown fill="#ffffff" />
      <About />
      <WaveDividerDown fill="#f9fafb" />
      <Services />
      <WaveDividerDown fill="#0f1f1a" />
      <Qualifications />
      <WaveDividerDown fill="#0f1f1a" />
      <ChamberInfo />
      <WaveDividerDown fill="#f9fafb" />
      <Testimonials />
      {posts.length > 0 && (
        <>
          <WaveDividerDown fill="#ffffff" />
          <BlogPreviewSection posts={posts} />
        </>
      )}
      <WaveDividerDown fill="#ffffff" />
      <FAQ />
    </>
  );
}
