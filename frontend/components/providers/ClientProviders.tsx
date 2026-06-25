'use client';

import CursorGlow from '@/components/ui/CursorGlow';
import PageTransition from '@/components/ui/PageTransition';

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CursorGlow />
      <PageTransition>{children}</PageTransition>
    </>
  );
}
