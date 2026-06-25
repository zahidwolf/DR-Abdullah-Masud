interface PulseRingProps {
  className?: string;
}

export default function PulseRing({ className = '' }: PulseRingProps) {
  return (
    <>
      <span
        className={`absolute inset-0 rounded-full animate-pulse-ring-slow bg-teal-light/40 pointer-events-none ${className}`}
      />
      <span
        className={`absolute inset-0 rounded-full animate-pulse-ring-slow-delayed bg-teal-light/25 pointer-events-none ${className}`}
      />
    </>
  );
}
