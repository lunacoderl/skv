import { ExternalLink, MessageSquareHeart, Star } from 'lucide-react';
import { SITE_CONFIG, TESTIMONIALS, buildWhatsAppUrl } from '../data/siteData';
import { trackEvent } from '../utils/analytics';

export default function Reviews() {
  const hasGenuineRatings = TESTIMONIALS.some((t) => typeof t.rating === 'number');

  return (
    <section id="reviews" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#F2F7FC] via-white to-[#E6F4F4]/60 border border-slate-100 p-6 sm:p-10 shadow-card">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[#102D69] text-xs font-bold uppercase tracking-wider border border-slate-200">
                Customer Reviews
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-[#102D69]">
                Genuine Reviews &amp; Community Trust
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                We believe trust is earned through honest service. Have you used
                Sri Krishna Venkateswara Home Care Services in Visakhapatnam?
                Share a review to help other local families choose with
                confidence.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('review_click', { source: 'google_review_cta' })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#102D69] text-white font-semibold text-sm sm:text-base hover:bg-[#0c2354] transition shadow-soft"
                >
                  <Star className="w-4 h-4 text-[#F4B942] fill-[#F4B942]" />
                  <span>Write a Review</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello SKV Home Care Services, I would like to share a review of your service.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('review_click', { source: 'whatsapp_review_cta' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white text-[#102D69] border border-slate-200 font-semibold text-sm sm:text-base hover:border-[#0DA6A6] transition"
                >
                  <MessageSquareHeart className="w-4 h-4 text-[#D52983]" />
                  <span>Send Feedback on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0DA6A6]">
                  Google Reviews &amp; Ratings
                </p>

                {hasGenuineRatings ? (
                  <div className="mt-3">
                    <p className="font-heading text-2xl font-bold text-[#102D69]">
                      Verified Client Ratings
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Based on approved family feedback.
                    </p>
                  </div>
                ) : (
                  <div className="mt-3">
                    <p className="font-heading text-lg font-bold text-[#102D69]">
                      Be the First to Review SKV Online
                    </p>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      We never display invented ratings or AI-written reviews.
                      Genuine customer feedback and Google ratings will appear
                      here as clients submit them.
                    </p>
                  </div>
                )}

                <a
                  href={SITE_CONFIG.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('review_click', { source: 'reviews_card_link' })
                  }
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0DA6A6] hover:underline"
                >
                  <span>View SKV on Google</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
