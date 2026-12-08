export const SITE_CONFIG = {
  brand: 'SKV',
  shortName: 'SKV Home Care',
  businessName: 'Sri Krishna Venkateswara Home Care Services',
  ownerName: 'Boddu Manikanta',
  tagline: 'Care that feels like family.',
  subTagline: 'Reliable and compassionate home care for every stage of life.',
  primaryPhone: '9346744686',
  secondaryPhone: '8522998917',
  primaryTel: 'tel:+919346744686',
  secondaryTel: 'tel:+918522998917',
  whatsappNumber: '919346744686',
  city: 'Visakhapatnam',
  state: 'Andhra Pradesh',
  postalCode: '530013',
  locationDisplay: 'Visakhapatnam, Andhra Pradesh – 530013',
  primaryArea: 'Maddilapalem & nearby areas in Visakhapatnam',
  siteUrl: 'https://skvhomecare.in',
  // Replace with your verified Google Business Profile review link before launch
  googleReviewUrl:
    'https://www.google.com/search?q=Sri+Krishna+Venkateswara+Home+Care+Services+Visakhapatnam',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Maddilapalem+Visakhapatnam+Andhra+Pradesh+530013',
  seo: {
    title: 'Home Care Services in Visakhapatnam | SKV Home Care',
    description:
      'Looking for home care services in Visakhapatnam? Contact Sri Krishna Venkateswara Home Care Services for baby care, patient support, cooking, housekeeping and senior citizen care.',
  },
  images: {
    logo: '/images/skv-logo.png',
    heroBg: '/images/hero-bg.png',
    banner: '/images/skv-banner.png',
    cardFront: '/images/skv-bussinessfront.png',
    cardBack: '/images/skv-bussinessback.png',
    contactBg: '/images/contact-bg.png',
  },
};

export function buildWhatsAppUrl(message) {
  const text =
    message ||
    `Hello SKV Home Care Services, I would like to enquire about home care support in Visakhapatnam.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'locations', label: 'Locations' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const TRUST_HIGHLIGHTS = [
  {
    id: 'compassion',
    title: 'Compassionate Care',
    description: 'Warm, respectful home support tailored to your family.',
    gradient: 'from-[#D52983] to-[#f43f5e]',
    softBg: 'bg-pink-50/90 border-pink-200/70',
  },
  {
    id: 'comfort',
    title: 'Comfort of Home',
    description: 'Care delivered in familiar surroundings without stress.',
    gradient: 'from-[#0D6EFD] to-[#102D69]',
    softBg: 'bg-blue-50/90 border-blue-200/70',
  },
  {
    id: 'direct',
    title: 'Direct Coordination',
    description: 'Speak directly with SKV by call or WhatsApp in one tap.',
    gradient: 'from-[#0DA6A6] to-[#22A83A]',
    softBg: 'bg-teal-50/90 border-teal-200/70',
  },
  {
    id: 'vizag',
    title: 'Visakhapatnam Focus',
    description: 'Serving families across Maddilapalem and Vizag areas.',
    gradient: 'from-[#FF7A00] to-[#F4B942]',
    softBg: 'bg-amber-50/90 border-amber-200/70',
  },
];

// Colours directly harmonized with SKV official banner & business card
export const SERVICES = [
  {
    id: 'baby-care',
    emoji: '👶',
    title: 'Baby Care',
    shortLabel: 'Baby Care',
    description: 'Support and care for little ones.',
    detail:
      'Attentive daily support with feeding routines, hygiene, comfort, and gentle supervision at home.',
    image: '/images/services/baby-care.jpg',
    gradient: 'from-[#D52983] to-[#ec4899]',
    pillBg: 'bg-pink-50 text-[#D52983] border-pink-200',
    borderGlow: 'hover:border-[#D52983]/50',
    buttonClass: 'bg-gradient-to-r from-[#D52983] to-[#ec4899] hover:opacity-95',
    whatsappMessage:
      'Hello SKV Home Care Services, I would like to enquire about Baby Care services in Visakhapatnam.',
  },
  {
    id: 'patient-care',
    emoji: '🏥',
    title: 'Patient Care',
    shortLabel: 'Patient Care',
    description: 'Everyday assistance and personal care.',
    detail:
      'Dependable non-clinical assistance at home to help recovering or bedridden family members stay comfortable.',
    image: '/images/services/patient-care.jpg',
    gradient: 'from-[#0D6EFD] to-[#102D69]',
    pillBg: 'bg-blue-50 text-[#0D6EFD] border-blue-200',
    borderGlow: 'hover:border-[#0D6EFD]/50',
    buttonClass: 'bg-gradient-to-r from-[#102D69] to-[#0D6EFD] hover:opacity-95',
    whatsappMessage:
      'Hello SKV Home Care Services, I would like to enquire about Patient Care services in Visakhapatnam.',
  },
  {
    id: 'patient-supporting',
    emoji: '🤝',
    title: 'Patient Supporting',
    shortLabel: 'Patient Supporting',
    description: 'Helping with everyday patient needs.',
    detail:
      'Mobility assistance, meal reminders, companionship, and day-to-day support for patients at home.',
    image: '/images/services/patient-supporting.jpg',
    gradient: 'from-[#7C3AED] to-[#9333ea]',
    pillBg: 'bg-purple-50 text-[#7C3AED] border-purple-200',
    borderGlow: 'hover:border-[#7C3AED]/50',
    buttonClass: 'bg-gradient-to-r from-[#7C3AED] to-[#9333ea] hover:opacity-95',
    whatsappMessage:
      'Hello SKV Home Care Services, I would like to enquire about Patient Supporting services in Visakhapatnam.',
  },
  {
    id: 'cooking',
    emoji: '🍲',
    title: 'Cooking',
    shortLabel: 'Cooking',
    description: 'Homemade meal preparation assistance.',
    detail:
      'Fresh, hygienic home-style meal preparation tailored to your household preferences and daily routine.',
    image: '/images/services/cooking.jpg',
    gradient: 'from-[#FF7A00] to-[#F4B942]',
    pillBg: 'bg-orange-50 text-[#FF7A00] border-orange-200',
    borderGlow: 'hover:border-[#FF7A00]/50',
    buttonClass: 'bg-gradient-to-r from-[#FF7A00] to-[#ea580c] hover:opacity-95',
    whatsappMessage:
      'Hello SKV Home Care Services, I would like to enquire about Cooking assistance in Visakhapatnam.',
  },
  {
    id: 'home-keeping',
    emoji: '🧹',
    title: 'Home Keeping',
    shortLabel: 'Home Keeping',
    description: 'Keeping your home neat and organised.',
    detail:
      'Consistent day-to-day household upkeep so your family enjoys a clean, calm, and well-ordered home.',
    image: '/images/services/home-keeping.jpg',
    gradient: 'from-[#22A83A] to-[#16a34a]',
    pillBg: 'bg-green-50 text-[#22A83A] border-green-200',
    borderGlow: 'hover:border-[#22A83A]/50',
    buttonClass: 'bg-gradient-to-r from-[#22A83A] to-[#16a34a] hover:opacity-95',
    whatsappMessage:
      'Hello SKV Home Care Services, I would like to enquire about Home Keeping services in Visakhapatnam.',
  },
  {
    id: 'senior-citizen-care',
    emoji: '👵',
    title: 'Senior Citizen Care',
    shortLabel: 'Senior Care',
    description: 'Compassionate everyday support for elders.',
    detail:
      'Patient, dignified companionship and daily living assistance so elders feel safe, valued, and cared for.',
    image: '/images/services/senior-citizen-care.jpg',
    gradient: 'from-[#0DA6A6] to-[#0891b2]',
    pillBg: 'bg-teal-50 text-[#0DA6A6] border-teal-200',
    borderGlow: 'hover:border-[#0DA6A6]/50',
    buttonClass: 'bg-gradient-to-r from-[#0DA6A6] to-[#0891b2] hover:opacity-95',
    whatsappMessage:
      'Hello SKV Home Care Services, I would like to enquire about Senior Citizen Care services in Visakhapatnam.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    emoji: '📞',
    title: 'Contact SKV',
    description: 'Call or WhatsApp and explain the type of care required.',
    accent: 'from-[#D52983] to-[#FF7A00]',
  },
  {
    step: '02',
    emoji: '💬',
    title: 'Discuss Your Requirements',
    description: 'Share your location, service requirements and preferred schedule.',
    accent: 'from-[#0DA6A6] to-[#22A83A]',
  },
  {
    step: '03',
    emoji: '🏡',
    title: 'Confirm Home Care',
    description: 'Discuss caregiver availability, service details and charges directly with SKV.',
    accent: 'from-[#F4B942] to-[#FF7A00]',
  },
];

export const TESTIMONIALS = [];

export const SERVICE_AREAS = [
  {
    name: 'Maddilapalem',
    tag: 'Primary Hub',
    note: 'Core Visakhapatnam coordination area (PIN 530013).',
  },
  {
    name: 'Visakhapatnam City & Nearby Areas',
    tag: 'Confirm on Call',
    note: 'Contact SKV directly to confirm caregiver availability for your exact locality.',
  },
];

export const FAQS = [
  {
    question: 'What home-care services does SKV provide?',
    answer:
      'Sri Krishna Venkateswara Home Care Services offers six core home-support services: Baby Care, Patient Care, Patient Supporting, Cooking, Home Keeping, and Senior Citizen Care.',
  },
  {
    question: 'Do you provide baby-care assistance?',
    answer:
      'Yes. We provide dependable home-based Baby Care assistance to support families with daily care and routines for little ones. Call or WhatsApp us to discuss your family’s exact needs.',
  },
  {
    question: 'Can I request patient-care support at home?',
    answer:
      'Yes. We provide both Patient Care and Patient Supporting assistance at home for everyday personal care, mobility help, and routine comfort. Please note we coordinate non-clinical home care support—discuss your specific requirements with us directly.',
  },
  {
    question: 'Do you offer senior citizen care?',
    answer:
      'Yes. Senior Citizen Care is one of our primary services, focused on respectful companionship, daily living assistance, and comfortable support for elders at home.',
  },
  {
    question: 'Which locations in Visakhapatnam do you serve?',
    answer:
      'We are based in Visakhapatnam (Maddilapalem, Andhra Pradesh – 530013) and serve families across Visakhapatnam and nearby areas. Share your exact locality on WhatsApp or call us so we can confirm availability for your area.',
  },
  {
    question: 'How can I arrange a caregiver?',
    answer:
      'Simply call 9346744686 / 8522998917 or send a WhatsApp message with your required service, locality, and preferred schedule. We will discuss caregiver availability and arrange support directly with you.',
  },
  {
    question: 'How are service charges calculated?',
    answer:
      'Service charges depend on the type of care, duration, and household requirements. Charges are discussed transparently and confirmed directly with SKV when you call or message on WhatsApp.',
  },
  {
    question: 'How can I contact SKV?',
    answer:
      'You can tap Call Now (9346744686 or 8522998917), start a WhatsApp chat in one tap, or fill out the quick enquiry form in the Contact section—it opens directly in WhatsApp.',
  },
  {
    question: 'What are your service timings?',
    answer:
      'Care schedules and shift timings vary based on your requirement (daytime, part-time, or extended support). Please call or WhatsApp SKV to confirm current schedule availability.',
  },
  {
    question: 'Can I discuss my specific requirements on WhatsApp?',
    answer:
      'Yes! Every service card and the contact form link straight to WhatsApp with your selected service pre-filled so you can easily share your family’s specific care needs.',
  },
];
