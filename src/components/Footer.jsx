import { useState } from 'react';
import { Phone, MessageCircle, MapPin, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import {
  NAV_LINKS,
  SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-[#102D69] text-white pt-14 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo light />
            <p className="text-sm font-semibold text-[#F4B942]">
              {SITE_CONFIG.businessName}
            </p>
            <p className="text-sm text-blue-100 leading-relaxed">
              Compassionate home-based care for babies, patients, senior
              citizens, cooking, and housekeeping in Visakhapatnam.
            </p>
            <p className="text-xs text-blue-200 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#0DA6A6] shrink-0" />
              <span>{SITE_CONFIG.locationDisplay}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-teal-200">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-blue-100">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="hover:text-white hover:underline transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Six Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-teal-200">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-blue-100">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={buildWhatsAppUrl(svc.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('service_enquiry', {
                        service: svc.title,
                        source: 'footer',
                      })
                    }
                    className="hover:text-white transition inline-flex items-center gap-1.5"
                  >
                    <span>{svc.emoji}</span>
                    <span>{svc.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-teal-200">
              Reach SKV
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={SITE_CONFIG.primaryTel}
                onClick={() => trackEvent('call_click', { source: 'footer_primary' })}
                className="flex items-center gap-2 text-white font-semibold hover:text-[#F4B942] transition"
              >
                <Phone className="w-4 h-4 text-[#F4B942]" />
                <span>{SITE_CONFIG.primaryPhone}</span>
              </a>
              <a
                href={SITE_CONFIG.secondaryTel}
                onClick={() => trackEvent('call_click', { source: 'footer_secondary' })}
                className="flex items-center gap-2 text-white font-semibold hover:text-[#F4B942] transition"
              >
                <Phone className="w-4 h-4 text-[#0DA6A6]" />
                <span>{SITE_CONFIG.secondaryPhone}</span>
              </a>
            </div>
            <p className="text-xs text-blue-200">
              Contact: {SITE_CONFIG.ownerName}
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'footer' })}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0DA6A6] text-white text-sm font-semibold hover:bg-[#0b8d8d] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.businessName}. All
            rights reserved.
          </p>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="underline hover:text-white transition"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white text-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Close privacy policy"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>

            <h3
              id="privacy-title"
              className="font-heading text-xl font-bold text-[#102D69]"
            >
              Privacy Policy
            </h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed">
              <p>
                <strong>{SITE_CONFIG.businessName}</strong> respects your family&apos;s
                privacy. This website is a frontend informational and enquiry
                portal and does not store personal details in any database.
              </p>
              <p>
                When you submit the enquiry form or click a WhatsApp/Call link,
                your enquiry details are sent directly by you to SKV via WhatsApp
                or your phone dialer.
              </p>
              <p>
                For any questions about your enquiry, please call{' '}
                {SITE_CONFIG.primaryPhone} or {SITE_CONFIG.secondaryPhone}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-[#102D69] text-white text-sm font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
