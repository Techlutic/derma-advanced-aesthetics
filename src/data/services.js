/**
 * Services Data
 * =============
 * Comprehensive service/treatment data for the clinic
 */

export const serviceCategories = [
  { id: 'all', label: 'All Treatments', icon: '✨' },
  { id: 'injectables', label: 'Injectables', icon: '💉' },
  { id: 'skin', label: 'Skin Treatments', icon: '🌟' },
  { id: 'advanced', label: 'Advanced', icon: '🔬' },
  { id: 'body', label: 'Body', icon: '💎' },
];

export const services = [
  {
    id: 'anti-wrinkle',
    slug: 'anti-wrinkle-injections',
    title: 'Anti-Wrinkle Injections',
    shortTitle: 'Anti-Wrinkle',
    category: 'injectables',
    description: 'Smooth fine lines and wrinkles with our premium botulinum toxin treatments. Achieve a refreshed, youthful appearance with natural-looking results.',
    shortDescription: 'Premium Botox treatments for a refreshed, youthful appearance.',
    image: '/images/treatments/anti-wrinkle.jpg',
    gallery: [
      '/images/treatments/anti-wrinkle-1.jpg',
      '/images/treatments/anti-wrinkle-2.jpg',
      '/images/treatments/anti-wrinkle-3.jpg',
    ],
    price: {
      from: 195,
      currency: '£',
      options: [
        { name: '1 Area', price: 195 },
        { name: '2 Areas', price: 245 },
        { name: '3 Areas', price: 295, popular: true },
      ],
    },
    duration: '30 mins',
    downtime: 'None',
    resultsLast: '3-4 months',
    popular: true,
    featured: true,
    badge: 'Most Popular',
    benefits: [
      'Reduce forehead lines',
      'Smooth crow\'s feet',
      'Lift brows naturally',
      'Prevent new wrinkles forming',
      'Quick, comfortable procedure',
    ],
    suitableFor: [
      'Fine lines and wrinkles',
      'Forehead lines',
      'Frown lines (11s)',
      'Crow\'s feet',
      'Prevention (ages 25+)',
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'Discuss your concerns and goals with our practitioner.' },
      { step: 2, title: 'Assessment', description: 'Facial analysis to determine optimal injection points.' },
      { step: 3, title: 'Treatment', description: 'Quick, precise injections with minimal discomfort.' },
      { step: 4, title: 'Aftercare', description: 'Simple aftercare instructions for best results.' },
    ],
    faqs: [
      {
        question: 'Does it hurt?',
        answer: 'Most clients describe it as a tiny pinch. We use ultra-fine needles and can apply numbing cream if needed.',
      },
      {
        question: 'When will I see results?',
        answer: 'Results typically appear within 3-5 days, with full effects visible at 2 weeks.',
      },
      {
        question: 'Will I look frozen?',
        answer: 'No! We specialize in natural-looking results. You\'ll look refreshed, not frozen.',
      },
    ],
    relatedServices: ['dermal-fillers', 'profhilo', 'skin-boosters'],
    metaTitle: 'Anti-Wrinkle Injections | Botox Treatment | Derma Advanced Aesthetics',
    metaDescription: 'Premium anti-wrinkle injections from £195. Expert practitioners, natural results. Book your free consultation today.',
  },
  {
    id: 'dermal-fillers',
    slug: 'dermal-fillers',
    title: 'Dermal Fillers',
    shortTitle: 'Fillers',
    category: 'injectables',
    description: 'Restore volume and enhance facial contours with hyaluronic acid fillers. From subtle enhancement to transformative results, tailored to your unique features.',
    shortDescription: 'Restore volume and enhance facial contours naturally.',
    image: '/images/treatments/dermal-fillers.jpg',
    gallery: [
      '/images/treatments/dermal-fillers-1.jpg',
      '/images/treatments/dermal-fillers-2.jpg',
    ],
    price: {
      from: 295,
      currency: '£',
      perUnit: 'per ml',
      options: [
        { name: '0.5ml', price: 225 },
        { name: '1ml', price: 295, popular: true },
        { name: '2ml', price: 495 },
      ],
    },
    duration: '45 mins',
    downtime: '1-3 days swelling',
    resultsLast: '9-18 months',
    popular: true,
    featured: false,
    benefits: [
      'Cheek enhancement',
      'Jawline definition',
      'Nasolabial fold correction',
      'Tear trough treatment',
      'Chin projection',
    ],
    suitableFor: [
      'Volume loss',
      'Facial contouring',
      'Jawline definition',
      'Cheek enhancement',
      'Chin augmentation',
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'Comprehensive facial assessment and treatment planning.' },
      { step: 2, title: 'Preparation', description: 'Numbing cream applied for comfort.' },
      { step: 3, title: 'Treatment', description: 'Precise filler placement using advanced techniques.' },
      { step: 4, title: 'Review', description: '2-week follow-up to assess results.' },
    ],
    faqs: [
      {
        question: 'How long do fillers last?',
        answer: 'Depending on the area and product used, results typically last 9-18 months.',
      },
      {
        question: 'Can fillers be reversed?',
        answer: 'Yes, hyaluronic acid fillers can be dissolved if needed using an enzyme called hyaluronidase.',
      },
    ],
    relatedServices: ['lip-enhancement', 'anti-wrinkle', 'profhilo'],
    metaTitle: 'Dermal Fillers | Facial Contouring | Derma Advanced Aesthetics',
    metaDescription: 'Premium dermal filler treatments from £295. Expert facial contouring for natural, beautiful results.',
  },
  {
    id: 'lip-enhancement',
    slug: 'lip-enhancement',
    title: 'Lip Enhancement',
    shortTitle: 'Lips',
    category: 'injectables',
    description: 'Achieve beautifully balanced lips with our bespoke lip filler treatments. From subtle definition to fuller, more voluminous lips, tailored to your desires.',
    shortDescription: 'Natural lip augmentation for beautiful, balanced results.',
    image: '/images/treatments/lip-enhancement.jpg',
    gallery: [
      '/images/treatments/lips-1.jpg',
      '/images/treatments/lips-2.jpg',
      '/images/treatments/lips-3.jpg',
    ],
    price: {
      from: 275,
      currency: '£',
      options: [
        { name: '0.5ml (Subtle)', price: 225 },
        { name: '1ml (Natural)', price: 275, popular: true },
        { name: '1.5ml (Full)', price: 375 },
      ],
    },
    duration: '30 mins',
    downtime: '2-5 days swelling',
    resultsLast: '6-12 months',
    popular: true,
    featured: false,
    badge: 'Trending',
    benefits: [
      'Natural volume',
      'Improved symmetry',
      'Defined borders',
      'Cupid\'s bow enhancement',
      'Hydrated, plump lips',
    ],
    suitableFor: [
      'Thin lips',
      'Asymmetric lips',
      'Lost volume with age',
      'Undefined lip border',
      'First-time patients',
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'Discuss your lip goals and choose your look.' },
      { step: 2, title: 'Numbing', description: 'Topical anaesthetic applied for comfort.' },
      { step: 3, title: 'Treatment', description: 'Precise injections for your desired result.' },
      { step: 4, title: 'Aftercare', description: 'Tips for minimizing swelling and bruising.' },
    ],
    faqs: [
      {
        question: 'Will my lips look natural?',
        answer: 'Absolutely! We specialize in natural results and will never over-fill your lips.',
      },
      {
        question: 'How much swelling should I expect?',
        answer: 'Swelling is normal and peaks at 24-48 hours. Most clients are comfortable going out after 3-5 days.',
      },
    ],
    relatedServices: ['dermal-fillers', 'anti-wrinkle', 'skin-boosters'],
    metaTitle: 'Lip Fillers | Lip Enhancement | Derma Advanced Aesthetics',
    metaDescription: 'Natural lip enhancement from £275. Expert practitioners for beautiful, balanced results.',
  },
  {
    id: 'hydrafacial',
    slug: 'hydrafacial',
    title: 'HydraFacial',
    shortTitle: 'HydraFacial',
    category: 'skin',
    description: 'The ultimate skin health treatment. Cleanse, extract, and hydrate with patented technology for instant, visible results with zero downtime.',
    shortDescription: 'Deep cleanse and hydrate for instant glow.',
    image: '/images/treatments/hydrafacial.jpg',
    gallery: [
      '/images/treatments/hydrafacial-1.jpg',
      '/images/treatments/hydrafacial-2.jpg',
    ],
    price: {
      from: 125,
      currency: '£',
      options: [
        { name: 'Signature', price: 125 },
        { name: 'Deluxe', price: 175, popular: true },
        { name: 'Platinum', price: 225 },
      ],
    },
    duration: '45-60 mins',
    downtime: 'None',
    resultsLast: '1-4 weeks',
    popular: false,
    featured: true,
    benefits: [
      'Deep cleansing',
      'Instant glow',
      'No downtime',
      'Hydration boost',
      'Improved texture',
    ],
    suitableFor: [
      'All skin types',
      'Dull, tired skin',
      'Congested pores',
      'Dehydrated skin',
      'Pre-event glow',
    ],
    process: [
      { step: 1, title: 'Cleanse', description: 'Deep cleansing and exfoliation.' },
      { step: 2, title: 'Extract', description: 'Gentle, painless extraction of impurities.' },
      { step: 3, title: 'Hydrate', description: 'Infusion of nourishing serums.' },
      { step: 4, title: 'Protect', description: 'LED therapy and SPF application.' },
    ],
    faqs: [
      {
        question: 'How often should I have a HydraFacial?',
        answer: 'For optimal results, we recommend monthly treatments. However, even one treatment will give you noticeable results.',
      },
    ],
    relatedServices: ['microneedling', 'chemical-peel', 'profhilo'],
    metaTitle: 'HydraFacial Treatment | Skin Health | Derma Advanced Aesthetics',
    metaDescription: 'Signature HydraFacial from £125. Deep cleanse, extract, and hydrate for instant, glowing results.',
  },
  {
    id: 'profhilo',
    slug: 'profhilo',
    title: 'Profhilo',
    shortTitle: 'Profhilo',
    category: 'advanced',
    description: 'Bio-remodelling treatment that stimulates collagen and elastin production for improved skin quality, hydration, and firmness.',
    shortDescription: 'Skin remodelling for improved quality and firmness.',
    image: '/images/treatments/profhilo.jpg',
    gallery: [
      '/images/treatments/profhilo-1.jpg',
      '/images/treatments/profhilo-2.jpg',
    ],
    price: {
      from: 295,
      currency: '£',
      options: [
        { name: 'Single Session', price: 295 },
        { name: 'Course of 2', price: 495, popular: true, savings: 95 },
        { name: 'Course of 3', price: 695, savings: 190 },
      ],
    },
    duration: '30 mins',
    downtime: 'Minimal (small bumps 24hrs)',
    resultsLast: '6-12 months',
    popular: true,
    featured: false,
    badge: 'Trending',
    benefits: [
      'Skin tightening',
      'Hydration boost',
      'Improved elasticity',
      'Natural results',
      'Full face treatment',
    ],
    suitableFor: [
      'Skin laxity',
      'Dehydrated skin',
      'Crepey skin',
      'Ages 30+',
      'Neck and hands',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Skin analysis and treatment planning.' },
      { step: 2, title: 'Treatment', description: '10 injection points using BAP technique.' },
      { step: 3, title: 'Second Session', description: 'Follow-up treatment after 4 weeks.' },
      { step: 4, title: 'Results', description: 'Full results visible after 8 weeks.' },
    ],
    faqs: [
      {
        question: 'How is Profhilo different from fillers?',
        answer: 'Profhilo doesn\'t add volume like fillers. Instead, it remodels the skin from within, improving overall quality and hydration.',
      },
      {
        question: 'How many sessions do I need?',
        answer: 'A course of 2 sessions, 4 weeks apart, is recommended for optimal results.',
      },
    ],
    relatedServices: ['skin-boosters', 'microneedling', 'dermal-fillers'],
    metaTitle: 'Profhilo Treatment | Skin Booster | Derma Advanced Aesthetics',
    metaDescription: 'Profhilo bio-remodelling from £295. Improve skin quality, hydration, and firmness naturally.',
  },
  {
    id: 'microneedling',
    slug: 'microneedling',
    title: 'Medical Microneedling',
    shortTitle: 'Microneedling',
    category: 'skin',
    description: 'Stimulate collagen production with controlled micro-injuries for smoother, firmer skin. Effective for scarring, texture, and rejuvenation.',
    shortDescription: 'Collagen stimulation for smoother, firmer skin.',
    image: '/images/treatments/microneedling.jpg',
    gallery: [
      '/images/treatments/microneedling-1.jpg',
      '/images/treatments/microneedling-2.jpg',
    ],
    price: {
      from: 195,
      currency: '£',
      options: [
        { name: 'Single Session', price: 195 },
        { name: 'Course of 3', price: 495, popular: true, savings: 90 },
        { name: 'Course of 6', price: 895, savings: 275 },
      ],
    },
    duration: '60 mins',
    downtime: '2-3 days redness',
    resultsLast: 'Progressive improvement',
    popular: false,
    featured: false,
    benefits: [
      'Reduces scarring',
      'Improves texture',
      'Stimulates collagen',
      'Reduces pore size',
      'Evens skin tone',
    ],
    suitableFor: [
      'Acne scarring',
      'Uneven texture',
      'Fine lines',
      'Enlarged pores',
      'Stretch marks',
    ],
    process: [
      { step: 1, title: 'Cleanse', description: 'Thorough skin cleansing.' },
      { step: 2, title: 'Numb', description: 'Topical anaesthetic applied.' },
      { step: 3, title: 'Treatment', description: 'SkinPen device creates micro-channels.' },
      { step: 4, title: 'Serums', description: 'Active ingredients applied.' },
    ],
    relatedServices: ['hydrafacial', 'chemical-peel', 'profhilo'],
    metaTitle: 'Microneedling Treatment | Collagen Induction | Derma Advanced Aesthetics',
    metaDescription: 'Medical microneedling from £195. Reduce scarring, improve texture, stimulate collagen.',
  },
  {
    id: 'thread-lift',
    slug: 'thread-lift',
    title: 'PDO Thread Lift',
    shortTitle: 'Threads',
    category: 'advanced',
    description: 'Non-surgical face lift using dissolvable PDO threads. Lift sagging skin and restore youthful contours without surgery or significant downtime.',
    shortDescription: 'Non-surgical lifting for defined contours.',
    image: '/images/treatments/thread-lift.jpg',
    gallery: [
      '/images/treatments/threads-1.jpg',
      '/images/treatments/threads-2.jpg',
    ],
    price: {
      from: 495,
      currency: '£',
      options: [
        { name: 'Mini Lift (1 area)', price: 495 },
        { name: 'Mid Face Lift', price: 895, popular: true },
        { name: 'Full Face Lift', price: 1295 },
      ],
    },
    duration: '60-90 mins',
    downtime: '3-7 days',
    resultsLast: '12-18 months',
    popular: false,
    featured: true,
    benefits: [
      'Instant lifting effect',
      'Collagen stimulation',
      'No general anaesthesia',
      'Minimal scarring',
      'Natural-looking results',
    ],
    suitableFor: [
      'Jowls and sagging',
      'Droopy eyebrows',
      'Nasolabial folds',
      'Neck laxity',
      'Ages 35-60',
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'Detailed assessment and planning.' },
      { step: 2, title: 'Marking', description: 'Treatment areas marked precisely.' },
      { step: 3, title: 'Treatment', description: 'Threads inserted using fine needles.' },
      { step: 4, title: 'Recovery', description: 'Aftercare instructions and follow-up.' },
    ],
    relatedServices: ['dermal-fillers', 'profhilo', 'anti-wrinkle'],
    metaTitle: 'Thread Lift | Non-Surgical Facelift | Derma Advanced Aesthetics',
    metaDescription: 'PDO thread lift from £495. Non-surgical lifting and contouring for a youthful appearance.',
  },
  {
    id: 'body-contouring',
    slug: 'body-contouring',
    title: 'Body Contouring',
    shortTitle: 'Body',
    category: 'body',
    description: 'Sculpt and define your body with advanced fat-dissolving and contouring treatments. Target stubborn areas that resist diet and exercise.',
    shortDescription: 'Sculpt and define stubborn areas.',
    image: '/images/treatments/body-contouring.jpg',
    gallery: [
      '/images/treatments/body-1.jpg',
      '/images/treatments/body-2.jpg',
    ],
    price: {
      from: 350,
      currency: '£',
      options: [
        { name: 'Small Area', price: 350 },
        { name: 'Medium Area', price: 495, popular: true },
        { name: 'Large Area', price: 695 },
      ],
    },
    duration: '45-60 mins',
    downtime: '2-5 days swelling',
    resultsLast: 'Permanent (with lifestyle)',
    popular: false,
    featured: true,
    benefits: [
      'Permanent fat reduction',
      'Improved contours',
      'No surgery required',
      'Minimal downtime',
      'Natural elimination',
    ],
    suitableFor: [
      'Double chin',
      'Stubborn fat pockets',
      'Love handles',
      'Bra fat',
      'Inner thighs',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Body analysis and treatment plan.' },
      { step: 2, title: 'Treatment', description: 'Injections to target fat cells.' },
      { step: 3, title: 'Recovery', description: 'Swelling subsides over days.' },
      { step: 4, title: 'Results', description: 'Full results in 6-8 weeks.' },
    ],
    relatedServices: ['skin-tightening', 'profhilo'],
    metaTitle: 'Body Contouring | Fat Dissolving | Derma Advanced Aesthetics',
    metaDescription: 'Body contouring treatments from £350. Non-surgical fat reduction and sculpting.',
  },
  {
    id: 'chemical-peel',
    slug: 'chemical-peel',
    title: 'Chemical Peel',
    shortTitle: 'Peels',
    category: 'skin',
    description: 'Targeted skin resurfacing using medical-grade acids. Address pigmentation, acne, fine lines, and achieve a rejuvenated complexion.',
    shortDescription: 'Skin resurfacing for a renewed complexion.',
    image: '/images/treatments/chemical-peel.jpg',
    gallery: [
      '/images/treatments/peel-1.jpg',
      '/images/treatments/peel-2.jpg',
    ],
    price: {
      from: 95,
      currency: '£',
      options: [
        { name: 'Light Peel', price: 95 },
        { name: 'Medium Peel', price: 150, popular: true },
        { name: 'Advanced Peel', price: 250 },
      ],
    },
    duration: '30-45 mins',
    downtime: '3-7 days peeling',
    resultsLast: 'Cumulative improvement',
    popular: false,
    featured: false,
    benefits: [
      'Brightens skin',
      'Reduces pigmentation',
      'Improves texture',
      'Minimizes pores',
      'Treats acne',
    ],
    suitableFor: [
      'Dull skin',
      'Pigmentation',
      'Acne-prone skin',
      'Fine lines',
      'Sun damage',
    ],
    process: [
      { step: 1, title: 'Cleanse', description: 'Skin preparation and degreasing.' },
      { step: 2, title: 'Application', description: 'Peel solution applied.' },
      { step: 3, title: 'Neutralize', description: 'Peel neutralized and removed.' },
      { step: 4, title: 'Protect', description: 'Soothing products and SPF applied.' },
    ],
    relatedServices: ['hydrafacial', 'microneedling', 'skin-boosters'],
    metaTitle: 'Chemical Peels | Skin Resurfacing | Derma Advanced Aesthetics',
    metaDescription: 'Medical-grade chemical peels from £95. Address pigmentation, acne, and rejuvenate your skin.',
  },
  {
    id: 'skin-boosters',
    slug: 'skin-boosters',
    title: 'Skin Boosters',
    shortTitle: 'Boosters',
    category: 'advanced',
    description: 'Deep skin hydration using micro-injections of hyaluronic acid. Improve skin quality, radiance, and texture from within.',
    shortDescription: 'Deep hydration for radiant, healthy skin.',
    image: '/images/treatments/skin-boosters.jpg',
    gallery: [
      '/images/treatments/boosters-1.jpg',
      '/images/treatments/boosters-2.jpg',
    ],
    price: {
      from: 195,
      currency: '£',
      options: [
        { name: 'Single Session', price: 195 },
        { name: 'Course of 3', price: 495, popular: true, savings: 90 },
      ],
    },
    duration: '30-45 mins',
    downtime: 'Minimal',
    resultsLast: '4-6 months',
    popular: true,
    featured: false,
    benefits: [
      'Deep hydration',
      'Improved radiance',
      'Better texture',
      'Firmer skin',
      'Natural glow',
    ],
    suitableFor: [
      'Dehydrated skin',
      'Dull complexion',
      'Fine lines',
      'Smoker\'s skin',
      'Pre-wedding prep',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'Skin analysis and customization.' },
      { step: 2, title: 'Preparation', description: 'Numbing cream if needed.' },
      { step: 3, title: 'Injection', description: 'Micro-droplets injected into skin.' },
      { step: 4, title: 'Massage', description: 'Product distributed evenly.' },
    ],
    relatedServices: ['profhilo', 'hydrafacial', 'microneedling'],
    metaTitle: 'Skin Boosters | Deep Hydration | Derma Advanced Aesthetics',
    metaDescription: 'Skin booster treatments from £195. Deep hydration for radiant, healthy-looking skin.',
  },
];

// Get service by ID
export const getServiceById = (id) => services.find((s) => s.id === id);

// Get service by slug
export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);

// Get services by category
export const getServicesByCategory = (category) => {
  if (category === 'all') return services;
  return services.filter((s) => s.category === category);
};

// Get featured services
export const getFeaturedServices = () => services.filter((s) => s.featured);

// Get popular services
export const getPopularServices = () => services.filter((s) => s.popular);

// Get related services
export const getRelatedServices = (serviceId, limit = 3) => {
  const service = getServiceById(serviceId);
  if (!service || !service.relatedServices) return [];
  
  return service.relatedServices
    .map((id) => getServiceById(id))
    .filter(Boolean)
    .slice(0, limit);
};

export default services;