import { motion } from 'framer-motion';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

export default function Services() {
  return (
    <section
      id="services"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#EFF6FF] via-[#FFF8FB] to-[#F0FDFA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#D52983] to-[#FF7A00] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
            Our Services
          </span>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102D69]">
            Everyday Home Care Support for Your Loved Ones
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700">
            Choose the care service your family needs and message SKV directly on
            WhatsApp in a single tap.
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={`group bg-white rounded-3xl overflow-hidden shadow-card border-2 border-white ${service.borderGlow} hover:shadow-soft transition-all flex flex-col justify-between`}
            >
              <div>
                {/* Colour-matched top accent strip */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${service.gradient}`} />

                {/* Uncropped Service Image Frame */}
                <div className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/60 p-3 pb-0">
                  <div className="relative h-48 sm:h-52 w-full rounded-2xl overflow-hidden bg-white border border-slate-100 flex items-center justify-center">
                    <img
                      src={service.image}
                      alt={`${service.title} — ${service.description}`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                    <motion.span
                      whileHover={{ scale: 1.12, rotate: -4 }}
                      className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-xs font-bold border shadow-sm backdrop-blur-sm ${service.pillBg}`}
                    >
                      {service.emoji} {service.shortLabel}
                    </motion.span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pb-4">
                  <h3 className="font-heading text-xl font-bold text-[#102D69]">
                    {service.emoji} {service.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0DA6A6]">
                    {service.description}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.detail}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent('service_enquiry', { service: service.title });
                    trackEvent('whatsapp_click', {
                      source: 'service_card',
                      service: service.title,
                    });
                  }}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-white text-sm font-semibold shadow-sm active:scale-[0.98] transition-all ${service.buttonClass}`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4 opacity-90" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
