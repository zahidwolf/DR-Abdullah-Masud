'use client';

interface AnimatedCheckmarkProps {
  show: boolean;
  className?: string;
}

export default function AnimatedCheckmark({ show, className = '' }: AnimatedCheckmarkProps) {
  if (!show) return null;

  return (
    <svg
      className={`w-16 h-16 mx-auto ${className}`}
      viewBox="0 0 52 52"
      aria-hidden
    >
      <circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="#0d9e8a"
        strokeWidth="2"
        className="checkmark-circle"
      />
      <path
        fill="none"
        stroke="#0d9e8a"
        strokeWidth="3"
        strokeLinecap="round"
        d="M14 27l8 8 16-16"
        className="checkmark-path"
      />
    </svg>
  );
}
