/**
 * FAQ Data
 * ========
 * Frequently asked questions organized by category
 */

export const faqCategories = [
  { id: 'all', label: 'All Questions', icon: '❓' },
  { id: 'general', label: 'General', icon: '💬' },
  { id: 'treatments', label: 'Treatments', icon: '💉' },
  { id: 'booking', label: 'Booking & Payment', icon: '📅' },
  { id: 'aftercare', label: 'Aftercare', icon: '🩹' },
  { id: 'safety', label: 'Safety', icon: '🛡️' },
];

export const faqs = [
  // General Questions
  {
    id: 'what-expect',
    category: 'general',
    question: 'What should I expect during my first visit?',
    answer: 'Your first visit begins with a comprehensive consultation where we discuss your concerns, goals, and medical history. We\'ll examine the areas you\'d like to address and create a personalized treatment plan. There\'s no pressure to proceed on the day - we want you to feel completely comfortable with your decision.',
    popular: true,
    order: 1,
  },
  {
    id: 'how-long-results',
    category: 'general',
    question: 'How long do results typically last?',
    answer: 'Results vary depending on the treatment. Anti-wrinkle injections typically last 3-4 months, dermal fillers 6-18 months depending on the area and product used, and skin treatments provide cumulative benefits over time. During your consultation, we\'ll give you a realistic timeline for your specific treatment.',
    popular: true,
    order: 2,
  },
  {
    id: 'age-limit',
    category: 'general',
    question: 'Is there an age limit for treatments?',
    answer: 'We treat clients aged 18 and over. For clients under 25, we take extra care to ensure treatments are appropriate and that expectations are realistic. There\'s no upper age limit - many of our clients are in their 60s, 70s, and beyond.',
    popular: false,
    order: 3,
  },
  {
    id: 'male-treatments',
    category: 'general',
    question: 'Do you treat male clients?',
    answer: 'Absolutely! We have a growing number of male clients and practitioners experienced in male aesthetics. Treatments are tailored to maintain masculine features while addressing your concerns. We offer a discreet, professional service for all clients.',
    popular: false,
    order: 4,
  },

  // Treatment Questions
  {
    id: 'painful',
    category: 'treatments',
    question: 'Do the treatments hurt?',
    answer: 'Most clients describe the treatments as mildly uncomfortable rather than painful. We use various techniques to minimize discomfort, including topical numbing creams, ice, and products that contain lidocaine. Many clients are pleasantly surprised at how comfortable the experience is.',
    popular: true,
    order: 1,
  },
  {
    id: 'downtime',
    category: 'treatments',
    question: 'Is there any downtime after treatment?',
    answer: 'Most injectable treatments have minimal to no downtime - you can return to normal activities immediately. You may experience some swelling, redness, or bruising which typically resolves within a few days. We\'ll provide detailed aftercare instructions and let you know what to expect for your specific treatment.',
    popular: true,
    order: 2,
  },
  {
    id: 'natural-look',
    category: 'treatments',
    question: 'Will I still look like myself?',
    answer: 'Absolutely! Our philosophy is "enhanced, not changed." We specialize in subtle, natural-looking results that enhance your features while maintaining your unique characteristics. We\'d rather under-treat than over-treat, and we can always add more product if needed.',
    popular: true,
    order: 3,
  },
  {
    id: 'combine-treatments',
    category: 'treatments',
    question: 'Can I combine multiple treatments?',
    answer: 'Yes, many treatments complement each other beautifully. During your consultation, we\'ll create a comprehensive treatment plan that may include multiple procedures. Some treatments can be done in the same session, while others may be scheduled separately for optimal results.',
    popular: false,
    order: 4,
  },
  {
    id: 'products-used',
    category: 'treatments',
    question: 'What products do you use?',
    answer: 'We exclusively use premium, FDA-approved products from industry-leading brands including Allergan (Botox, Juvederm), Galderma (Restylane), and Merz (Radiesse). All our products are sourced directly from the manufacturers to ensure authenticity and safety.',
    popular: false,
    order: 5,
  },
  {
    id: 'filler-dissolved',
    category: 'treatments',
    question: 'Can fillers be dissolved if I don\'t like the results?',
    answer: 'Yes, hyaluronic acid-based fillers (which we primarily use) can be dissolved using an enzyme called hyaluronidase. This provides an added safety net, though it\'s rarely needed when treatments are performed by experienced practitioners.',
    popular: false,
    order: 6,
  },

  // Booking & Payment
  {
    id: 'consultation-cost',
    category: 'booking',
    question: 'Do you charge for consultations?',
    answer: 'We offer complimentary consultations for all new clients. This allows you to meet us, discuss your concerns, and receive professional recommendations with no obligation. If you decide to proceed with treatment on the same day, we can often accommodate this.',
    popular: true,
    order: 1,
  },
  {
    id: 'payment-methods',
    category: 'booking',
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit and debit cards, bank transfers, and cash. We also offer 0% finance options through our partner providers, allowing you to spread the cost of treatments. Finance applications can be completed quickly during your consultation.',
    popular: false,
    order: 2,
  },
  {
    id: 'cancellation',
    category: 'booking',
    question: 'What is your cancellation policy?',
    answer: 'We ask for at least 24 hours\' notice for cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee. We understand that emergencies happen and will always try to be flexible in genuine circumstances.',
    popular: false,
    order: 3,
  },
  {
    id: 'book-specific-practitioner',
    category: 'booking',
    question: 'Can I book with a specific practitioner?',
    answer: 'Yes, you can request a specific practitioner when booking. Each team member has their own areas of expertise, and we\'re happy to match you with the practitioner best suited to your needs. You can view our team profiles on the website.',
    popular: false,
    order: 4,
  },
  {
    id: 'deposit',
    category: 'booking',
    question: 'Do I need to pay a deposit?',
    answer: 'For new clients, we require a small refundable deposit (£50) to secure your appointment. This is deducted from your treatment cost or refunded if you cancel with adequate notice. This helps us manage our schedule effectively and reduce no-shows.',
    popular: false,
    order: 5,
  },

  // Aftercare
  {
    id: 'aftercare-instructions',
    category: 'aftercare',
    question: 'What aftercare do I need to follow?',
    answer: 'We provide detailed aftercare instructions for each treatment. General guidelines include avoiding strenuous exercise for 24-48 hours, staying hydrated, avoiding extreme heat (saunas, hot baths), and being gentle with treated areas. Specific instructions will be provided after your treatment.',
    popular: true,
    order: 1,
  },
  {
    id: 'side-effects',
    category: 'aftercare',
    question: 'What if I experience side effects?',
    answer: 'Mild side effects like swelling and bruising are normal and resolve quickly. We provide 24/7 aftercare support, so if you have any concerns at all, please contact us immediately. Our team is always available to advise and, if necessary, see you for a review.',
    popular: true,
    order: 2,
  },
  {
    id: 'follow-up',
    category: 'aftercare',
    question: 'Do you offer follow-up appointments?',
    answer: 'Yes, we include a complimentary review appointment (usually 2 weeks after treatment) to assess your results and make any necessary adjustments. This is an important part of our commitment to your satisfaction and safety.',
    popular: false,
    order: 3,
  },
  {
    id: 'unhappy-results',
    category: 'aftercare',
    question: 'What if I\'m not happy with my results?',
    answer: 'Your satisfaction is our priority. If you\'re not happy with your results, please let us know at your review appointment. Hyaluronic acid fillers can be adjusted or dissolved if needed. We\'ll work with you to achieve the results you want.',
    popular: false,
    order: 4,
  },
  {
    id: 'exercise-after',
    category: 'aftercare',
    question: 'When can I exercise after treatment?',
    answer: 'For most injectable treatments, we recommend avoiding strenuous exercise for 24-48 hours. This helps minimize swelling and bruising. Light activities like walking are usually fine. We\'ll give you specific guidance based on your treatment.',
    popular: false,
    order: 5,
  },

  // Safety
  {
    id: 'safe-treatments',
    category: 'safety',
    question: 'Are the treatments safe?',
    answer: 'All our treatments are performed by qualified medical professionals using FDA-approved products. We follow strict safety protocols and only use premium products from reputable manufacturers. During your consultation, we\'ll discuss any potential risks and ensure you\'re a suitable candidate.',
    popular: true,
    order: 1,
  },
  {
    id: 'qualifications',
    category: 'safety',
    question: 'What qualifications do your practitioners have?',
    answer: 'Our team includes doctors and nurses with advanced qualifications in aesthetic medicine. All practitioners are registered with their respective professional bodies and regularly update their skills through ongoing training. You can view individual practitioner qualifications on our team page.',
    popular: false,
    order: 2,
  },
  {
    id: 'cqc-registered',
    category: 'safety',
    question: 'Is the clinic registered and regulated?',
    answer: 'Yes, we are fully CQC registered and comply with all relevant healthcare regulations. We maintain the highest standards of hygiene, safety, and patient care. Our registration details are displayed in the clinic and on our website.',
    popular: false,
    order: 3,
  },
  {
    id: 'allergic-reaction',
    category: 'safety',
    question: 'What if I have an allergic reaction?',
    answer: 'Allergic reactions are rare with the products we use. However, we always have emergency protocols and medications on hand. During your consultation, we\'ll review your medical history and allergies to minimize any risks.',
    popular: false,
    order: 4,
  },
  {
    id: 'pregnancy',
    category: 'safety',
    question: 'Can I have treatments if I\'m pregnant or breastfeeding?',
    answer: 'We don\'t perform injectable treatments on pregnant or breastfeeding clients as a precaution. Some skin treatments may still be suitable - please discuss your situation during your consultation. We\'ll be happy to see you after you\'ve finished breastfeeding.',
    popular: false,
    order: 5,
  },
];

// Get all FAQs
export const getAllFaqs = () => faqs;

// Get FAQs by category
export const getFaqsByCategory = (categoryId) => {
  if (categoryId === 'all') return faqs.sort((a, b) => a.order - b.order);
  return faqs.filter((f) => f.category === categoryId).sort((a, b) => a.order - b.order);
};

// Get popular FAQs
export const getPopularFaqs = () => faqs.filter((f) => f.popular).sort((a, b) => a.order - b.order);

// Search FAQs
export const searchFaqs = (query) => {
  const lowerQuery = query.toLowerCase();
  return faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(lowerQuery) ||
      f.answer.toLowerCase().includes(lowerQuery)
  );
};

// Get FAQ by ID
export const getFaqById = (id) => faqs.find((f) => f.id === id);

export default faqs;