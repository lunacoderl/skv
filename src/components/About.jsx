import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  CheckCircle2,
  MapPin,
  Phone,
  CreditCard,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

const CARD_SIDES = [
  {
    id: 'front',
    label: 'Card Front',
    src: SITE_CONFIG.images.cardFront,
    alt: 'SKV Home Care Services official business card front',
  },
  {
    id: 'back',
    label: 'Our Services Card',
    src: SITE_CONFIG.images.cardBack,
    alt: 'SKV Home Care Services official business card back listing all 6 services',
  },
];

const VALUES = [
  'Dignity, respect, and personal comfort in every home visit',
  'Dedicated support for babies, recovering patients, and elders',
  'Direct communication with Boddu Manikanta & SKV team',
  'Reliable home care coordination across Visakhapatnam',
];

export default function About() {
  const [sideIndex, setSideIndex] = useState(0);
  const currentCard = CARD_SIDES[sideIndex];

  return (
    <section id="about" className="py-14 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Interactive Official Business Card Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="p-1.5 rounded-3xl bg-gradient-to-br from-[#0D6EFD] via-[#F4B942] to-[#D52983] shadow-soft">
              <div className="bg-white rounded-[20px] p-3 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102D69]">
                    <CreditCard className="w-4 h-4 text-[#D52983]" />
                    Official SKV Card
                  </span>
                  <div className="flex items-center gap-1.5">
                    {CARD_SIDES.map((side, idx) => (
                      <button
                        key={side.id}
                        type="button"
                        onClick={() => setSideIndex(idx)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                          idx === sideIndex
                            ? 'bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {side.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Uncropped 16:9 card container */}
                <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentCard.id}
                      src={currentCard.src}
                      alt={currentCard.alt}
                      initial={{ opacity: 0, rotateY: 12 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: -12 }}
                      transition={{ duration: 0.28 }}
                      className="w-full h-full object-contain"
                    />
                  </AnimatePresence>
                </div>

                <p className="mt-2.5 text-center text-xs text-slate-500">
                  Tap <strong>Card Front</strong> or <strong>Our Services Card</strong> to view both sides in full detail.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#0DA6A6] to-[#0D6EFD] text-white text-xs font-bold uppercase tracking-wider">
              About SKV
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102D69] leading-tight">
              We Care for Your Family Like Our Own.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <strong className="font-semibold text-[#102D69]">
                {SITE_CONFIG.businessName}
              </strong>{' '}
              (SKV), led by{' '}
              <strong className="font-semibold text-[#102D69]">
                {SITE_CONFIG.ownerName}
              </strong>
              , was built with a simple purpose: helping families in{' '}
              {SITE_CONFIG.city} receive trustworthy, compassionate home-care
              assistance without uprooting their loved ones from the warmth of
              home.
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you need gentle baby care, attentive patient support,
              fresh home-cooked meals, neat housekeeping, or respectful senior
              citizen care, we focus on dignity, comfort, and clear
              communication every step of the way.
            </p>

            <ul className="mt-5 space-y-2.5">
              {VALUES.map((val) => (
                <li
                  key={val}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#22A83A] shrink-0 mt-0.5" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Hello SKV Home Care Services, I would like to discuss home care support for my family in Visakhapatnam.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'about_section' })}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0DA6A6] to-[#22A83A] text-white font-semibold text-sm sm:text-base shadow-glow hover:opacity-95 transition"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={SITE_CONFIG.primaryTel}
                onClick={() => trackEvent('call_click', { source: 'about_section' })}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-blue-50 text-[#102D69] border border-blue-200 font-semibold text-sm sm:text-base hover:bg-blue-100/70 transition"
              >
                <Phone className="w-4 h-4 text-[#D52983]" />
                <span>{SITE_CONFIG.primaryPhone}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
                <MapPin className="w-4 h-4 text-[#D52983]" />
                {SITE_CONFIG.city}, {SITE_CONFIG.state}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
