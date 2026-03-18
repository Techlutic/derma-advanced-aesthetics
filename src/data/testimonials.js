/**
 * Testimonials Data
 * =================
 * Client reviews and testimonials
 */

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    location: 'London',
    image: '/images/testimonials/sarah.jpg',
    rating: 5,
    treatment: 'Anti-Wrinkle & Lip Fillers',
    treatmentId: 'anti-wrinkle',
    quote: 'Absolutely incredible experience from start to finish. The team made me feel so comfortable and the results exceeded my expectations.',
    fullReview: 'I was nervous about my first treatment, but from the moment I walked in, I felt completely at ease. The consultation was thorough, and the practitioner took time to understand exactly what I wanted. The results are so natural - my friends keep asking what my secret is! I\'ve finally found my forever clinic.',
    date: '2024-11-15',
    dateFormatted: 'November 2024',
    verified: true,
    featured: true,
    video: null,
    beforeAfter: {
      before: '/images/testimonials/sarah-before.jpg',
      after: '/images/testimonials/sarah-after.jpg',
    },
    helpful: { yes: 45, no: 2 },
    tags: ['first-time', 'natural-results', 'anti-wrinkle'],
  },
  {
    id: 2,
    name: 'Emma Thompson',
    role: 'Business Owner',
    location: 'Surrey',
    image: '/images/testimonials/emma.jpg',
    rating: 5,
    treatment: 'Profhilo & HydraFacial',
    treatmentId: 'profhilo',
    quote: 'The professionalism and attention to detail is unmatched. My skin has never looked better!',
    fullReview: 'After trying numerous skincare routines with minimal results, I decided to invest in professional treatments. The Profhilo treatment combined with regular HydraFacials has completely transformed my skin. The clinic is beautiful, the staff are knowledgeable, and the results speak for themselves. Worth every penny!',
    date: '2024-10-22',
    dateFormatted: 'October 2024',
    verified: true,
    featured: true,
    video: null,
    helpful: { yes: 38, no: 1 },
    tags: ['skin-quality', 'profhilo', 'regular-client'],
  },
  {
    id: 3,
    name: 'Charlotte Davies',
    role: 'Fashion Designer',
    location: 'Chelsea',
    image: '/images/testimonials/charlotte.jpg',
    rating: 5,
    treatment: 'Dermal Fillers',
    treatmentId: 'dermal-fillers',
    quote: 'Natural, beautiful results that enhanced my features perfectly. I couldn\'t be happier!',
    fullReview: 'I wanted subtle enhancements that would look natural, and that\'s exactly what I got. The practitioner has an amazing eye for aesthetics and understood my goals immediately. The cheek and jawline work has given me so much confidence. I\'ve already recommended the clinic to all my friends.',
    date: '2024-10-08',
    dateFormatted: 'October 2024',
    verified: true,
    featured: false,
    video: null,
    helpful: { yes: 52, no: 3 },
    tags: ['natural-results', 'facial-contouring', 'dermal-fillers'],
  },
  {
    id: 4,
    name: 'James Anderson',
    role: 'Entrepreneur',
    location: 'Mayfair',
    image: '/images/testimonials/james.jpg',
    rating: 5,
    treatment: 'Anti-Wrinkle Treatment',
    treatmentId: 'anti-wrinkle',
    quote: 'Discreet, professional service. The results are subtle but make a huge difference to my confidence.',
    fullReview: 'As a man, I was unsure about aesthetics treatments, but the team at Derma made me feel completely comfortable. They understood that I wanted to look refreshed, not "done". The anti-wrinkle treatment has taken years off my appearance while still looking completely natural. Highly recommend for anyone on the fence.',
    date: '2024-09-18',
    dateFormatted: 'September 2024',
    verified: true,
    featured: true,
    video: null,
    helpful: { yes: 67, no: 4 },
    tags: ['male-client', 'subtle-results', 'anti-wrinkle'],
  },
  {
    id: 5,
    name: 'Olivia Johnson',
    role: 'Solicitor',
    location: 'Kensington',
    image: '/images/testimonials/olivia.jpg',
    rating: 5,
    treatment: 'Skin Rejuvenation',
    treatmentId: 'microneedling',
    quote: 'The microneedling course has transformed my skin texture. People think I\'ve had a holiday!',
    fullReview: 'I struggled with acne scarring and uneven texture for years. After a course of microneedling treatments, my skin is smoother and more radiant than ever. The clinic uses the latest technology and the aftercare advice was excellent. I\'m now on a maintenance plan and couldn\'t be happier with my skin.',
    date: '2024-09-05',
    dateFormatted: 'September 2024',
    verified: true,
    featured: false,
    video: null,
    helpful: { yes: 41, no: 2 },
    tags: ['acne-scarring', 'skin-texture', 'microneedling'],
  },
  {
    id: 6,
    name: 'Sophie Williams',
    role: 'Interior Designer',
    location: 'Notting Hill',
    image: '/images/testimonials/sophie.jpg',
    rating: 5,
    treatment: 'Thread Lift',
    treatmentId: 'thread-lift',
    quote: 'A non-surgical facelift that actually works! The lifting effect is incredible.',
    fullReview: 'I wasn\'t ready for surgery but wanted to address some sagging around my jawline. The thread lift procedure was straightforward with minimal downtime, and the results are amazing. My face looks lifted and more defined. The team explained everything clearly and I felt in safe hands throughout.',
    date: '2024-08-12',
    dateFormatted: 'August 2024',
    verified: true,
    featured: true,
    video: null,
    beforeAfter: {
      before: '/images/testimonials/sophie-before.jpg',
      after: '/images/testimonials/sophie-after.jpg',
    },
    helpful: { yes: 89, no: 5 },
    tags: ['non-surgical', 'lifting', 'thread-lift'],
  },
  {
    id: 7,
    name: 'Rebecca Chen',
    role: 'Doctor',
    location: 'Hampstead',
    image: '/images/testimonials/rebecca.jpg',
    rating: 5,
    treatment: 'Lip Enhancement',
    treatmentId: 'lip-enhancement',
    quote: 'As a medical professional myself, I appreciate the attention to safety and technique. Beautiful results.',
    fullReview: 'I\'m very particular about who I trust with my face. The practitioner\'s medical background and artistic eye made all the difference. My lips look fuller but still completely natural. The clinic follows excellent protocols and the aftercare was exceptional.',
    date: '2024-08-01',
    dateFormatted: 'August 2024',
    verified: true,
    featured: false,
    video: null,
    helpful: { yes: 55, no: 1 },
    tags: ['medical-professional', 'lip-enhancement', 'safety'],
  },
  {
    id: 8,
    name: 'Priya Patel',
    role: 'Finance Manager',
    location: 'Richmond',
    image: '/images/testimonials/priya.jpg',
    rating: 5,
    treatment: 'HydraFacial Course',
    treatmentId: 'hydrafacial',
    quote: 'My monthly HydraFacials are the best investment I\'ve made in my skin. Always leave glowing!',
    fullReview: 'I\'ve been having monthly HydraFacials for the past year and my skin has completely transformed. The team remembers my preferences and customizes each treatment for me. It\'s become my self-care ritual and I look forward to every visit. The clinic atmosphere is so relaxing too.',
    date: '2024-07-20',
    dateFormatted: 'July 2024',
    verified: true,
    featured: false,
    video: null,
    helpful: { yes: 33, no: 0 },
    tags: ['regular-client', 'hydrafacial', 'skin-maintenance'],
  },
  {
    id: 9,
    name: 'Victoria Adams',
    role: 'Model',
    location: 'Fulham',
    image: '/images/testimonials/victoria.jpg',
    rating: 5,
    treatment: 'Full Face Rejuvenation',
    treatmentId: 'dermal-fillers',
    quote: 'The full face package exceeded all expectations. I look refreshed without looking overdone.',
    fullReview: 'As a model, maintaining a natural look is crucial for my career. The team created a bespoke treatment plan that addressed all my concerns while keeping me looking like myself, just better. The combination of anti-wrinkle, fillers, and skin treatments has given me incredible results.',
    date: '2024-07-05',
    dateFormatted: 'July 2024',
    verified: true,
    featured: true,
    video: '/videos/testimonials/victoria.mp4',
    helpful: { yes: 112, no: 7 },
    tags: ['full-face', 'combination-treatment', 'professional'],
  },
  {
    id: 10,
    name: 'Lauren Smith',
    role: 'Teacher',
    location: 'Wimbledon',
    image: '/images/testimonials/lauren.jpg',
    rating: 5,
    treatment: 'Bridal Package',
    treatmentId: 'hydrafacial',
    quote: 'Started my bridal journey here and looked absolutely radiant on my wedding day!',
    fullReview: 'I booked the bridal package 6 months before my wedding and it was the best decision. The team planned out a timeline of treatments that meant my skin was at its absolute best for the big day. The final HydraFacial the week before gave me the most amazing glow. Every bride needs this!',
    date: '2024-06-15',
    dateFormatted: 'June 2024',
    verified: true,
    featured: false,
    video: null,
    helpful: { yes: 78, no: 2 },
    tags: ['bridal', 'package', 'special-occasion'],
  },
];

// Get all testimonials
export const getAllTestimonials = () => testimonials;

// Get featured testimonials
export const getFeaturedTestimonials = () => testimonials.filter((t) => t.featured);

// Get testimonials by treatment
export const getTestimonialsByTreatment = (treatmentId) => 
  testimonials.filter((t) => t.treatmentId === treatmentId);

// Get testimonials with video
export const getVideoTestimonials = () => testimonials.filter((t) => t.video);

// Get testimonials with before/after
export const getBeforeAfterTestimonials = () => testimonials.filter((t) => t.beforeAfter);

// Calculate average rating
export const getAverageRating = () => {
  const total = testimonials.reduce((acc, t) => acc + t.rating, 0);
  return (total / testimonials.length).toFixed(1);
};

// Get total reviews count
export const getTotalReviews = () => testimonials.length;

// Stats for display
export const testimonialStats = {
  totalReviews: testimonials.length,
  averageRating: getAverageRating(),
  fiveStarPercentage: Math.round((testimonials.filter((t) => t.rating === 5).length / testimonials.length) * 100),
  wouldRecommend: 98,
};

export default testimonials;