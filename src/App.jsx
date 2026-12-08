import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Reviews from './components/Reviews';
import Locations from './components/Locations';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { NAV_LINKS, SITE_CONFIG } from './data/siteData';

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_CONFIG.businessName,
  alternateName: SITE_CONFIG.shortName,
  description: SITE_CONFIG.seo.description,
  url: SITE_CONFIG.siteUrl,
  telephone: [`+91-${SITE_CONFIG.primaryPhone}`, `+91-${SITE_CONFIG.secondaryPhone}`],
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE_CONFIG.city,
    addressRegion: SITE_CONFIG.state,
    postalCode: SITE_CONFIG.postalCode,
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: SITE_CONFIG.city,
  },
  founder: {
    '@type': 'Person',
    name: SITE_CONFIG.ownerName,
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <html lang="en" />
        <title>{SITE_CONFIG.seo.title}</title>
        <meta name="description" content={SITE_CONFIG.seo.description} />
        <link rel="canonical" href={SITE_CONFIG.siteUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={SITE_CONFIG.seo.title} />
        <meta property="og:description" content={SITE_CONFIG.seo.description} />
        <meta property="og:url" content={SITE_CONFIG.siteUrl} />
        <meta property="og:image" content={`${SITE_CONFIG.siteUrl}/images/skv-banner.png`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_CONFIG.seo.title} />
        <meta name="twitter:description" content={SITE_CONFIG.seo.description} />

        <script type="application/ld+json">
          {JSON.stringify(LOCAL_BUSINESS_SCHEMA)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-white">
        <Navbar activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <TrustBar />
          <Services />
          <About />
          <HowItWorks />
          <Testimonials />
          <Reviews />
          <Locations />
          <FAQ />
          <Contact />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
