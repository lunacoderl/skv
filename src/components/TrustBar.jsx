import { motion } from 'framer-motion';
import { Heart, Home, PhoneCall, MapPin } from 'lucide-react';
import { TRUST_HIGHLIGHTS } from '../data/siteData';

const ICON_MAP = {
  compassion: Heart,
  comfort: Home,
  direct: PhoneCall,
  vizag: MapPin,
};

export default function TrustBar() {
  return (
    <section
      aria-label="Why families choose SKV"
      className="py-8 sm:py-10 bg-white border-y border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || Heart;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-3 shadow-sm ${item.softBg}`}
              >
                <div
                  className={`w-11 h-11 rounded-xl shrink-0 flex items-center justify-center text-white shadow-sm bg-gradient-to-br ${item.gradient}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm sm:text-base font-bold text-[#102D69]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-700 leading-snug">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
