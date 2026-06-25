'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useInView } from 'react-intersection-observer';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

interface LottieInViewProps {
  src: string;
  className?: string;
  loop?: boolean;
}

export default function LottieInView({
  src,
  className = 'w-24 h-24',
  loop = true,
}: LottieInViewProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [data, setData] = useState<object | null>(null);

  useEffect(() => {
    if (!inView) return;
    fetch(src)
      .then((r) => r.json())
      .then(setData)
      .catch(() => null);
  }, [inView, src]);

  return (
    <div ref={ref} className={className}>
      {data && <Lottie animationData={data} loop={loop} className="w-full h-full" />}
    </div>
  );
}
