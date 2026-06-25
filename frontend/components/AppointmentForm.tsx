'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { createAppointment } from '@/lib/api';
import { Loader2 } from 'lucide-react';
import AnimatedCheckmark from '@/components/ui/AnimatedCheckmark';

import { VISITING_HOURS, isFridayDateString } from '@/lib/chamber';

const appointmentSchema = z.object({
  patientName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  preferredDate: z
    .string()
    .min(1, 'Please select a date')
    .refine((val) => !isFridayDateString(val), {
      message: 'The chamber is closed on Fridays. Please select another day.',
    }),
  preferredTime: z.string().min(1, 'Please select a time slot'),
  notes: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

const timeSlots = [...VISITING_HOURS.appointmentTimeSlots];

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 input-glow transition-colors';

export default function AppointmentForm() {
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      await createAppointment({
        ...data,
        email: data.email || undefined,
      });
      setSuccess(true);
      toast.success(
        'Your appointment request has been submitted! We will confirm via phone.'
      );
      reset();
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      toast.error('Failed to submit appointment. Please try again or call us directly.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="light-card p-8 space-y-6 relative shadow-md"
    >
      {success && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xl rounded-2xl">
          <AnimatedCheckmark show={success} />
          <p className="text-gray-900 font-semibold mt-4">Appointment Request Sent!</p>
          <p className="text-gray-500 text-sm mt-1">We will confirm via phone shortly.</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Patient Name *</label>
          <input {...register('patientName')} className={inputClass} placeholder="Your full name" />
          {errors.patientName && (
            <p className="text-red-400 text-sm mt-1">{errors.patientName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
          <input {...register('phone')} className={inputClass} placeholder="+880..." />
          {errors.phone && (
            <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input {...register('email')} type="email" className={inputClass} placeholder="your@email.com" />
        {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
          <input
            {...register('preferredDate')}
            type="date"
            min={new Date().toISOString().split('T')[0]}
            className={inputClass}
          />
          <p className="text-gray-500 text-xs mt-1">
            Open {VISITING_HOURS.days}, {VISITING_HOURS.time}. {VISITING_HOURS.closedDay}:{' '}
            {VISITING_HOURS.closedLabel}.
          </p>
          {errors.preferredDate && (
            <p className="text-red-400 text-sm mt-1">{errors.preferredDate.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time *</label>
          <select {...register('preferredTime')} className={inputClass} defaultValue="">
            <option value="" disabled className="bg-card">
              Select time slot
            </option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-card">
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="text-red-400 text-sm mt-1">{errors.preferredTime.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Problem / Notes</label>
        <textarea
          {...register('notes')}
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder="Describe your concern or reason for visit..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary btn-shimmer w-full sm:w-auto gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit Appointment Request'
        )}
      </button>
    </form>
  );
}
