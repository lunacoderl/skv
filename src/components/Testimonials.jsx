import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Quote,
  Star,
} from 'lucide-react';
import {
  SITE_CONFIG,
  TESTIMONIALS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

const FEEDBACK_INVITATION_SLIDES = [
  {
    id: 'invite-1',
    badge: 'Genuine Family Feedback',
    title: 'Your Experience Matters to Us',
    description:
      'We publish only genuine, family-approved testimonials. If SKV Home Care Services has supported your family in Visakhapatnam, we warmly invite you to share your feedback.',
    ctaLabel: 'Share Feedback on WhatsApp',
  },
  {
    id: 'invite-2',
    badge: 'Transparent & Authentic',
    title: 'Real Stories Coming Soon',
    description:
      'As families share their approved experiences with Baby Care, Patient Care, and Senior Citizen Care, their verified feedback will appear right here.',
    ctaLabel: 'Send Your Review via WhatsApp',
  },
];

export default function Testimonials() {
  const hasRealTestimonials = TESTIMONIALS.length > 0;
  const slides = hasRealTestimonials ? TESTIMONIALS : FEEDBACK_INVITATION_SLIDES;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const current = slides[index];

  return (
    <section id="testimonials" className="py-14 sm:py-20 bg-[#F2F7FC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#D52983] text-xs font-bold uppercase tracking-wider shadow-sm border border-pink-100">
            Testimonials
          </span>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D69]">
            Families We Serve in Visakhapatnam
          </h2>
        </div>

        <div className="mt-9 relative bg-white rounded-3xl shadow-soft border border-slate-100 p-6 sm:p-10">
          <Quote className="w-10 h-10 text-[#0DA6A6]/20 mb-3" />

          <AnimatePresence mode="wait">
            {hasRealTestimonials ? (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
                className="min-h-[160px] flex flex-col justify-between"
              >
                <div>
                  {current.rating && (
                    <div className="flex items-center gap-1 mb-3" aria-label={`${current.rating} out of 5 stars`}>
                      {Array.from({ length: current.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#F4B942] text-[#F4B942]"
                        />
                      ))}
                    </div>
                  )}
                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                    &ldquo;{current.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  {current.photoUrl && (
                    <img
                      src={current.photoUrl}
                      alt={current.name}
                      className="w-11 h-11 rounded-full object-cover border border-slate-200"
                    />
                  )}
                  <div>
                    <p className="font-heading font-bold text-[#102D69]">
                      {current.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {current.service} • {current.area}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
                className="min-h-[170px] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-[#0DA6A6] text-xs font-semibold mb-3">
                    {current.badge}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#102D69]">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {current.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${SITE_CONFIG.shortName}, I would like to share feedback about your home care service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('review_click', { source: 'testimonials_invite' })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102D69] text-white text-sm font-semibold hover:bg-[#0DA6A6] transition"
                  >
                    <MessageSquarePlus className="w-4 h-4" />
                    <span>{current.ctaLabel}</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === index ? 'w-7 bg-[#0DA6A6]' : 'w-2 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="p-2 rounded-xl border border-slate-200 text-[#102D69] hover:bg-slate-50 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="p-2 rounded-xl border border-slate-200 text-[#102D69] hover:bg-slate-50 transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
