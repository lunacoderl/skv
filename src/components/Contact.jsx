import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  User,
} from 'lucide-react';
import { SERVICES, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

export default function Contact() {
  const [submittedUrl, setSubmittedUrl] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: '',
      mobile: '',
      service: SERVICES[0].title,
      area: '',
      message: '',
    },
  });

  const onSubmit = (data) => {
    const formattedMessage = [
      `Hello ${SITE_CONFIG.businessName},`,
      '',
      `*New Home Care Enquiry*`,
      `Name: ${data.name.trim()}`,
      `Mobile: ${data.mobile.trim()}`,
      `Required Service: ${data.service}`,
      `Area / Locality: ${data.area.trim()}`,
      data.message.trim() ? `Message: ${data.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(formattedMessage);

    trackEvent('contact_submit', {
      service: data.service,
      area: data.area.trim(),
    });
    trackEvent('whatsapp_click', {
      source: 'contact_form',
      service: data.service,
    });

    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    reset({
      name: '',
      mobile: '',
      service: data.service,
      area: '',
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#EFF6FF] via-[#F4FBFF] to-[#FFF6FA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Uncropped Contact Visual Banner */}
        <div className="mb-8 rounded-3xl overflow-hidden shadow-soft border-2 border-white bg-white">
          <div className="relative">
            <img
              src={SITE_CONFIG.images.contactBg}
              alt="Contact Sri Krishna Venkateswara Home Care Services in Visakhapatnam"
              className="w-full h-auto object-contain"
            />
            {/* Positioned cleanly in the open left sky area on md+ screens */}
            <div className="p-5 bg-gradient-to-r from-[#102D69] to-[#0D6EFD] text-white md:bg-none md:text-[#102D69] md:absolute md:inset-y-0 md:left-0 md:w-[58%] md:flex md:flex-col md:justify-center md:p-8 lg:p-12">
              <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-white/15 md:bg-gradient-to-r md:from-[#D52983] md:to-[#FF7A00] text-white text-xs font-bold uppercase tracking-wider">
                Contact SKV Home Care
              </span>
              <h2 className="mt-2.5 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                Let&apos;s Talk About Your Care Needs.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-blue-100 md:text-slate-700 max-w-md">
                Call directly or send a WhatsApp enquiry for immediate caregiver
                coordination across Visakhapatnam.
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Direct Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-blue-100">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0DA6A6]">
                Call Us Directly
              </p>
              <div className="mt-3 space-y-3">
                <a
                  href={SITE_CONFIG.primaryTel}
                  onClick={() =>
                    trackEvent('call_click', { source: 'contact_primary_phone' })
                  }
                  className="flex items-center gap-3 text-2xl sm:text-3xl font-heading font-extrabold text-[#102D69] hover:text-[#0D6EFD] transition"
                >
                  <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D52983] to-[#FF7A00] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </span>
                  <span>{SITE_CONFIG.primaryPhone}</span>
                </a>

                <a
                  href={SITE_CONFIG.secondaryTel}
                  onClick={() =>
                    trackEvent('call_click', { source: 'contact_secondary_phone' })
                  }
                  className="flex items-center gap-3 text-xl sm:text-2xl font-heading font-bold text-[#102D69] hover:text-[#0DA6A6] transition"
                >
                  <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0DA6A6] to-[#22A83A] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </span>
                  <span>{SITE_CONFIG.secondaryPhone}</span>
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#102D69]" />
                  Contact: <strong>{SITE_CONFIG.ownerName}</strong>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-xs font-semibold text-[#0DA6A6]">
                  WhatsApp Available
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-card border border-blue-100 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F4B942] to-[#FF7A00] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 font-heading font-semibold text-[#102D69]">
                    📍 {SITE_CONFIG.locationDisplay}
                  </p>
                </div>
              </div>

              <motion.a
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { source: 'contact_direct_button' })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#0DA6A6] to-[#22A83A] text-white font-semibold text-sm sm:text-base shadow-glow hover:opacity-95 transition"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Open WhatsApp Chat</span>
              </motion.a>
            </div>
          </div>

          {/* Right Enquiry Form (Frontend-Only -> WhatsApp) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft border-2 border-white">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#102D69]">
                Quick WhatsApp Enquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Fill in your details below and tap send—it opens directly in
                WhatsApp with your message ready. Nothing is stored in a
                database.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#102D69] mb-1.5"
                    >
                      Your Name <span className="text-[#D52983]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Enter your name"
                      {...register('name', {
                        required: 'Please enter your name',
                        minLength: {
                          value: 2,
                          message: 'Name must be at least 2 characters',
                        },
                      })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0DA6A6] focus:bg-white transition"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#D52983]">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mobile"
                      className="block text-sm font-semibold text-[#102D69] mb-1.5"
                    >
                      Mobile Number <span className="text-[#D52983]">*</span>
                    </label>
                    <input
                      id="contact-mobile"
                      type="tel"
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                      {...register('mobile', {
                        required: 'Please enter your mobile number',
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: 'Enter a valid 10-digit Indian mobile number',
                        },
                      })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0DA6A6] focus:bg-white transition"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs font-medium text-[#D52983]">
                        {errors.mobile.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-[#102D69] mb-1.5"
                    >
                      Required Service <span className="text-[#D52983]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      {...register('service', {
                        required: 'Please select a service',
                      })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0DA6A6] focus:bg-white transition"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.emoji} {svc.title}
                        </option>
                      ))}
                      <option value="General Home Care Enquiry">
                        General Home Care Enquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-area"
                      className="block text-sm font-semibold text-[#102D69] mb-1.5"
                    >
                      Area / Locality <span className="text-[#D52983]">*</span>
                    </label>
                    <input
                      id="contact-area"
                      type="text"
                      placeholder="e.g., Maddilapalem, Vizag"
                      {...register('area', {
                        required: 'Please enter your area or locality',
                      })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0DA6A6] focus:bg-white transition"
                    />
                    {errors.area && (
                      <p className="mt-1 text-xs font-medium text-[#D52983]">
                        {errors.area.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#102D69] mb-1.5"
                  >
                    Message / Care Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Share preferred timings, patient/elder/baby care notes, or any questions..."
                    {...register('message')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0DA6A6] focus:bg-white transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#102D69] via-[#0D6EFD] to-[#0DA6A6] text-white font-semibold text-base shadow-soft hover:opacity-95 active:scale-[0.99] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </form>

              {submittedUrl && (
                <div className="mt-4 p-4 rounded-2xl bg-teal-50 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-sm text-[#102D69]">
                    <CheckCircle2 className="w-5 h-5 text-[#0DA6A6] shrink-0 mt-0.5" />
                    <span>
                      Enquiry formatted for WhatsApp! If WhatsApp didn&apos;t open
                      automatically, tap the button.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-4 py-2 rounded-xl bg-[#0DA6A6] text-white text-xs font-semibold text-center"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
