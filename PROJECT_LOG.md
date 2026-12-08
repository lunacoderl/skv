# SKV Home Care Services — Project Change Log

**Project Folder:** `skv-home-care`
**Date:** 2026-12-08
**Owner / Contact:** Boddu Manikanta (Sri Krishna Venkateswara Home Care Services)

---

## Created Files

### Root & Configuration
- `package.json` — React 18, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React, React Helmet Async, React Hook Form
- `vite.config.js` — Vite React configuration
- `tailwind.config.js` — Brand color tokens (`#102D69`, `#0DA6A6`, `#D52983`, `#F4B942`), `Poppins` + `Inter` fonts, soft shadows
- `postcss.config.js` — PostCSS Tailwind + Autoprefixer setup
- `index.html` — Base HTML5 entry with Google Fonts (`Poppins`, `Inter`) and SEO meta tags
- `PROJECT_LOG.md` — Persistent project change record

## Verification Log
- `npm install`: 0 vulnerabilities, 140 packages installed.
- `npm run build`: Passed (`vite build` produced `dist/index.html`, CSS, and JS bundles cleanly).
- Preview server (`http://127.0.0.1:4173/`): Root HTML, `/robots.txt`, and `/sitemap.xml` verified returning HTTP 200.
- Headless/Chrome DevTools browser check: Not connected (`DevToolsActivePort` not found on host).

---

## Update Log — Colourful Brand Upgrade, Provided Images, Service Photos & Deployment Config (2026-12-08)

### Created Files
- `.gitignore` — Excludes `node_modules`, `dist`, `.env*`, logs, and editor/OS temp files
- `vercel.json` — Vercel Vite build config, immutable caching headers for `/images/*`, and SPA rewrites
- `public/images/services/baby-care.jpg` — Service photo sourced from Pexels (optimized to 1200x1800, 182.9 KB)
- `public/images/services/patient-care.jpg` — Service photo sourced from web (`1672x941`, 134.6 KB)
- `public/images/services/patient-supporting.jpg` — Service photo sourced from web (`626x418`, 78 KB)
- `public/images/services/cooking.jpg` — Service photo sourced from web (`1680x945`, 198.8 KB)
- `public/images/services/home-keeping.jpg` — Service photo sourced from web (`626x388`, 54.7 KB)
- `public/images/services/senior-citizen-care.jpg` — Service photo sourced from web (`417x626`, 79.9 KB)

### Updated Files
- `tailwind.config.js` & `src/index.css` — Added brand rainbow accent bar and expanded multi-color palette (`#102D69`, `#0D6EFD`, `#0DA6A6`, `#D52983`, `#7C3AED`, `#FF7A00`, `#F4B942`, `#22A83A`)
- `index.html` & `src/App.jsx` — Pointed favicon to `/images/skv-logo.png` and `og:image` to `/images/skv-banner.png`
- `src/data/siteData.js` — Mapped all 6 provided PNGs and 6 service photo paths with banner-matched service color themes
- `src/components/BrandLogo.jsx` — Wired `/images/skv-logo.png` uncropped (`object-contain`)
- `src/components/Navbar.jsx` — Added rainbow top brand strip, gradient active indicators, and WhatsApp + Call desktop buttons
- `src/components/Hero.jsx` — Built dynamic animated Hero with ambient gradient orbs, interactive 2-slide showcase (`/images/hero-bg.png` & `/images/skv-banner.png` rendered uncropped with `object-contain`), colourful service pills, and quick Call/WhatsApp bar
- `src/components/TrustBar.jsx` — Upgraded to colourful gradient icon tiles
- `src/components/Services.jsx` — Added uncropped service photos (`object-contain`), colour-coded top ribbons, and gradient `Enquire Now` WhatsApp buttons
- `src/components/About.jsx` — Added interactive Front/Back official business card viewer (`/images/skv-bussinessfront.png` & `/images/skv-bussinessback.png`) uncropped at `16:9`
- `src/components/HowItWorks.jsx` — Enhanced gradient backdrop and colourful step icon tiles
- `src/components/Contact.jsx` — Featured `/images/contact-bg.png` uncropped as the section visual header banner with colourful phone & form accents
- `src/components/FloatingActions.jsx` — Upgraded desktop rail and mobile bottom bar with vibrant gradients

### Deleted Files
- `src/components/MediaSlot.jsx` — Removed unused fallback-only component after wiring real provided images
- `public/images/README.md` — Removed obsolete placeholder guide

---

## Update Log — GitHub Publish Setup (2026-12-08)
- Created `README.md` (`# skv` project overview and run instructions)
- Initialized Git repository (`main`), added remote `origin` (`https://github.com/lunacoderl/skv.git`), committed 44 files (`6e7c2fb`), and pushed `main` (`origin/main` tracking configured).

### Public Assets & SEO
- `public/robots.txt` — Search crawler allow rules and sitemap pointer
- `public/sitemap.xml` — Single-page sitemap entry
- `public/images/README.md` — Drop-in guide for `logo.png`, `favicon.png`, `hero-care.jpg`, `about-care.jpg`, `og-cover.jpg`

### Source (`src/`)
- `src/index.css` — Tailwind directives, font defaults, smooth scroll, section anchor offsets, soft mesh background
- `src/main.jsx` — React root wrapped with `HelmetProvider`
- `src/App.jsx` — Main single-page composition, `IntersectionObserver` active section tracking, `MotionConfig reducedMotion="user"`, Helmet SEO & `LocalBusiness` JSON-LD
- `src/utils/analytics.js` — Lead-tracking event helper (`call_click`, `whatsapp_click`, `service_enquiry`, `contact_submit`, `review_click`, `location_click`)
- `src/data/siteData.js` — Centralized brand config, 6 services with pre-filled WhatsApp URLs, 3-step workflow, 10 FAQs, Visakhapatnam areas, verified-only `TESTIMONIALS` array

### Components (`src/components/`)
- `BrandLogo.jsx` — Renders `/logo.png` with graceful typographic `SKV` fallback badge if file is not added yet
- `MediaSlot.jsx` — Renders user-supplied photos (`/images/hero-care.jpg`, `/images/about-care.jpg`) with styled branded fallback cards
- `Navbar.jsx` — Sticky header, active section indicator, desktop links, mobile Call button & slide-down hamburger menu
- `Hero.jsx` — Main headline, Visakhapatnam lead copy, Call/WhatsApp/Explore CTAs, service highlight strip, hero media card
- `TrustBar.jsx` — Four trust indicator cards
- `Services.jsx` — Six service cards (`Baby Care`, `Patient Care`, `Patient Supporting`, `Cooking`, `Home Keeping`, `Senior Citizen Care`) with pre-filled WhatsApp `Enquire Now` CTAs
- `About.jsx` — Business story, values checklist, WhatsApp & Call CTAs, about media card
- `HowItWorks.jsx` — Three-step enquiry flow (`Contact SKV`, `Discuss Your Requirements`, `Confirm Home Care`)
- `Testimonials.jsx` — Carousel rendering real client testimonials when added, or authentic feedback-invitation slides (no fabricated reviews)
- `Reviews.jsx` — Dedicated review section with Google review link & WhatsApp feedback CTA (no fake star ratings)
- `Locations.jsx` — Visakhapatnam / Maddilapalem coverage details without unconfirmed address pins
- `FAQ.jsx` — Animated 10-question accordion
- `Contact.jsx` — Phone numbers (`9346744686`, `8522998917`), Visakhapatnam location (`530013`), and validated React Hook Form submitting directly to WhatsApp
- `Footer.jsx` — Brand summary, quick links, 6 services, contact info, Copyright & Privacy Policy modal
- `FloatingActions.jsx` — Desktop right-side vertical rail + Mobile fixed bottom action bar (`Call Now` & `WhatsApp`)
- `ScrollToTop.jsx` — Scroll-triggered back-to-top button
