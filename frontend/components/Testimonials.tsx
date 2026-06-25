'use client';

import { useEffect, useState, useRef } from 'react';
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import { useInView } from 'react-intersection-observer';
import { getReviews, Review } from '@/lib/api';
import { ReviewCardSkeleton } from '@/components/ui/Skeleton';
import SectionHeader from '@/components/ui/SectionHeader';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const placeholderReviews: Review[] = [
  {
    _id: '1',
    patientName: 'Patient from Mirpur',
    rating: 5,
    comment:
      'Dr. Masud performed my jaw surgery with incredible precision. My recovery was smooth and the results exceeded my expectations.',
    createdAt: '2024-11-15',
  },
  {
    _id: '2',
    patientName: 'Patient from Dhanmondi',
    rating: 5,
    comment:
      'I had oral cancer surgery and Dr. Masud gave me a new lease on life. Highly professional and caring doctor.',
    createdAt: '2024-12-02',
  },
  {
    _id: '3',
    patientName: 'Patient from Uttara',
    rating: 5,
    comment:
      'My dental implant procedure was painless and the result looks completely natural. Very satisfied.',
    createdAt: '2025-01-05',
  },
  {
    _id: '4',
    patientName: 'Patient from Chittagong',
    rating: 5,
    comment:
      'Travelled from Chittagong for TMJ surgery. Absolutely worth it. Dr. Masud is the best in Bangladesh.',
    createdAt: '2025-01-12',
  },
  {
    _id: '5',
    patientName: 'Patient from Sylhet',
    rating: 4,
    comment:
      'Cleft palate surgery for my son was a success. We are forever grateful to Dr. Masud and his team.',
    createdAt: '2025-01-20',
  },
];

function AnimatedStarRating({ rating }: { rating: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setFilled(i);
      if (i >= rating) clearInterval(interval);
    }, 200);
    return () => clearInterval(interval);
  }, [inView, rating]);

  return (
    <div ref={ref} className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 transition-all duration-300 ${
            i < filled ? 'text-amber-400 fill-amber-400 star-shimmer' : 'text-gray-200'
          }`}
          style={{ transitionDelay: `${i * 100}ms` }}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card relative p-6 h-full flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:shadow-teal-primary/10">
      <span
        className="absolute -top-4 -left-2 text-[120px] leading-none text-teal-primary opacity-[0.08] font-serif pointer-events-none select-none"
        aria-hidden
      >
        &ldquo;
      </span>
      <AnimatedStarRating rating={review.rating} />
      <p className="text-gray-500 leading-relaxed my-4 flex-grow relative z-10">{review.comment}</p>
      <div className="border-t border-gray-200 pt-4 relative z-10">
        <p className="font-semibold text-gray-900">{review.patientName}</p>
        <p className="text-sm text-gray-500">
          <time dateTime={new Date(review.createdAt).toISOString()}>
            {new Date(review.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </p>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await getReviews();
        const data = response.data.data;
        setReviews(data.length > 0 ? data : placeholderReviews);
      } catch {
        setReviews(placeholderReviews);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  return (
    <section aria-label="Patient testimonials" className="section-padding overflow-hidden bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Patient Testimonials"
          subtitle="What our patients say about their experience"
          variant="light"
        />

          {loading ? (
            <div className="flex gap-6 overflow-hidden">
              {[1, 2, 3].map((i) => (
                <ReviewCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <Swiper
              modules={[Autoplay, Pagination, EffectCoverflow]}
              effect="coverflow"
              grabCursor
              centeredSlides
              slidesPerView="auto"
              coverflowEffect={{
                rotate: 30,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
              }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop={reviews.length > 3}
              className="testimonials-coverflow pb-16"
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
              onMouseLeave={() => swiperRef.current?.autoplay?.start()}
            >
              {reviews.map((review) => (
                <SwiperSlide key={review._id} className="!w-[320px] sm:!w-[380px]">
                  <ReviewCard review={review} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
      </div>
    </section>
  );
}
