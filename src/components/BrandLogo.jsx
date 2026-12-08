import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';

export default function BrandLogo({ compact = false, light = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href="#home"
      aria-label={`${SITE_CONFIG.businessName} — Home`}
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0DA6A6] rounded-xl"
    >
      {!imgFailed ? (
        <div
          className={`shrink-0 flex items-center justify-center rounded-xl overflow-hidden transition-transform group-hover:scale-[1.03] ${
            light ? 'bg-white px-2 py-1 shadow-sm' : 'bg-white px-1.5 py-0.5 shadow-sm border border-slate-100'
          }`}
        >
          <img
            src="/images/skv-logo.png"
            alt="Sri Krishna Venkateswara Home Care Services Logo"
            onError={() => setImgFailed(true)}
            className={
              compact
                ? 'h-9 sm:h-10 w-auto object-contain'
                : 'h-11 sm:h-12 w-auto object-contain'
            }
          />
        </div>
      ) : (
        <div
          className={`flex items-center justify-center rounded-xl font-heading font-extrabold tracking-tight shadow-sm ${
            compact ? 'h-10 w-10 text-sm' : 'h-11 w-11 text-base'
          } ${
            light
              ? 'bg-white text-[#102D69]'
              : 'bg-gradient-to-br from-[#102D69] via-[#173f8f] to-[#0DA6A6] text-white'
          }`}
        >
          <span>SKV</span>
        </div>
      )}

      <div className="leading-tight">
        <span
          className={`block font-heading font-bold tracking-tight ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${light ? 'text-white' : 'text-[#102D69]'}`}
        >
          {SITE_CONFIG.shortName}
        </span>
        <span
          className={`block text-[11px] font-semibold ${
            light ? 'text-[#F4B942]' : 'text-[#0DA6A6]'
          }`}
        >
          Visakhapatnam
        </span>
      </div>
    </a>
  );
}
