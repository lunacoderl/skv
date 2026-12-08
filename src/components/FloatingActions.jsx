import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';
import ScrollToTop from './ScrollToTop';

export default function FloatingActions() {
  return (
    <>
      {/* Desktop vertical floating action rail (right side) */}
      <motion.aside
        aria-label="Quick contact actions"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="hidden md:flex fixed right-4 bottom-6 z-40 flex-col items-center gap-2.5"
      >
        <motion.a
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp SKV Home Care"
          title="WhatsApp SKV"
          onClick={() => trackEvent('whatsapp_click', { source: 'floating_rail' })}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0DA6A6] to-[#22A83A] text-white shadow-glow flex items-center justify-center hover:brightness-105 transition"
        >
          <MessageCircle className="w-5 h-5" />
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          href={SITE_CONFIG.primaryTel}
          aria-label="Call SKV Home Care"
          title={`Call ${SITE_CONFIG.primaryPhone}`}
          onClick={() => trackEvent('call_click', { source: 'floating_rail' })}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D52983] to-[#FF7A00] text-white shadow-magenta flex items-center justify-center hover:brightness-105 transition"
        >
          <Phone className="w-5 h-5" />
        </motion.a>

        <ScrollToTop />
      </motion.aside>

      {/* Mobile fixed bottom action bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40">
        <div className="flex justify-end px-3 pb-2 pointer-events-none">
          <div className="pointer-events-auto">
            <ScrollToTop compact />
          </div>
        </div>

        <nav
          aria-label="Quick mobile contact bar"
          className="bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-8px_24px_rgba(16,45,105,0.12)] grid grid-cols-2 gap-2.5"
        >
          <a
            href={SITE_CONFIG.primaryTel}
            onClick={() => trackEvent('call_click', { source: 'mobile_bottom_bar' })}
            className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white font-semibold text-sm active:scale-[0.98] transition"
          >
            <Phone className="w-4 h-4 text-[#F4B942]" />
            <span>Call Now</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('whatsapp_click', { source: 'mobile_bottom_bar' })
            }
            className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#0DA6A6] to-[#22A83A] text-white font-semibold text-sm active:scale-[0.98] transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </nav>
      </div>
    </>
  );
}
