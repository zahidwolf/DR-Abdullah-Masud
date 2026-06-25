'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { BlogPost } from '@/lib/api';

gsap.registerPlugin(ScrollTrigger);

interface BlogCardProps {
  post: BlogPost;
}

function BlogCard({ post }: BlogCardProps) {
  const arrowRef = useRef<HTMLSpanElement>(null);

  const handleHover = (enter: boolean) => {
    if (!arrowRef.current) return;
    gsap.to(arrowRef.current, {
      x: enter ? 6 : 0,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  return (
    <article
      data-stagger-item
      className="blog-card light-card overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:border-teal-primary"
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
    >
      <div className="relative h-48 overflow-hidden">
        {post.thumbnail ? (
          <Image
            src={post.thumbnail}
            alt={`${post.title} - Dr. Abdullah Al Masud health blog`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.08]"
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gradient-accent opacity-20" />
        )}
      </div>
      <div className="p-6">
        <time
          dateTime={new Date(post.publishedAt).toISOString()}
          className="inline-block text-xs font-medium px-2 py-1 rounded-full bg-teal-muted text-teal-primary mb-2"
        >
          {new Date(post.publishedAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3 line-clamp-2">{post.title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4">{post.excerpt}</p>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-teal-primary font-medium text-sm"
        >
          Read More
          <span ref={arrowRef} className="inline-flex">
            <ArrowRight className="w-4 h-4" aria-hidden />
          </span>
        </Link>
      </div>
    </article>
  );
}

export function BlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      gsap.from('.blog-card', {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: grid,
          start: 'top 75%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
    }, grid);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section aria-label="Latest health blog articles" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="section-title">Latest Articles</h2>
            <p className="section-subtitle">Expert insights on dental and oral health</p>
          </div>
          <Link href="/blog" className="btn-outline gap-2 shrink-0 self-start sm:self-auto">
            View All Articles
            <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogCard;
