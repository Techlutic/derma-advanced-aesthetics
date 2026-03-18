/**
 * Treatments Data
 * ===============
 * Simplified treatment data for quick reference
 * (More detailed data in services.js)
 */

// Treatment areas for body map / selection
export const treatmentAreas = [
  {
    id: 'forehead',
    name: 'Forehead',
    treatments: ['anti-wrinkle'],
    description: 'Smooth forehead lines and wrinkles',
  },
  {
    id: 'frown',
    name: 'Frown Lines',
    treatments: ['anti-wrinkle'],
    description: 'Reduce "11" lines between brows',
  },
  {
    id: 'eyes',
    name: 'Around Eyes',
    treatments: ['anti-wrinkle', 'dermal-fillers'],
    description: 'Crow\'s feet and tear trough',
  },
  {
    id: 'cheeks',
    name: 'Cheeks',
    treatments: ['dermal-fillers', 'profhilo'],
    description: 'Add volume and lift',
  },
  {
    id: 'nose',
    name: 'Nose',
    treatments: ['dermal-fillers'],
    description: 'Non-surgical rhinoplasty',
  },
  {
    id: 'lips',
    name: 'Lips',
    treatments: ['lip-enhancement'],
    description: 'Enhancement and definition',
  },
  {
    id: 'nasolabial',
    name: 'Nasolabial Folds',
    treatments: ['dermal-fillers'],
    description: 'Nose to mouth lines',
  },
  {
    id: 'marionette',
    name: 'Marionette Lines',
    treatments: ['dermal-fillers'],
    description: 'Mouth to chin lines',
  },
  {
    id: 'chin',
    name: 'Chin',
    treatments: ['dermal-fillers'],
    description: 'Projection and definition',
  },
  {
    id: 'jawline',
    name: 'Jawline',
    treatments: ['dermal-fillers', 'thread-lift'],
    description: 'Contouring and definition',
  },
  {
    id: 'neck',
    name: 'Neck',
    treatments: ['profhilo', 'thread-lift'],
    description: 'Tightening and smoothing',
  },
  {
    id: 'full-face',
    name: 'Full Face',
    treatments: ['hydrafacial', 'microneedling', 'chemical-peel'],
    description: 'Complete facial treatments',
  },
];

// Quick treatment lookup
export const treatmentQuickInfo = {
  'anti-wrinkle': {
    name: 'Anti-Wrinkle Injections',
    priceFrom: 195,
    duration: '30 mins',
    downtime: 'None',
    resultsIn: '3-5 days',
    lasts: '3-4 months',
  },
  'dermal-fillers': {
    name: 'Dermal Fillers',
    priceFrom: 295,
    duration: '45 mins',
    downtime: '1-3 days',
    resultsIn: 'Immediate',
    lasts: '9-18 months',
  },
  'lip-enhancement': {
    name: 'Lip Enhancement',
    priceFrom: 275,
    duration: '30 mins',
    downtime: '2-5 days',
    resultsIn: 'Immediate',
    lasts: '6-12 months',
  },
  'profhilo': {
    name: 'Profhilo',
    priceFrom: 295,
    duration: '30 mins',
    downtime: 'Minimal',
    resultsIn: '4-8 weeks',
    lasts: '6-12 months',
  },
  'hydrafacial': {
    name: 'HydraFacial',
    priceFrom: 125,
    duration: '45-60 mins',
    downtime: 'None',
    resultsIn: 'Immediate',
    lasts: '1-4 weeks',
  },
  'microneedling': {
    name: 'Microneedling',
    priceFrom: 195,
    duration: '60 mins',
    downtime: '2-3 days',
    resultsIn: '4-6 weeks',
    lasts: 'Progressive',
  },
  'thread-lift': {
    name: 'Thread Lift',
    priceFrom: 495,
    duration: '60-90 mins',
    downtime: '3-7 days',
    resultsIn: 'Immediate',
    lasts: '12-18 months',
  },
  'chemical-peel': {
    name: 'Chemical Peel',
    priceFrom: 95,
    duration: '30-45 mins',
    downtime: '3-7 days',
    resultsIn: '1-2 weeks',
    lasts: 'Progressive',
  },
  'skin-boosters': {
    name: 'Skin Boosters',
    priceFrom: 195,
    duration: '30-45 mins',
    downtime: 'Minimal',
    resultsIn: '2-4 weeks',
    lasts: '4-6 months',
  },
  'body-contouring': {
    name: 'Body Contouring',
    priceFrom: 350,
    duration: '45-60 mins',
    downtime: '2-5 days',
    resultsIn: '6-8 weeks',
    lasts: 'Permanent',
  },
};

// Treatment packages
export const packages = [
  {
    id: 'bridal-glow',
    name: 'Bridal Glow Package',
    description: 'Look radiant on your special day',
    includes: ['3x HydraFacial', 'Skin consultation', 'Pre-wedding facial', 'Emergency skincare kit'],
    price: 495,
    originalPrice: 595,
    savings: 100,
    duration: '3 months',
    popular: true,
  },
  {
    id: 'full-face-rejuvenation',
    name: 'Full Face Rejuvenation',
    description: 'Complete anti-aging transformation',
    includes: ['3 areas anti-wrinkle', '1ml filler', 'Profhilo', 'HydraFacial'],
    price: 750,
    originalPrice: 895,
    savings: 145,
    duration: '2-3 sessions',
    popular: false,
  },
  {
    id: 'skin-transformation',
    name: 'Skin Transformation',
    description: '3-month skin journey',
    includes: ['3x Microneedling', '3x Chemical peels', 'Medical-grade skincare'],
    price: 650,
    originalPrice: 780,
    savings: 130,
    duration: '3 months',
    popular: false,
  },
  {
    id: 'mens-refresh',
    name: 'Men\'s Refresh',
    description: 'Subtle enhancements for men',
    includes: ['3 areas anti-wrinkle', 'HydraFacial', 'Skincare starter kit'],
    price: 395,
    originalPrice: 470,
    savings: 75,
    duration: '2 sessions',
    popular: false,
  },
  {
    id: 'lip-perfect',
    name: 'Lip Perfect',
    description: 'Complete lip transformation',
    includes: ['1ml lip filler', 'Follow-up adjustment', 'Lip care kit'],
    price: 325,
    originalPrice: 375,
    savings: 50,
    duration: '2 sessions',
    popular: true,
  },
];

// Treatment concerns mapping
export const concernsToTreatments = {
  'wrinkles': ['anti-wrinkle', 'profhilo', 'microneedling'],
  'volume-loss': ['dermal-fillers', 'profhilo'],
  'thin-lips': ['lip-enhancement'],
  'sagging': ['thread-lift', 'dermal-fillers', 'profhilo'],
  'dull-skin': ['hydrafacial', 'chemical-peel', 'microneedling'],
  'acne-scarring': ['microneedling', 'chemical-peel'],
  'pigmentation': ['chemical-peel', 'microneedling'],
  'dehydration': ['profhilo', 'skin-boosters', 'hydrafacial'],
  'large-pores': ['hydrafacial', 'chemical-peel', 'microneedling'],
  'double-chin': ['body-contouring'],
  'uneven-texture': ['microneedling', 'chemical-peel', 'hydrafacial'],
};

// Get treatments for a concern
export const getTreatmentsForConcern = (concernId) => {
  return concernsToTreatments[concernId] || [];
};

// Get package by ID
export const getPackageById = (id) => packages.find((p) => p.id === id);

// Get treatment info
export const getTreatmentQuickInfo = (id) => treatmentQuickInfo[id];

export default {
  treatmentAreas,
  treatmentQuickInfo,
  packages,
  concernsToTreatments,
};