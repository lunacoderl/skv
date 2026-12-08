import { MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';
import {
  SERVICE_AREAS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../data/siteData';
import { trackEvent } from '../utils/analytics';

export default function Locations() {
  return (
    <section id="locations" className="py-14 sm:py-20 bg-[#F2F7FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#0DA6A6] text-xs font-bold uppercase tracking-wider border border-teal-100">
              Locations Available
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102D69]">
              Serving Families in {SITE_CONFIG.city}, {SITE_CONFIG.state}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              SKV Home Care Services coordinates home-care support starting from{' '}
              <strong className="font-semibold text-[#102D69]">
                Maddilapalem and nearby areas
              </strong>{' '}
              in Visakhapatnam. Call or message us with your locality to confirm
              caregiver availability in your neighbourhood.
            </p>

            <div className="mt-6 space-y-3">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0DA6A6] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading font-bold text-[#102D69]">
                        {area.name}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F2F7FC] text-[#0DA6A6]">
                        {area.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{area.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-slate-100">
              <div className="rounded-2xl bg-gradient-to-br from-[#102D69] to-[#0DA6A6] p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F4B942]">
                  Service Region
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold">
                  📍 {SITE_CONFIG.locationDisplay}
                </h3>
                <p className="mt-2 text-sm text-blue-100">
                  Not sure if we cover your street or apartment complex in
                  Vizag? Check availability in seconds.
                </p>
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello SKV Home Care Services, please confirm if you provide home care in my area of Visakhapatnam.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent('location_click', { action: 'check_area_whatsapp' });
                    trackEvent('whatsapp_click', { source: 'locations_section' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#0DA6A6] text-white font-semibold text-sm hover:bg-[#0b8d8d] transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Check My Locality</span>
                </a>

                <a
                  href={SITE_CONFIG.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('location_click', { action: 'open_vizag_area' })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F2F7FC] text-[#102D69] font-semibold text-sm hover:bg-blue-100/70 transition"
                >
                  <Navigation className="w-4 h-4 text-[#D52983]" />
                  <span>View Visakhapatnam Area</span>
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>Direct Phone Support:</span>
                <a
                  href={SITE_CONFIG.primaryTel}
                  onClick={() => trackEvent('call_click', { source: 'locations_card' })}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#102D69] hover:text-[#0DA6A6]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {SITE_CONFIG.primaryPhone} / {SITE_CONFIG.secondaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
