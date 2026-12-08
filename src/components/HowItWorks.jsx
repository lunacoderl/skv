import { motion } from 'framer-motion';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-20 bg-gradient-to-br from-[#102D69] via-[#133b87] to-[#0c6b78] text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#F4B942]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#D52983]/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1 rounded-full bg-white/15 text-[#F4B942] text-xs font-bold uppercase tracking-wider border border-white/20">
            How It Works
          </span>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold">
            Arrange Trusted Home Care in 3 Simple Steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-blue-100">
            No complicated portals or waiting rooms—speak directly with SKV and
            confirm care for your family.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5 sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-7 hover:bg-white/[0.16] transition"
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  className={`w-13 h-13 w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center text-2xl shadow-md`}
                >
                  {item.emoji}
                </span>
                <span className="font-heading text-3xl font-extrabold text-white/25">
                  {item.step}
                </span>
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                {item.emoji} {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-blue-100 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
