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
    location: 'Available Worldwide',
    logoImage: '/images/logo.png',
    copyrightYear: new Date().getFullYear(),
  },

  hero: {
    headingLine1: 'We Frame Moments.',
    headingLine2: 'We Tell Stories.',
    description:
      'Explore the photography, commercial films, wedding editorials, and visual design projects directed by Ayuv Bastola at AVSR Creative Studio.',
    primaryCta: 'View My Projects',
    secondaryCta: 'Get in Touch',
    backgroundImage: '/images/graphics/avsr_brand_identity.jpg',
    backgroundVideo: '/images/intro-.mp4',
  },

  about: {
    eyebrow: 'About Me',
    title: 'Ayuv Bastola —',
    highlight: 'AVSR Creative Studio.',
    portraitImage: '/images/Ayuv Bastola.jpg',
    portraitAlt: 'Ayuv Bastola — Photographer and Videographer',
    lead:
      'We frame moments. We tell stories—turning fleeting light, movement, and human emotion into visual work that lasts.',
    paragraphs: [
      'I am Ayuv Bastola, founder of AVSR Creative Studio. Across commercial brand campaigns, bridal couture, portrait editorials, and narrative video production, my goal is simple: craft clean, memorable visuals that honor every story.',
    ],
    stats: [
      { id: 'years', label: 'Years Experience', value: 'XX+' },
      { id: 'projects', label: 'Projects Done', value: '15+' },
      { id: 'clients', label: 'Happy Clients', value: 'XX+' },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: 'Have a Story',
    highlight: 'Worth Capturing?',
    description:
      'Interested in collaborating on a commercial film, brand shoot, wedding, or portrait session? Send a message below or connect directly.',
    email: 'ayuvbastola14@gmail.com',
    phone: '0523406989',
    // UAE international format (0523406989 -> 971523406989) for wa.me link
    whatsappNumber: '971523406989',
    whatsappDisplay: '0523406989',
    whatsappDefaultMessage:
      'Hello Ayuv! I viewed your AVSR Creative Studio portfolio and would love to discuss an upcoming project.',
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
