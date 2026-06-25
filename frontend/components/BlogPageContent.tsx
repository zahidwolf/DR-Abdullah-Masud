'use client';

import { useEffect, useState, useRef } from 'react';
import BlogCard from '@/components/BlogCard';
import { BlogCardSkeleton } from '@/components/ui/Skeleton';
import { getBlogPosts, BlogPost } from '@/lib/api';
import { useSectionReveal, useStaggerReveal } from '@/hooks/useGsapScroll';

export default function BlogPageContent() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const sectionRef = useSectionReveal<HTMLElement>();
  const gridRef = useRef<HTMLDivElement>(null);
  useStaggerReveal(gridRef);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getBlogPosts();
        setPosts(response.data.data);
      } catch {
        setError('Unable to load blog posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="pt-20 bg-white">
      <section ref={sectionRef} className="section-padding" aria-label="Health blog articles">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="section-title">Health Blog</h1>
            <p className="section-subtitle mx-auto">
              Expert insights on dental health, oral cancer awareness, and maxillofacial surgery
            </p>
          </div>

          {loading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <BlogCardSkeleton key={i} />
              ))}
            </div>
          )}

          {error && (
            <div className="text-center light-card p-8 shadow-sm">
              <p className="text-red-500">{error}</p>
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="text-center light-card p-8 shadow-sm">
              <p className="text-gray-500">No blog posts available yet. Check back soon!</p>
            </div>
          )}

          {!loading && posts.length > 0 && (
            <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
