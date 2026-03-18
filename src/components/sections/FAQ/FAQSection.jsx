/**
 * FAQSection Component
 * ====================
 * Frequently asked questions with elegant accordion
 * 
 * Features:
 * - Category grouping
 * - Smooth expand/collapse
 * - Search functionality
 * - Animated icons
 * - Popular questions highlighted
 * - "Still have questions?" CTA
 * 
 * @component
 */

import React, { useState, useMemo } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import { SectionTitle, ScrollReveal, MagneticButton } from '../../common';
import FAQAccordion from './FAQAccordion';
import './FAQSection.css';

// FAQ data organized by category
const faqData = {
  general: {
    title: 'General Questions',
    icon: '❓',
    questions: [
      {
        id: 'what-expect',
        question: 'What should I expect during my first visit?',
        answer: 'Your first visit begins with a comprehensive consultation where we discuss your concerns, goals, and medical history. We\'ll examine the areas you\'d like to address and create a personalized treatment plan. There\'s no pressure to proceed on the day - we want you to feel completely comfortable with your decision.',
        popular: true,
      },
      {
        id: 'how-long',
        question: 'How long do results typically last?',
        answer: 'Results vary depending on the treatment. Anti-wrinkle injections typically last 3-4 months, dermal fillers 6-18 months depending on the area and product used, and skin treatments provide cumulative benefits over time. During your consultation, we\'ll give you a realistic timeline for your specific treatment.',
        popular: true,
      },
      {
        id: 'safe',
        question: 'Are the treatments safe?',
        answer: 'All our treatments are performed by qualified medical professionals using FDA-approved products. We follow strict safety protocols and only use premium products from reputable manufacturers. During your consultation, we\'ll discuss any potential risks and ensure you\'re a suitable candidate.',
        popular: false,
      },
      {
        id: 'age-limit',
        question: 'Is there an age limit for treatments?',
        answer: 'We treat clients aged 18 and over. For clients under 25, we take extra care to ensure treatments are appropriate and that expectations are realistic. There\'s no upper age limit - many of our clients are in their 60s, 70s, and beyond.',
        popular: false,
      },
    ],
  },
  treatments: {
    title: 'Treatment Questions',
    icon: '💉',
    questions: [
      {
        id: 'painful',
        question: 'Do the treatments hurt?',
        answer: 'Most clients describe the treatments as mildly uncomfortable rather than painful. We use various techniques to minimize discomfort, including topical numbing creams, ice, and products that contain lidocaine. Many clients are pleasantly surprised at how comfortable the experience is.',
        popular: true,
      },
      {
        id: 'downtime',
        question: 'Is there any downtime after treatment?',
        answer: 'Most injectable treatments have minimal to no downtime - you can return to normal activities immediately. You may experience some swelling, redness, or bruising which typically resolves within a few days. We\'ll provide detailed aftercare instructions and let you know what to expect for your specific treatment.',
        popular: true,
      },
      {
        id: 'natural',
        question: 'Will I still look like myself?',
        answer: 'Absolutely! Our philosophy is "enhanced, not changed." We specialize in subtle, natural-looking results that enhance your features while maintaining your unique characteristics. We\'d rather under-treat than over-treat, and we can always add more product if needed.',
        popular: true,
      },
      {
        id: 'combine',
        question: 'Can I combine multiple treatments?',
        answer: 'Yes, many treatments complement each other beautifully. During your consultation, we\'ll create a comprehensive treatment plan that may include multiple procedures. Some treatments can be done in the same session, while others may be scheduled separately for optimal results.',
        popular: false,
      },
    ],
  },
  booking: {
    title: 'Booking & Payment',
    icon: '📅',
    questions: [
      {
        id: 'consultation-cost',
        question: 'Do you charge for consultations?',
        answer: 'We offer complimentary consultations for all new clients. This allows you to meet us, discuss your concerns, and receive professional recommendations with no obligation. If you decide to proceed with treatment on the same day, we can often accommodate this.',
        popular: false,
      },
      {
        id: 'payment',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit and debit cards, bank transfers, and cash. We also offer 0% finance options through our partner providers, allowing you to spread the cost of treatments. Finance applications can be completed quickly during your consultation.',
        popular: false,
      },
      {
        id: 'cancel',
        question: 'What is your cancellation policy?',
        answer: 'We ask for at least 24 hours\' notice for cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee. We understand that emergencies happen and will always try to be flexible in genuine circumstances.',
        popular: false,
      },
      {
        id: 'book-specific',
        question: 'Can I book with a specific practitioner?',
        answer: 'Yes, you can request a specific practitioner when booking. Each team member has their own areas of expertise, and we\'re happy to match you with the practitioner best suited to your needs. You can view our team profiles on the website.',
        popular: false,
      },
    ],
  },
  aftercare: {
    title: 'Aftercare',
    icon: '🩹',
    questions: [
      {
        id: 'aftercare',
        question: 'What aftercare do I need to follow?',
        answer: 'We provide detailed aftercare instructions for each treatment. General guidelines include avoiding strenuous exercise for 24-48 hours, staying hydrated, avoiding extreme heat (saunas, hot baths), and being gentle with treated areas. Specific instructions will be provided after your treatment.',
        popular: false,
      },
      {
        id: 'side-effects',
        question: 'What if I experience side effects?',
        answer: 'Mild side effects like swelling and bruising are normal and resolve quickly. We provide 24/7 aftercare support, so if you have any concerns at all, please contact us immediately. Our team is always available to advise and, if necessary, see you for a review.',
        popular: true,
      },
      {
        id: 'follow-up',
        question: 'Do you offer follow-up appointments?',
        answer: 'Yes, we include a complimentary review appointment (usually 2 weeks after treatment) to assess your results and make any necessary adjustments. This is an important part of our commitment to your satisfaction and safety.',
        popular: false,
      },
      {
        id: 'unhappy',
        question: 'What if I\'m not happy with my results?',
        answer: 'Your satisfaction is our priority. If you\'re not happy with your results, please let us know at your review appointment. Hyaluronic acid fillers can be adjusted or dissolved if needed. We\'ll work with you to achieve the results you want.',
        popular: false,
      },
    ],
  },
};

// All categories for tabs
const categories = [
  { id: 'all', label: 'All Questions' },
  { id: 'general', label: 'General' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'booking', label: 'Booking' },
  { id: 'aftercare', label: 'Aftercare' },
];

const FAQSection = ({
  id = 'faq',
  className = '',
  showSearch = true,
  showCategories = true,
}) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState([]);

  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // Filter and flatten questions based on search and category
  const filteredQuestions = useMemo(() => {
    let questions = [];

    // Gather questions from categories
    const categoryKeys = activeCategory === 'all' 
      ? Object.keys(faqData) 
      : [activeCategory];

    categoryKeys.forEach(key => {
      if (faqData[key]) {
        const categoryQuestions = faqData[key].questions.map(q => ({
          ...q,
          category: key,
          categoryTitle: faqData[key].title,
        }));
        questions = [...questions, ...categoryQuestions];
      }
    });

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      questions = questions.filter(q => 
        q.question.toLowerCase().includes(query) ||
        q.answer.toLowerCase().includes(query)
      );
    }

    // Sort to show popular first
    questions.sort((a, b) => {
      if (a.popular && !b.popular) return -1;
      if (!a.popular && b.popular) return 1;
      return 0;
    });

    return questions;
  }, [activeCategory, searchQuery]);

  // Toggle accordion item
  const toggleItem = (itemId) => {
    setOpenItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  // Handle search
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setOpenItems([]); // Close all when searching
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setOpenItems([]);
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`faq-section section section--pearl ${isVisible ? 'faq-section--visible' : ''} ${className}`}
    >
      <div className="container">
        {/* Section Header */}
        <ScrollReveal animation="fadeUp">
          <SectionTitle
            eyebrow="FAQs"
            title="Common Questions"
            subtitle="Find answers to frequently asked questions about our treatments, procedures, and policies."
            align="center"
          />
        </ScrollReveal>

        {/* Search */}
        {showSearch && (
          <ScrollReveal animation="fadeUp" delay={100}>
            <div className="faq-section__search">
              <div className="faq-section__search-container">
                <svg className="faq-section__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8" strokeWidth="2" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  className="faq-section__search-input"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={handleSearch}
                  aria-label="Search frequently asked questions"
                />
                {searchQuery && (
                  <button
                    className="faq-section__search-clear"
                    onClick={clearSearch}
                    aria-label="Clear search"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
                      <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Category Tabs */}
        {showCategories && (
          <ScrollReveal animation="fadeUp" delay={150}>
            <div className="faq-section__categories">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`faq-section__category ${activeCategory === category.id ? 'faq-section__category--active' : ''}`}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setOpenItems([]);
                  }}
                  aria-selected={activeCategory === category.id}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Results Count (when searching) */}
        {searchQuery && (
          <div className="faq-section__results-count">
            <p>
              {filteredQuestions.length} {filteredQuestions.length === 1 ? 'result' : 'results'} found
            </p>
          </div>
        )}

        {/* FAQ List */}
        <div className="faq-section__list">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, index) => (
              <ScrollReveal
                key={item.id}
                animation="fadeUp"
                delay={prefersReducedMotion ? 0 : 50 + index * 30}
              >
                <FAQAccordion
                  item={item}
                  isOpen={openItems.includes(item.id)}
                  onToggle={() => toggleItem(item.id)}
                  showCategory={activeCategory === 'all'}
                />
              </ScrollReveal>
            ))
          ) : (
            <div className="faq-section__no-results">
              <div className="faq-section__no-results-icon">🔍</div>
              <h4>No questions found</h4>
              <p>Try adjusting your search or browse by category.</p>
              <button onClick={clearSearch} className="faq-section__clear-btn">
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Still have questions CTA */}
        <ScrollReveal animation="fadeUp" delay={300}>
          <div className="faq-section__cta">
            <div className="faq-section__cta-content">
              <div className="faq-section__cta-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="faq-section__cta-text">
                <h3>Still have questions?</h3>
                <p>Our team is here to help. Get in touch and we'll respond as soon as possible.</p>
              </div>
            </div>
            <div className="faq-section__cta-buttons">
              <MagneticButton
                href="#contact"
                variant="primary"
                size="lg"
              >
                Contact Us
              </MagneticButton>
              <MagneticButton
                variant="outline"
                size="lg"
                onClick={() => {
                  // Trigger chat widget
                  console.log('Open chat');
                }}
              >
                Live Chat
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Background */}
      <div className="faq-section__bg" aria-hidden="true">
        <div className="faq-section__bg-pattern" />
      </div>
    </section>
  );
};

export default FAQSection;