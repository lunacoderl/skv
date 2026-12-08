export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, params);
  }

  if (import.meta.env.DEV) {
    // Helpful for verifying CTA lead-tracking hooks during local QA
    console.info(`[SKV Track] ${eventName}`, params);
  }
}
