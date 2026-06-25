import JsonLd from '@/components/JsonLd';
import BlogPageContent from '@/components/BlogPageContent';
import { breadcrumbSchema } from '@/lib/seo';

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <BlogPageContent />
    </>
  );
}
