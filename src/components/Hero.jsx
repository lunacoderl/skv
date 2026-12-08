import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  ArrowDown,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

const HERO_SLIDES = [
  {
    id: 'family-care',
    label: 'Home Care With Family',
    src: SITE_CONFIG.images.heroBg,
    alt: 'Compassionate SKV caregiver with grandmother and family in Visakhapatnam',
    aspect: 'aspect-[16/9]',
    badge: 'Trusted Home Support • Visakhapatnam',
  },
  {
    id: 'official-banner',
    label: 'SKV Official Banner',
    src: SITE_CONFIG.images.banner,
    alt: 'Sri Krishna Venkateswara Home Care Services official promotional banner',
    aspect: 'aspect-[2/1]',
    badge: '6 Dedicated Home Care Services',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="relative overflow-hidden soft-mesh-bg pt-6 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      {/* Dynamic animated ambient colour orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-gradient-to-br from-[#0D6EFD]/20 to-[#0DA6A6]/20 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 16, 0], scale: [1, 1.07, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-[#D52983]/20 to-[#F4B942]/20 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-pink-200/80 shadow-sm text-xs sm:text-sm font-bold text-[#102D69] mb-4">
              <Sparkles className="w-4 h-4 text-[#D52983]" />
              <span>{SITE_CONFIG.tagline}</span>
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#F4B942] text-white text-[10px] uppercase tracking-wider">
                Vizag
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#102D69] leading-[1.15] tracking-tight">
              Care, Comfort &amp; Compassion —{' '}
              <span className="bg-gradient-to-r from-[#0D6EFD] via-[#0DA6A6] to-[#D52983] bg-clip-text text-transparent">
                Right at Your Home.
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mx-auto lg:mx-0">
              From baby care to patient assistance and senior citizen care,{' '}
              <strong className="font-semibold text-[#102D69]">
                Sri Krishna Venkateswara Home Care Services
              </strong>{' '}
              brings warm, dependable support right to your family&apos;s doorstep
              in Visakhapatnam.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={SITE_CONFIG.primaryTel}
                onClick={() => trackEvent('call_click', { source: 'hero_primary' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#102D69] via-[#1a4399] to-[#0D6EFD] text-white font-semibold text-base shadow-soft transition-all"
              >
                <Phone className="w-5 h-5 text-[#F4B942]" />
                <span>☎ Call Now</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'hero_primary' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0DA6A6] to-[#22A83A] text-white font-semibold text-base shadow-glow transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </motion.a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl bg-white text-[#102D69] border-2 border-[#0DA6A6]/30 font-semibold text-sm sm:text-base hover:border-[#D52983]/50 hover:bg-pink-50/40 transition-all shadow-sm"
              >
                <span>Explore Our Services</span>
                <ArrowDown className="w-4 h-4 text-[#D52983]" />
              </a>
            </div>

            {/* Colourful Service Quick Strip */}
            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {SERVICES.map((svc) => (
                <a
                  key={svc.id}
                  href="#services"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold shadow-sm hover:scale-105 transition-transform ${svc.pillBg}`}
                >
                  <span>{svc.emoji}</span>
                  <span>{svc.shortLabel}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Dynamic Visual Showcase — 100% Uncropped Provided Images */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6"
          >
            <div className="relative p-1.5 sm:p-2 rounded-[28px] bg-gradient-to-br from-[#0D6EFD] via-[#0DA6A6] via-50% to-[#D52983] shadow-soft">
              <div className="rounded-[22px] bg-white p-2.5 sm:p-3">
                {/* Interactive Slide Switcher Pills */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
                  <div className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          idx === activeSlide
                            ? 'bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {slide.label}
                      </button>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0DA6A6]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22A83A]" />
                    <span>{current.badge}</span>
                  </span>
                </div>

                {/* Uncropped Image Stage (exact aspect ratio, object-contain) */}
                <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 via-white to-amber-50 flex items-center justify-center min-h-[190px] sm:min-h-[280px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.35 }}
                      className={`w-full ${current.aspect} flex items-center justify-center`}
                    >
                      <img
                        src={current.src}
                        alt={current.alt}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Quick Call & WhatsApp Action Strip */}
                <div className="mt-3 rounded-2xl bg-gradient-to-r from-[#102D69] via-[#173f8f] to-[#0DA6A6] p-3 sm:p-4 text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-5 h-5 text-[#F4B942]" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-[#F4B942]">
                        One-Tap Support • Vizag
                      </p>
                      <p className="text-sm sm:text-base font-bold tracking-wide">
                        {SITE_CONFIG.primaryPhone} / {SITE_CONFIG.secondaryPhone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <a
                      href={SITE_CONFIG.primaryTel}
                      onClick={() => trackEvent('call_click', { source: 'hero_card' })}
                      className="flex-1 sm:flex-initial text-center px-3.5 py-2 rounded-xl bg-[#F4B942] text-[#102D69] text-xs font-bold hover:brightness-105 transition"
                    >
                      Call
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { source: 'hero_card' })}
                      className="flex-1 sm:flex-initial text-center px-3.5 py-2 rounded-xl bg-[#D52983] text-white text-xs font-bold hover:brightness-110 transition"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
