/**
 * ============================================================================
 * CENTRALIZED PROJECTS DATA — ALL REAL ASSETS FROM /public/images/
 * ============================================================================
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Photography',
  'Video',
  'Motion Graphics',
]

export const PROJECTS = [
  // --- BLOCK A (Desktop: 1+1+2 = 4 | Mobile: 1+1, 2) ---
  {
    id: 'proj-royal-bridal',
    slug: 'royal-bridal-couture-portraits',
    title: 'Royal Bridal Portrait',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Bridal Editorial',
    location: 'Studio & Heritage Suite',
    gear: 'Portrait Prime Lens • Soft Studio Light',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic8.PNG',
    shortDescription:
      'Traditional crimson and gold bridal portrait captured with fine-art studio precision.',
    overview:
      'A curated bridal portrait collection celebrating traditional South Asian bridal artistry, intricate jewelry, and warm expressive lighting.',
    approach:
      'Used controlled softbox illumination and rich tonal depth to preserve every shimmer of embroidery, mehndi, and expression.',
    gallery: ['/images/pic8.PNG', '/images/pic13.PNG', '/images/pic14.PNG'],
  },
  {
    id: 'proj-urban-editorial',
    slug: 'urban-architectural-fashion-editorial',
    title: 'Urban Architectural Editorial',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Fashion Lookbook',
    location: 'City Heritage Facades',
    gear: 'Editorial Stills • Natural Light',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic15.jpeg',
    shortDescription:
      'High-fashion ivory suiting and tailored editorial lookbook framed on historic interiors.',
    overview:
      'A multi-look editorial fashion project spanning ivory suiting, emerald trench coats, terracotta capes, and sunlit rooftop silhouettes.',
    approach:
      'Paired clean architectural backdrops with expressive posing and natural window light.',
    gallery: [
      '/images/pic15.jpeg',
      '/images/pic 16.jpeg',
      '/images/pic 17.jpeg',
      '/images/pic 18.jpeg',
    ],
  },
  {
    id: 'proj-gold-sapana',
    slug: 'gold-sapana-jewellery-film',
    title: 'Gold Sapana Jewellery',
    category: 'Video',
    tileLabel: 'COMMERCIAL VIDEO',
    year: '2026',
    client: 'Gold Sapana Jewellery',
    location: 'Commercial Studio',
    gear: 'Cinema Video Production',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/Gold sapana Jewellery.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Luxury jewellery commercial film highlighting intricate gold craftsmanship and warm studio lighting.',
    overview:
      'Directed and produced a commercial showcase for Gold Sapana Jewellery designed to bring out the sparkle, heritage detailing, and refined poise of every piece.',
    approach:
      'Combined close-up movement, warm golden highlights, and deliberate editorial pacing.',
    gallery: ['/images/pic13.PNG', '/images/pic8.PNG'],
  },

  // --- BLOCK B (Desktop: 1+1+1+1 = 4 | Mobile: 1+1, 1+1) ---
  {
    id: 'proj-kinetic-3d',
    slug: 'kinetic-ribbons-3d-motion',
    title: 'Kinetic Ribbons — 3D Visuals',
    category: 'Motion Graphics',
    tileLabel: 'MOTION GRAPHICS & 3D',
    year: '2026',
    client: 'AVSR Motion Lab',
    location: '3D Visual Studio',
    gear: '3D Render & Motion Design',
    hasVideo: false,
    bentoWide: false,
    isLoop: true,
    videoUrl: '',
    coverImage: '/images/graphics/kinetic_ribbons_3d.jpg',
    shortDescription:
      'Seamless 3D metallic ribbon artwork crafted with iridescent lighting and gold light trails.',
    overview:
      'Experimental 3D motion graphics visual built for title sequences, brand backdrops, and social loop reels.',
    approach:
      'Focused on fluid chrome geometry, dark-space contrast, and warm golden rim highlights.',
    gallery: [
      '/images/graphics/kinetic_ribbons_3d.jpg',
      '/images/graphics/avsr_brand_identity.jpg',
    ],
  },
  {
    id: 'proj-bridal-emerald',
    slug: 'emerald-and-pearl-bridal-couture',
    title: 'Emerald Bridal Couture',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Couture Portrait Shoot',
    location: 'Fine-Art Studio',
    gear: '85mm Prime • Studio Softbox',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic13.PNG',
    shortDescription:
      'Regal pastel-and-emerald bridal jewelry portrait sculpted against a dark backdrop.',
    overview:
      'Studio portrait session focused on intricate bridal jewelry, delicate veil textures, and expressive lighting.',
    approach:
      'Sculpted soft key light against dark textured studio backdrops for timeless editorial depth.',
    gallery: ['/images/pic13.PNG', '/images/pic14.PNG'],
  },
  {
    id: 'proj-pearl-couture',
    slug: 'pearl-headpiece-couture',
    title: 'Pearl Couture Portrait',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Bridal & Beauty Editorial',
    location: 'Studio A',
    gear: '85mm Prime • Beauty Key Light',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic14.PNG',
    shortDescription:
      'Luminous pearl headpiece and beaded gown portrait set against a charcoal seamless studio backdrop.',
    overview:
      'High-fashion bridal beauty close-up highlighting intricate pearl detailing and luminous skin highlights.',
    approach:
      'Paired crisp specular beauty lighting with clean charcoal negative space.',
    gallery: ['/images/pic14.PNG', '/images/pic13.PNG'],
  },
  {
    id: 'proj-avsr-branding',
    slug: 'avsr-brand-identity-and-key-art',
    title: 'AVSR Brand Identity',
    category: 'Motion Graphics',
    tileLabel: 'MOTION GRAPHICS & 3D',
    year: '2026',
    client: 'AVSR Vision Studio',
    location: 'Brand & Print Design',
    gear: 'Identity & Visual Systems',
    hasVideo: false,
    bentoWide: false,
    isLoop: true,
    videoUrl: '',
    coverImage: '/images/graphics/avsr_brand_identity.jpg',
    shortDescription:
      'Gold-foil AVSR Vision studio identity, monochrome stationery, and signature emblem design.',
    overview:
      'Visual identity and brand collateral crafted for AVSR Creative Studio, uniting luxury print textures with cinema emblems.',
    approach:
      'Built around deep obsidian blacks, metallic champagne gold, and bold editorial typography.',
    gallery: [
      '/images/graphics/avsr_brand_identity.jpg',
      '/images/AVSR Creative Studio Logo-2.png',
    ],
  },

  // --- BLOCK C (Desktop: 2+1+1 = 4 | Mobile: 2, 1+1) ---
  {
    id: 'proj-al-qaseem',
    slug: 'al-qaseem-brand-film',
    title: 'Al Qaseem — Brand Film',
    category: 'Video',
    tileLabel: 'COMMERCIAL VIDEO',
    year: '2026',
    client: 'Al Qaseem',
    location: 'Commercial Production',
    gear: '4K Cinema Edit',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/al qaseem new.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Dynamic brand video production crafted for Al Qaseem with crisp rhythm and modern storytelling.',
    overview:
      'Full video production and post-production edit for Al Qaseem, tailored for digital brand presentation.',
    approach:
      'Focused on crisp visual transitions, balanced color grading, and story-first sequencing.',
    gallery: [],
  },
  {
    id: 'proj-fitness-campaign',
    slug: 'stronger-than-yesterday-fitness',
    title: 'Stronger Than Yesterday',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Activewear & Gym Editorial',
    location: 'Athletic Training Studio',
    gear: 'Full-Frame Editorial + Neon Ambient',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic1.PNG',
    shortDescription:
      'Seven-frame athletic fashion and fitness portrait shoot powered by red-track contrast.',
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
    id: 'proj-sapphire-reception',
    slug: 'sapphire-lehenga-reception',
    title: 'Sapphire Lehenga Reception',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Wedding Portrait Commission',
    location: 'Grand Hall',
    gear: '85mm Prime • Architectural Framing',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic10.jpeg',
    shortDescription:
      'Graceful indoor bridal reception portraits highlighting sparkling powder-blue couture.',
    overview:
      'Captured timeless indoor reception portraits emphasizing poise, flowing fabric motion, and architectural lines.',
    approach:
      'Balanced warm ambient venue chandeliers with clean key light to make the sequined gown stand out.',
    gallery: ['/images/pic10.jpeg', '/images/pic12.jpeg'],
  },

  // --- BLOCK D (Desktop: 1+1+2 = 4 | Mobile: 1+1, 2) ---
  {
    id: 'proj-verdant-couple',
    slug: 'verdant-meadows-couple-story',
    title: 'Verdant Meadows Couple Story',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2025',
    client: 'Pre-Wedding Session',
    location: 'Botanical Gardens',
    gear: '50mm f/1.4 • Natural Backlight',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic9.jpeg',
    shortDescription:
      'Sun-drenched outdoor pre-wedding couple series framed by soft foliage and golden backlight.',
    overview:
      'An unposed, romantic outdoor pre-wedding session celebrating quiet connection in soft natural light.',
    approach:
      'Used shallow depth of field and golden rim light through leaves to create a dreamy foreground.',
    gallery: ['/images/pic9.jpeg', '/images/pic11.jpeg'],
  },
  {
    id: 'proj-golden-rooftop',
    slug: 'golden-hour-rooftop-portrait',
    title: 'Golden Hour Rooftop',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Editorial Fashion',
    location: 'Rooftop Terrace',
    gear: '50mm f/1.4 • Natural Flare',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic 16.jpeg',
    shortDescription:
      'Sun-flared high-fashion portrait bathed in warm amber botanical light.',
    overview:
      'Editorial rooftop portrait balancing sharp gaze, sleek wet-look styling, and organic golden foreground flare.',
    approach:
      'Shot directly toward afternoon sun through slender leaves for natural warm bokeh.',
    gallery: ['/images/pic 16.jpeg', '/images/pic15.jpeg'],
  },
  {
    id: 'proj-cricket-reel',
    slug: 'cricket-sports-action-reel',
    title: 'Cricket Action & Sports Reel',
    category: 'Video',
    tileLabel: 'SPORTS VIDEO',
    year: '2026',
    client: 'Sports Highlight Edit',
    location: 'Cricket Ground',
    gear: 'High-Speed Motion Capture',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/cricket.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Fast-paced cricket sports reel capturing match intensity and dynamic sound-driven cuts.',
    overview:
      'Created a punchy sports edit spotlighting on-field energy, key plays, and rapid visual momentum.',
    approach:
      'Synchronized impact frames with crisp audio pacing to deliver maximum energy in a compact reel.',
    gallery: [],
  },

  // --- BLOCK E (Desktop: 1+1+1+1 = 4 | Mobile: 1+1, 1+1) ---
  {
    id: 'proj-silent-ridge-poster',
    slug: 'the-silent-ridge-key-art',
    title: 'The Silent Ridge — Poster Art',
    category: 'Motion Graphics',
    tileLabel: 'MOTION GRAPHICS & 3D',
    year: '2026',
    client: 'AVSR Vision Film',
    location: 'Poster & Title Design',
    gear: 'Key Art & Typography',
    hasVideo: false,
    bentoWide: false,
    isLoop: true,
    videoUrl: '',
    coverImage: '/images/graphics/silent_ridge_poster.jpg',
    shortDescription:
      'Theatrical key art and festival laurels poster design directed under AVSR Vision.',
    overview:
      'Cinema poster artwork combining atmospheric mountain photography, distressed gold serif titles, and festival laurels.',
    approach:
      'Designed for dramatic contrast across streaming thumbnails and theatrical print displays.',
    gallery: ['/images/graphics/silent_ridge_poster.jpg'],
  },
  {
    id: 'proj-architectural-coat',
    slug: 'heritage-street-lookbook',
    title: 'Heritage Trench Lookbook',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Editorial Fashion',
    location: 'Stone Arcade',
    gear: '50mm Prime • Overcast Light',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic 17.jpeg',
    shortDescription:
      'Tailored emerald trench editorial set against historic carved stonework.',
    overview:
      'Focused editorial lookbook study highlighting autumn outerwear textures and crisp architectural depth.',
    approach:
      'Used soft diffused street light to keep rich fabric tones balanced against weathered stone.',
    gallery: ['/images/pic 17.jpeg', '/images/pic 18.jpeg'],
  },
  {
    id: 'proj-terracotta-cape',
    slug: 'terracotta-cape-editorial',
    title: 'Terracotta Cape Study',
    category: 'Photography',
    tileLabel: 'STILL PHOTOGRAPHY',
    year: '2026',
    client: 'Autumn Couture',
    location: 'Historic Steps',
    gear: '85mm Prime • Warm Ambient',
    hasVideo: false,
    bentoWide: false,
    isLoop: false,
    videoUrl: '',
    coverImage: '/images/pic 18.jpeg',
    shortDescription:
      'Sculpted rust-red wool cape portrait framed against warm sandstone architecture.',
    overview:
      'Close-up fashion editorial emphasizing rich wool texture, wind-swept hair motion, and warm tonal harmony.',
    approach:
      'Framed tight at eye level to draw attention to fabric drape and natural expression.',
    gallery: ['/images/pic 18.jpeg', '/images/pic 17.jpeg'],
  },
  {
    id: 'proj-avsr-emblem',
    slug: 'avsr-creative-emblem',
    title: 'AVSR Creative Emblem',
    category: 'Motion Graphics',
    tileLabel: 'MOTION GRAPHICS & 3D',
    year: '2026',
    client: 'AVSR Creative',
    location: 'Brand Identity',
    gear: 'Logo & Motion Mark',
    hasVideo: false,
    bentoWide: false,
    isLoop: true,
    isLightTile: true,
    videoUrl: '',
    coverImage: '/images/AVSR Creative Studio Logo-2.png',
    shortDescription:
      'Official AVSR Creative Studio gold-and-sapphire aperture emblem mark.',
    overview:
      'Primary brand mark uniting camera aperture geometry, viewfinder corners, and luxury metallic typography.',
    approach:
      'Designed as a versatile mark for film title cards, print collateral, and digital watermarking.',
    gallery: [
      '/images/AVSR Creative Studio Logo-2.png',
      '/images/graphics/avsr_brand_identity.jpg',
    ],
  },

  // --- BLOCK F (Desktop: 2+2 = 4 | Mobile: 2, 2) ---
  {
    id: 'proj-a-mix',
    slug: 'a-mix-visual-edit',
    title: 'A_MIX — Visual Edit Reel',
    category: 'Video',
    tileLabel: 'COMMERCIAL VIDEO',
    year: '2026',
    client: 'AVSR Creative Studio',
    location: 'Motion Edit',
    gear: 'Multi-Camera Production & Grade',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/A_MIX.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Fast-cut visual mix reel pairing dynamic pacing, stylized transitions, and graded sequences.',
    overview:
      'Curated visual edit showcasing rhythmic storytelling and atmospheric color continuity.',
    approach:
      'Cut tightly to beat transitions with smooth speed ramps and cinema contrast.',
    gallery: [],
  },
  {
    id: 'proj-c-mix',
    slug: 'c-mix-visual-cut',
    title: 'C_mix — Visual Rhythm Cut',
    category: 'Video',
    tileLabel: 'COMMERCIAL VIDEO',
    year: '2026',
    client: 'AVSR Creative Studio',
    location: 'Motion Edit',
    gear: 'Cinema Post-Production',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/C_mix.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Creative montage reel highlighting kinetic camera movement and moody tonal grading.',
    overview:
      'A sleek motion showcase edited for high visual retention across digital platforms.',
    approach:
      'Balanced kinetic handheld frames with crisp stabilized wide shots.',
    gallery: [],
  },

  // --- BLOCK G (Desktop: 2+2 = 4 | Mobile: 2, 2) ---
  {
    id: 'proj-img-5914',
    slug: 'event-motion-cut-5914',
    title: 'Motion Reel 5914',
    category: 'Video',
    tileLabel: 'EVENT VIDEO',
    year: '2026',
    client: 'Field Production',
    location: 'On-Location',
    gear: 'Handheld Cinema Capture',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/IMG_5914.MP4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Live location video sequence capturing candid movement and atmospheric lighting.',
    overview:
      'On-location visual sequence filmed to preserve raw atmosphere and natural motion.',
    approach:
      'Relied on available practical light and fluid tracking movement.',
    gallery: [],
  },
  {
    id: 'proj-img-6211',
    slug: 'event-motion-cut-6211',
    title: 'Motion Reel 6211',
    category: 'Video',
    tileLabel: 'EVENT VIDEO',
    year: '2026',
    client: 'Field Production',
    location: 'On-Location',
    gear: 'Handheld Cinema Capture',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/IMG_6211.MP4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'On-set visual sequence highlighting live energy and dynamic framing.',
    overview:
      'Captured live on location to showcase authentic movement and natural lighting.',
    approach:
      'Maintained smooth subject tracking with shallow depth of field.',
    gallery: [],
  },

  // --- BLOCK H (Desktop: 2+2 = 4 | Mobile: 2, 2) ---
  {
    id: 'proj-img-7004',
    slug: 'highlight-clip-7004',
    title: 'Highlight Clip 7004',
    category: 'Video',
    tileLabel: 'EVENT VIDEO',
    year: '2026',
    client: 'Field Production',
    location: 'On-Location',
    gear: 'Cinema Camera Clip',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/IMG_7004.MOV',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'High-definition live capture reel preserved from recent on-location coverage.',
    overview:
      'Field production highlight clip ready for playback and archiving.',
    approach:
      'Natural framing with balanced exposure and smooth motion.',
    gallery: [],
  },
  {
    id: 'proj-starmomo',
    slug: 'star-momo-commercial',
    title: 'Star Momo — Brand Video',
    category: 'Video',
    tileLabel: 'COMMERCIAL VIDEO',
    year: '2026',
    client: 'Star Momo',
    location: 'On-Location Shoot',
    gear: 'Commercial Video Rig',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/STARMOMO VIDEO 2.mp4',
    hoverPreview: true,
    coverImage: '',
    shortDescription:
      'Energetic hospitality and culinary brand video highlighting texture and appetizing storytelling.',
    overview:
      'Produced a high-energy promotional video for Star Momo built to capture attention across social campaigns.',
    approach:
      'Paired tight detail shots with rhythmic cuts and vibrant color tones.',
    gallery: [],
  },

  // --- BLOCK I (Desktop: 2+2 = 4 | Mobile: 2, 2) ---
  {
    id: 'proj-hiya-awareness',
    slug: 'hiya-breast-cancer-awareness',
    title: 'Hiya — Awareness Film',
    category: 'Video',
    tileLabel: 'DOCUMENTARY VIDEO',
    year: '2026',
    client: 'Hiya Awareness Campaign',
    location: 'Documentary & Narrative',
    gear: 'Cinema Documentary Production',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/hiya breast cancer video.mp4',
    hoverPreview: false,
    coverImage: '',
    shortDescription:
      'Heartfelt breast cancer awareness video project centered on empathy and human resilience.',
    overview:
      'A purpose-driven visual narrative created for Hiya to spread awareness through authentic emotion.',
    approach:
      'Kept lighting and framing intimate and respectful so the message remained at the center.',
    gallery: [],
  },
  {
    id: 'proj-paru-iv',
    slug: 'paru-iv-feature-film',
    title: 'Paru IV — Feature Film',
    category: 'Video',
    tileLabel: 'FEATURE FILM',
    year: '2026',
    client: 'Feature Production',
    location: 'Full-Length Cut',
    gear: 'Master Cinema Delivery',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/Paru iv final.mp4',
    hoverPreview: false,
    coverImage: '',
    shortDescription:
      'Full-length feature film edit uniting complete event narratives and cinematic soundscapes.',
    overview:
      'Long-form narrative film project edited with seamless transitions and consistent color continuity.',
    approach:
      'Structured into cohesive narrative acts with polished pacing and acoustic depth.',
    gallery: [],
  },

  // --- BLOCK J (Desktop: 2+2 = 4 | Mobile: 2, 2) ---
  {
    id: 'proj-new-1',
    slug: 'new-1-master-cut',
    title: 'New 1 — Master Film Cut',
    category: 'Video',
    tileLabel: 'FEATURE FILM',
    year: '2026',
    client: 'Feature Production',
    location: 'Studio Master',
    gear: 'Master Cinema Delivery',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/new 1.mp4',
    hoverPreview: false,
    coverImage: '',
    shortDescription:
      'Full-length master edit crafted for high-resolution screening and client archiving.',
    overview:
      'Complete long-form production cut combining documentary moments and theatrical scoring.',
    approach:
      'Delivered as a clean, color-graded master edit.',
    gallery: [],
  },
  {
    id: 'proj-intro-showreel',
    slug: 'avsr-studio-intro-showreel',
    title: 'AVSR Studio — Intro Showreel',
    category: 'Video',
    tileLabel: 'COMMERCIAL VIDEO',
    year: '2026',
    client: 'AVSR Creative Studio',
    location: 'Worldwide',
    gear: 'AVSR Showreel',
    hasVideo: true,
    bentoWide: true,
    isLoop: false,
    videoUrl: '/images/intro-.mp4',
    hoverPreview: false,
    coverImage: '',
    shortDescription:
      'Official AVSR Creative Studio intro showreel combining signature film and commercial frames.',
    overview:
      'Studio opener reel presenting the visual tone, camera work, and storytelling pace of Ayuv Bastola.',
    approach:
      'Edited as a concise atmospheric introduction to AVSR Creative Studio.',
    gallery: ['/images/graphics/avsr_brand_identity.jpg'],
  },
]
