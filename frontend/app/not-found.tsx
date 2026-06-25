'use client';

import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white grid-bg px-4">
      <div className="text-center">
        <h1 className="text-8xl sm:text-9xl font-bold text-gradient mb-4">404</h1>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary gap-2">
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link href="/blog" className="btn-outline gap-2">
            <ArrowLeft className="w-4 h-4" />
            View Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
