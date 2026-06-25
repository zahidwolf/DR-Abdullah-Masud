import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { notFound } from 'next/navigation';
import { BlogPost } from '@/lib/api';
import { DOCTOR_POSITION } from '@/lib/doctor';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, pageUrl, DOCTOR_OG_IMAGE } from '@/lib/seo';

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const res = await fetch(`${API_URL}/blog/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: { absolute: 'Post Not Found' } };

  const url = pageUrl(`/blog/${params.slug}`);

  return {
    title: { absolute: `${post.title} | Dr. Abdullah Al Masud` },
    description: post.excerpt,
    alternates: {
      canonical: url,
      languages: { 'en-US': url, 'bn-BD': url },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: post.thumbnail ? [{ url: post.thumbnail, alt: post.title }] : [{ url: DOCTOR_OG_IMAGE }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.thumbnail ? [post.thumbnail] : [DOCTOR_OG_IMAGE],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const publishedDate = new Date(post.publishedAt);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.thumbnail || DOCTOR_OG_IMAGE,
    datePublished: publishedDate.toISOString(),
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Dr. Abdullah Al Masud',
      logo: {
        '@type': 'ImageObject',
        url: DOCTOR_OG_IMAGE,
      },
    },
    mainEntityOfPage: pageUrl(`/blog/${params.slug}`),
  };

  return (
    <div className="pt-20 bg-white">
      <JsonLd
        data={[
          articleSchema,
          breadcrumbSchema([
            { name: 'Home', path: '' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${params.slug}` },
          ]),
        ]}
      />
      <article className="section-padding" itemScope itemType="https://schema.org/Article">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-teal-primary hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            Back to Blog
          </Link>

          {post.thumbnail && (
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-8">
              <Image
                src={post.thumbnail}
                alt={`${post.title} - Dr. Abdullah Al Masud health blog`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
            <time
              dateTime={publishedDate.toISOString()}
              className="flex items-center gap-1"
              itemProp="datePublished"
            >
              <Calendar className="w-4 h-4" aria-hidden />
              {publishedDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <div className="flex items-start gap-1" itemProp="author" itemScope itemType="https://schema.org/Person">
              <User className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
              <div>
                <span className="block text-gray-900 font-medium" itemProp="name">
                  {post.author}
                </span>
                <span className="block text-xs text-gray-500">{DOCTOR_POSITION.authorBio}</span>
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8" itemProp="headline">
            {post.title}
          </h1>

          <div
            className="prose prose-lg max-w-none
              prose-headings:text-gray-900 prose-p:text-gray-500 prose-li:text-gray-500
              prose-a:text-teal-primary prose-strong:text-gray-900"
            itemProp="articleBody"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
    </div>
  );
}
