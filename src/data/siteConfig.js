/**
 * ============================================================================
 * CENTRALIZED BRAND & SITE CONFIGURATION — AYUV BASTOLA / AVSR STUDIO
 * ============================================================================
 */

export const SITE_CONFIG = {
  brand: {
    name: 'AVSR',
    subtitle: 'CREATIVE STUDIO',
    ownerName: 'Ayuv Bastola',
    role: 'Photographer, Videographer & Visual Director',
    location: 'UAE • Available Worldwide',
    logoImage: '/images/logo.png',
    copyrightYear: new Date().getFullYear(),
  },

  hero: {
    headingLine1: 'We Frame Moments.',
    headingLine2: 'We Tell Stories.',
    description:
      'Explore the photography shoots, commercial brand films, wedding editorials, and creative design projects completed by Ayuv Bastola at AVSR Creative Studio.',
    primaryCta: 'Explore Projects',
    secondaryCta: 'Contact Me',
    backgroundImage: '/images/graphics/avsr_brand_identity.jpg',
    backgroundVideo: '/images/intro-.mp4',
  },

  about: {
    eyebrow: 'About Me & My Work',
    portraitImage: '/images/Ayuv Bastola.jpg',
    portraitAlt: 'Ayuv Bastola — Photographer and Videographer',
    lead:
      'We frame moments. We tell stories—turning light, movement, and emotion into visual work that lasts.',
    paragraphs: [
      'I am Ayuv Bastola, founder of AVSR Creative Studio. Below is a curated collection of my completed commercial films, bridal & wedding shoots, fashion editorials, and visual branding projects.',
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: 'Have a Project',
    highlight: 'In Mind?',
    description:
      'Want to collaborate on a commercial film, brand shoot, wedding, or portrait session? Reach out directly via WhatsApp, phone, email, or the quick form.',
    email: 'ayuvbastola14@gmail.com',
    phone: '0523406989',
    // UAE international format (0523406989 -> 971523406989) for wa.me link
    whatsappNumber: '971523406989',
    whatsappDisplay: '0523406989',
    whatsappDefaultMessage:
      'Hello Ayuv! I viewed your AVSR Creative Studio projects and would love to discuss an upcoming shoot.',
    studioCardPdf: '/images/AVSR card.pdf',
    socials: [
      { name: 'Instagram', href: 'https://instagram.com', handle: '@avsr.creative' },
      { name: 'YouTube', href: 'https://youtube.com', handle: 'AVSR Vision' },
      { name: 'Facebook', href: 'https://facebook.com', handle: 'AVSR Creative Studio' },
      { name: 'TikTok', href: 'https://tiktok.com', handle: '@avsr.visuals' },
    ],
  },

  navLinks: [
    { label: 'About', target: 'home' },
    { label: 'Projects', target: 'projects' },
    { label: 'Contact', target: 'contact' },
  ],
}
