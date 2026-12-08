import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100'
          : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      {/* Colourful SKV brand bar */}
      <div className="h-1 w-full rainbow-border-bar" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <BrandLogo compact />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#102D69] font-semibold bg-gradient-to-r from-blue-50 to-teal-50'
                    : 'text-slate-600 hover:text-[#102D69] hover:bg-slate-50'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavDot"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-gradient-to-r from-[#0D6EFD] via-[#0DA6A6] to-[#D52983]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop quick CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'navbar_desktop' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#0DA6A6] to-[#22A83A] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.primaryTel}
            onClick={() => trackEvent('call_click', { source: 'navbar_desktop' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition"
          >
            <Phone className="w-4 h-4 text-[#F4B942]" />
            <span>{SITE_CONFIG.primaryPhone}</span>
          </a>
        </div>

        {/* Mobile quick call + hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={SITE_CONFIG.primaryTel}
            onClick={() => trackEvent('call_click', { source: 'navbar_mobile' })}
            aria-label="Call SKV Home Care"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white text-xs font-semibold shadow-sm active:scale-95 transition-transform"
          >
            <Phone className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 rounded-xl border border-slate-200 text-[#102D69] hover:bg-slate-50 active:scale-95 transition"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-50 to-teal-50 text-[#102D69] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#D52983]" />}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_CONFIG.primaryTel}
                  onClick={() => {
                    trackEvent('call_click', { source: 'mobile_drawer' });
                    handleLinkClick();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#F4B942]" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent('whatsapp_click', { source: 'mobile_drawer' });
                    handleLinkClick();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#0DA6A6] to-[#22A83A] text-white text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
