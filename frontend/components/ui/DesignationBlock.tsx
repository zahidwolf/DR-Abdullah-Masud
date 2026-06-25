import { DOCTOR_POSITION } from '@/lib/doctor';

interface DesignationBlockProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export default function DesignationBlock({
  className = '',
  variant = 'dark',
}: DesignationBlockProps) {
  const isDark = variant === 'dark';

  return (
    <div className={`border-l-4 border-teal-primary pl-4 ${className}`}>
      <p
        className={`font-semibold text-lg ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}
      >
        {DOCTOR_POSITION.titleShort} - {DOCTOR_POSITION.department}
      </p>
      <p
        className={`text-base font-medium mt-0.5 ${
          isDark ? 'text-teal-light' : 'text-teal-primary'
        }`}
      >
        {DOCTOR_POSITION.institution}
      </p>
    </div>
  );
}
