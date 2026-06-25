'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar } from 'lucide-react';

export default function FloatingBookButton() {
  const pathname = usePathname();

  if (pathname === '/appointment') return null;

  return (
    <Link
      href="/appointment"
      className="group fixed bottom-8 right-8 z-50 flex items-center gap-0 hover:gap-2 pl-3 pr-3 hover:pr-5 py-3 rounded-full bg-gradient-accent text-white font-semibold shadow-lg shadow-teal-primary/30 transition-all duration-300 hover:shadow-teal-primary/50 will-change-transform"
      aria-label="Book Appointment"
    >
      <span className="absolute inset-0 rounded-full animate-pulse-ring-slow bg-teal-light/30 pointer-events-none" />
      <span className="absolute inset-0 rounded-full animate-pulse-ring-slow-delayed bg-teal-light/20 pointer-events-none" />
      <Calendar className="w-5 h-5 relative z-10 shrink-0" aria-hidden />
      <span className="relative z-10 max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[160px] transition-all duration-300 text-sm">
        Book Appointment
      </span>
    </Link>
  );
}
