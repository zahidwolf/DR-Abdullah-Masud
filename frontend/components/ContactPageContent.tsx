'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Phone, Mail, Linkedin, Loader2, Facebook, MapPin, Clock, Youtube } from 'lucide-react';
import { submitContact } from '@/lib/api';
import { useSectionReveal } from '@/hooks/useGsapScroll';
import { DOCTOR_POSITION, SOCIAL_LINKS } from '@/lib/doctor';
import { VISITING_HOURS } from '@/lib/chamber';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder:text-gray-400 input-glow transition-colors';

export default function ContactPageContent() {
  const sectionRef = useSectionReveal<HTMLElement>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await submitContact(data);
      toast.success('Your message has been sent successfully!');
      reset();
    } catch {
      toast.error('Failed to send message. Please try again or call us directly.');
    }
  };

  return (
    <div className="pt-20 bg-white">
      <section ref={sectionRef} className="section-padding" aria-label="Contact form and information">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="section-title">Contact Us</h1>
            <p className="section-subtitle mx-auto">
              Get in touch with Dr. Abdullah Al Masud&apos;s office
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <form onSubmit={handleSubmit(onSubmit)} className="light-card p-8 space-y-6 shadow-md">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  id="contact-name"
                  {...register('name')}
                  className={inputClass}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  id="contact-email"
                  {...register('email')}
                  type="email"
                  className={inputClass}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  {...register('message')}
                  rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder="How can we help you?"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>

            <div className="space-y-6">
              <address className="not-italic bg-gray-50 border border-gray-200 rounded-2xl p-8 space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Doctor&apos;s Contact Info</h2>
                <p className="text-sm text-teal-primary font-medium -mt-2">
                  {DOCTOR_POSITION.title}, {DOCTOR_POSITION.department}
                </p>
                <p className="text-xs text-gray-500">{DOCTOR_POSITION.institution}</p>

                <div className="space-y-4">
                  <a
                    href="tel:+8801711236437"
                    className="flex items-center gap-3 text-gray-900 hover:text-teal-primary transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-teal-muted">
                      <Phone className="w-5 h-5 text-teal-primary" aria-hidden />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-semibold">+8801711236437</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-teal-muted">
                      <MapPin className="w-5 h-5 text-teal-primary" aria-hidden />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Chamber</p>
                      <p className="font-semibold text-gray-900">
                        Dental & Maxillofacial Surgery Center
                      </p>
                      <p className="text-gray-500 text-sm">
                        23/1, Zigatola, 2nd floor of Sonali Bank, Dhaka-1209
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-teal-muted">
                      <Mail className="w-5 h-5 text-teal-primary" aria-hidden />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Languages</p>
                      <p className="font-semibold text-gray-900">English & Bengali</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-teal-muted">
                      <Clock className="w-5 h-5 text-teal-primary" aria-hidden />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Visiting Hours</p>
                      <p className="font-semibold text-gray-900">{VISITING_HOURS.summary}</p>
                      <p className="text-teal-primary text-sm font-medium mt-0.5">
                        {VISITING_HOURS.closedSummary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-primary transition-colors social-flip"
                  >
                    <Facebook className="w-5 h-5" aria-hidden />
                    Facebook
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-primary transition-colors social-flip"
                  >
                    <Linkedin className="w-5 h-5" aria-hidden />
                    LinkedIn
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-primary transition-colors social-flip"
                  >
                    <Youtube className="w-5 h-5" aria-hidden />
                    YouTube
                  </a>
                </div>
              </address>

              <div className="light-card overflow-hidden min-h-[300px] shadow-sm">
                <p className="px-4 py-2 text-xs font-semibold text-gray-900 border-b border-gray-200">
                  Dental & Maxillofacial Surgery Center — Zigatola
                </p>
                <iframe
                  title="Dental & Maxillofacial Surgery Center Location Map"
                  src="https://www.google.com/maps?q=23/1+Zigatola+Dhaka+1209+Bangladesh&output=embed"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
