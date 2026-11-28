/**
 * ============================================================================
 * CENTRALIZED PROJECTS DATA — USING REAL ASSETS FROM /public/images/
 * ============================================================================
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Video Production',
  'Wedding & Bridal',
  'Fashion & Portraits',
  'Brand & Graphics',
]

export const PROJECTS = [
  {
    id: 'proj-gold-sapana',
    slug: 'gold-sapana-jewellery-film',
    title: 'Gold Sapana Jewellery',
    category: 'Video Production',
    year: '2026',
    client: 'Gold Sapana Jewellery',
    location: 'Commercial Studio',
    gear: 'Cinema Video Production',
    hasVideo: true,
    videoUrl: '/images/Gold sapana Jewellery.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Luxury jewellery commercial film highlighting intricate gold craftsmanship, bridal elegance, and warm studio lighting.',
    overview:
      'Directed and produced a commercial showcase for Gold Sapana Jewellery designed to bring out the sparkle, heritage detailing, and refined poise of every piece.',
    approach:
      'Combined close-up movement, warm golden highlights, and deliberate editorial pacing to create an inviting luxury brand film.',
    gallery: ['/images/pic13.PNG', '/images/pic8.PNG'],
  },
  {
    id: 'proj-al-qaseem',
    slug: 'al-qaseem-brand-film',
    title: 'Al Qaseem — Brand Film',
    category: 'Video Production',
    year: '2026',
    client: 'Al Qaseem',
    location: 'Commercial Production',
    gear: '4K Cinema Edit',
    hasVideo: true,
    videoUrl: '/images/al qaseem new.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Dynamic brand video production crafted for Al Qaseem with crisp rhythm, clean framing, and modern visual storytelling.',
    overview:
      'Full video production and post-production edit for Al Qaseem, tailored for digital brand presentation and audience engagement.',
    approach:
      'Focused on crisp visual transitions, balanced color grading, and story-first sequencing.',
    gallery: [],
  },
  {
    id: 'proj-starmomo',
    slug: 'star-momo-commercial',
    title: 'Star Momo — Brand Video',
    category: 'Video Production',
    year: '2026',
    client: 'Star Momo',
    location: 'On-Location Shoot',
    gear: 'Commercial Video Rig',
    hasVideo: true,
    videoUrl: '/images/STARMOMO VIDEO 2.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Energetic hospitality and culinary brand video highlighting texture, atmosphere, and appetizing storytelling.',
    overview:
      'Produced a high-energy promotional video for Star Momo built to capture attention across social and digital campaigns.',
    approach:
      'Paired tight detail shots with rhythmic cuts and vibrant, appetizing color tones.',
    gallery: [],
  },
  {
    id: 'proj-hiya-awareness',
    slug: 'hiya-breast-cancer-awareness',
    title: 'Hiya — Awareness Film',
    category: 'Video Production',
    year: '2026',
    client: 'Hiya Awareness Campaign',
    location: 'Documentary & Narrative',
    gear: 'Cinema Documentary Production',
    hasVideo: true,
    videoUrl: '/images/hiya breast cancer video.mp4',
    hoverPreview: false,
    coverImage: '',
    shortDescription:
      'Heartfelt breast cancer awareness video project centered on empathy, human resilience, and meaningful storytelling.',
    overview:
      'A purpose-driven visual narrative created for Hiya to spread awareness through authentic emotion and clear storytelling.',
    approach:
      'Kept lighting and framing intimate and respectful so the message and human presence remained at the center of every scene.',
    gallery: [],
  },
  {
    id: 'proj-royal-bridal',
    slug: 'royal-bridal-couture-portraits',
    title: 'Royal Bridal & Couture Series',
    category: 'Wedding & Bridal',
    year: '2026',
    client: 'Bridal Editorial',
    location: 'Studio & Heritage Suite',
    gear: 'Portrait Prime Lens • Soft Studio Light',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/pic8.PNG',
    shortDescription:
      'Traditional crimson and emerald bridal portraits alongside pearl couture styling captured with fine-art studio precision.',
    overview:
      'A curated bridal portrait collection celebrating traditional South Asian bridal artistry, intricate jewelry, and modern couture silhouettes.',
    approach:
      'Used controlled softbox illumination and rich tonal depth to preserve every shimmer of embroidery, mehndi, and expression.',
    gallery: ['/images/pic8.PNG', '/images/pic13.PNG', '/images/pic14.PNG'],
  },
  {
    id: 'proj-sapphire-reception',
    slug: 'sapphire-lehenga-reception',
    title: 'Sapphire Lehenga Reception',
    category: 'Wedding & Bridal',
    year: '2026',
    client: 'Wedding Portrait Commission',
    location: 'Grand Hall',
    gear: '85mm Prime • Architectural Framing',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/pic10.jpeg',
    shortDescription:
      'Graceful indoor bridal reception portraits highlighting sparkling powder-blue couture and candid movement.',
    overview:
      'Captured timeless indoor reception portraits emphasizing poise, flowing fabric motion, and architectural interior lines.',
    approach:
      'Balanced warm ambient venue chandeliers with clean key light to make the sequined gown stand out effortlessly.',
    gallery: ['/images/pic10.jpeg', '/images/pic12.jpeg'],
  },
  {
    id: 'proj-verdant-couple',
    slug: 'verdant-meadows-couple-story',
    title: 'Verdant Meadows Couple Story',
    category: 'Wedding & Bridal',
    year: '2025',
    client: 'Pre-Wedding Session',
    location: 'Botanical Gardens',
    gear: '50mm f/1.4 • Natural Backlight',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/pic9.jpeg',
    shortDescription:
      'Sun-drenched outdoor couple and pre-wedding portrait series framed by soft green foliage and warm afternoon light.',
    overview:
      'An unposed, romantic outdoor pre-wedding session celebrating quiet connection in soft natural light.',
    approach:
      'Used shallow depth of field and golden rim light through leaves to create a dreamy, painterly foreground.',
    gallery: ['/images/pic9.jpeg', '/images/pic11.jpeg'],
  },
  {
    id: 'proj-urban-editorial',
    slug: 'urban-architectural-fashion-editorial',
    title: 'Urban Architectural Editorial',
    category: 'Fashion & Portraits',
    year: '2026',
    client: 'Fashion Lookbook',
    location: 'City Heritage Facades',
    gear: 'Editorial Stills • Natural & Sunlit',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/pic15.jpeg',
    shortDescription:
      'High-fashion lookbook blending tailored outerwear, warm golden-hour flare, and classic stone architecture.',
    overview:
      'A multi-look editorial fashion project spanning ivory suiting, emerald trench coats, terracotta capes, and sunlit rooftop silhouettes.',
    approach:
      'Paired clean architectural backdrops with expressive posing and warm natural flare for magazine-grade versatility.',
    gallery: [
      '/images/pic15.jpeg',
      '/images/pic 16.jpeg',
      '/images/pic 17.jpeg',
      '/images/pic 18.jpeg',
    ],
  },
  {
    id: 'proj-fitness-campaign',
    slug: 'stronger-than-yesterday-fitness',
    title: 'Stronger Than Yesterday',
    category: 'Fashion & Portraits',
    year: '2026',
    client: 'Activewear & Gym Editorial',
    location: 'Athletic Training Studio',
    gear: 'Full-Frame Editorial + Neon Ambient',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/pic1.PNG',
    shortDescription:
      'Seven-frame athletic fashion and fitness portrait shoot powered by dramatic red-track contrast and ring-light energy.',
    overview:
      'An energetic activewear campaign balancing confident athletic posing with moody neon gym ambiance.',
    approach:
      'Used wide-to-medium framing down the red sprint track to lead the viewer’s eye directly to the subject.',
    gallery: [
      '/images/pic1.PNG',
      '/images/pic2.PNG',
      '/images/pic3.PNG',
      '/images/pic4.PNG',
      '/images/pic5.PNG',
      '/images/pic6.PNG',
      '/images/pic7.jpeg',
    ],
  },
  {
    id: 'proj-character-portraits',
    slug: 'natural-character-portraits',
    title: 'Natural & Lifestyle Portraits',
    category: 'Fashion & Portraits',
    year: '2025',
    client: 'Portrait Commissions',
    location: 'Outdoors & Cafe Interiors',
    gear: 'Portrait Prime Optics',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/Rohan Higman.jpeg',
    shortDescription:
      'Authentic, candid individual portraits captured across forest textures, sunlit gardens, and warm cafe light.',
    overview:
      'A collection of personal and lifestyle portraits focused on relaxed personality and genuine expression.',
    approach:
      'Relied on natural environments and conversational direction to capture approachable, sharp character studies.',
    gallery: ['/images/Rohan Higman.jpeg', '/images/Sabin.jpg', '/images/Brasad.jpg'],
  },
  {
    id: 'proj-cricket-reel',
    slug: 'cricket-sports-action-reel',
    title: 'Cricket Action & Sports Reel',
    category: 'Video Production',
    year: '2026',
    client: 'Sports Highlight Edit',
    location: 'Cricket Ground',
    gear: 'High-Speed Motion Capture',
    hasVideo: true,
    videoUrl: '/images/cricket.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Fast-paced cricket sports reel capturing match intensity, motion timing, and dynamic sound-driven cuts.',
    overview:
      'Created a punchy sports edit spotlighting on-field energy, key plays, and rapid visual momentum.',
    approach:
      'Synchronized impact frames with crisp audio pacing to deliver maximum energy in a compact reel.',
    gallery: [],
  },
  {
    id: 'proj-mix-reels',
    slug: 'avsr-mix-and-showreel-edits',
    title: 'Studio Showreel & Mix Edits',
    category: 'Video Production',
    year: '2026',
    client: 'AVSR Creative Studio',
    location: 'Multiple Locations',
    gear: 'Multi-Camera Production & Grade',
    hasVideo: true,
    videoUrl: '/images/intro-.mp4',
    videos: [
      { label: 'Studio Intro Reel', src: '/images/intro-.mp4' },
      { label: 'A_MIX Edit', src: '/images/A_MIX.mp4' },
      { label: 'C_mix Edit', src: '/images/C_mix.mp4' },
      { label: 'Clip 5914', src: '/images/IMG_5914.MP4' },
      { label: 'Clip 6211', src: '/images/IMG_6211.MP4' },
      { label: 'Clip 7004 (MOV)', src: '/images/IMG_7004.MOV' },
    ],
    hoverPreview: true,
    coverImage: '/images/graphics/avsr_brand_identity.jpg',
    shortDescription:
      'Curated reel compilation featuring AVSR studio intro, A_MIX, C_mix, and raw field motion cuts.',
    overview:
      'A multi-clip video collection bringing together studio intro reels, experimental mix edits, and behind-the-scenes motion sequences.',
    approach:
      'Switch between clips inside the project player to inspect pacing, color grading, and camera movement across shoots.',
    gallery: ['/images/graphics/avsr_brand_identity.jpg', '/images/Ayuv Bastola.jpg'],
  },
  {
    id: 'proj-paru-new1',
    slug: 'long-form-feature-and-event-films',
    title: 'Paru IV & Feature Film Cuts',
    category: 'Video Production',
    year: '2026',
    client: 'Feature & Event Films',
    location: 'Full-Length Productions',
    gear: 'Full Master Delivery',
    hasVideo: true,
    videoUrl: '/images/Paru iv final.mp4',
    videos: [
      { label: 'Paru IV Final Cut', src: '/images/Paru iv final.mp4' },
      { label: 'New 1 Master Cut', src: '/images/new 1.mp4' },
    ],
    hoverPreview: false,
    coverImage: '/images/graphics/silent_ridge_poster.jpg',
    shortDescription:
      'Full-length feature edits including Paru IV Final and New 1 master cuts ready for screening.',
    overview:
      'Long-form video storytelling projects uniting complete event narratives, dialogue, and cinematic music beds.',
    approach:
      'Structured into cohesive narrative acts with polished transitions and consistent color continuity.',
    gallery: ['/images/graphics/silent_ridge_poster.jpg'],
  },
  {
    id: 'proj-avsr-branding',
    slug: 'avsr-brand-identity-and-key-art',
    title: 'AVSR Brand Identity & Visual Art',
    category: 'Brand & Graphics',
    year: '2026',
    client: 'AVSR Vision Studio',
    location: 'Brand & Print Design',
    gear: 'Identity, Poster & 3D Graphics',
    hasVideo: false,
    videoUrl: '',
    coverImage: '/images/graphics/avsr_brand_identity.jpg',
    shortDescription:
      'Gold-foil AVSR Vision stationery, studio emblem, indie film poster for The Silent Ridge, and 3D kinetic ribbon artwork.',
    overview:
      'Visual identity and graphic design deliverables crafted for AVSR Creative Studio, uniting luxury print collateral, cinema posters, and 3D abstract motion art.',
    approach:
      'Built around deep obsidian blacks, metallic champagne gold, and bold editorial typography.',
    gallery: [
      '/images/graphics/avsr_brand_identity.jpg',
      '/images/graphics/silent_ridge_poster.jpg',
      '/images/graphics/kinetic_ribbons_3d.jpg',
      '/images/AVSR Creative Studio Logo-2.png',
    ],
  },
]

export const INQUIRY_PROJECT_TYPES = [
  'Commercial / Brand Video',
  'Wedding & Bridal Shoot',
  'Portrait / Fashion Editorial',
  'Event Video & Photography',
  'Pre-Wedding Story',
  'Brand Identity & Graphics',
  'Other Creative Project',
]
