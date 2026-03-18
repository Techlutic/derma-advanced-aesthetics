/**
 * PricingSection Component
 * ========================
 * Premium pricing display with treatment categories
 * 
 * Features:
 * - Treatment category tabs
 * - Price cards with glassmorphism
 * - "Most Popular" highlighted card
 * - Features checklist with animations
 * - Package savings calculator
 * - Finance options mention
 * 
 * @component
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import { SectionTitle, ScrollReveal, MagneticButton } from '../../common';
import PriceCard from './PriceCard';
import './PricingSection.css';

// Pricing data organized by category
const pricingData = {
  injectables: {
    title: 'Injectables',
    description: 'Premium anti-wrinkle and dermal filler treatments',
    treatments: [
      {
        id: 'botox-1',
        name: '1 Area Anti-Wrinkle',
        description: 'Target a single area such as forehead lines, frown lines, or crow\'s feet',
        price: 195,
        originalPrice: null,
        duration: '20 mins',
        features: [
          'Expert consultation',
          'Premium Botox product',
          'Precise injection technique',
          'Aftercare guidance',
          '2-week review included',
        ],
        popular: false,
      },
      {
        id: 'botox-3',
        name: '3 Areas Anti-Wrinkle',
        description: 'Complete upper face treatment - forehead, frown & crow\'s feet',
        price: 295,
        originalPrice: 375,
        duration: '30 mins',
        features: [
          'Full consultation',
          'Premium Botox product',
          'All 3 upper face areas',
          'Bespoke dosing',
          '2-week review included',
          'Touch-up if needed',
        ],
        popular: true,
        badge: 'Most Popular',
      },
      {
        id: 'lip-filler',
        name: 'Lip Enhancement',
        description: 'Natural lip augmentation using premium hyaluronic acid fillers',
        price: 275,
        originalPrice: null,
        duration: '45 mins',
        features: [
          'Detailed consultation',
          'Premium HA filler (0.5-1ml)',
          'Topical anaesthetic',
          'Natural-looking results',
          '2-week review',
        ],
        popular: false,
      },
      {
        id: 'dermal-filler',
        name: 'Dermal Filler',
        description: 'Restore volume to cheeks, jawline, or chin for facial harmony',
        price: 295,
        originalPrice: null,
        duration: '45 mins',
        perUnit: 'per ml',
        features: [
          'Face assessment',
          'Premium filler brands',
          'Multiple areas available',
          'Long-lasting results',
          'Review appointment',
        ],
        popular: false,
      },
    ],
  },
  skin: {
    title: 'Skin Treatments',
    description: 'Advanced skincare for radiant, healthy skin',
    treatments: [
      {
        id: 'hydrafacial',
        name: 'Signature HydraFacial',
        description: 'Deep cleanse, exfoliate, extract and hydrate for instant glow',
        price: 125,
        originalPrice: null,
        duration: '45 mins',
        features: [
          'Deep cleansing',
          'Gentle exfoliation',
          'Painless extractions',
          'Intense hydration',
          'LED light therapy',
        ],
        popular: false,
      },
      {
        id: 'hydrafacial-deluxe',
        name: 'Deluxe HydraFacial',
        description: 'Our signature facial plus boosters and lymphatic drainage',
        price: 175,
        originalPrice: 195,
        duration: '60 mins',
        features: [
          'All Signature benefits',
          'Customized boosters',
          'Lymphatic drainage',
          'Extended LED therapy',
          'Premium mask',
          'Take-home sample',
        ],
        popular: true,
        badge: 'Best Value',
      },
      {
        id: 'microneedling',
        name: 'Medical Microneedling',
        description: 'Stimulate collagen production for smoother, firmer skin',
        price: 195,
        originalPrice: null,
        duration: '60 mins',
        features: [
          'SkinPen device',
          'Topical numbing',
          'Hyaluronic serum',
          'Reduces scarring',
          'Improves texture',
        ],
        popular: false,
      },
      {
        id: 'chemical-peel',
        name: 'Chemical Peel',
        description: 'Targeted skin resurfacing for rejuvenated complexion',
        price: 95,
        originalPrice: null,
        duration: '30 mins',
        features: [
          'Skin analysis',
          'Customized peel',
          'Multiple strengths',
          'Brightening effect',
          'Aftercare kit',
        ],
        popular: false,
      },
    ],
  },
  advanced: {
    title: 'Advanced Treatments',
    description: 'Cutting-edge procedures for transformative results',
    treatments: [
      {
        id: 'profhilo',
        name: 'Profhilo',
        description: 'Bio-remodelling treatment for skin quality and hydration',
        price: 295,
        originalPrice: null,
        duration: '30 mins',
        features: [
          'Highest HA concentration',
          'Skin tightening',
          'Hydration boost',
          'Face, neck or hands',
          'Course of 2 recommended',
        ],
        popular: true,
        badge: 'Trending',
      },
      {
        id: 'profhilo-course',
        name: 'Profhilo Course (2)',
        description: 'Complete course for optimal skin remodelling results',
        price: 495,
        originalPrice: 590,
        duration: '2 sessions',
        features: [
          '2 treatment sessions',
          '4-week interval',
          'Maximum collagen boost',
          'Long-lasting results',
          'Review included',
          '£95 savings',
        ],
        popular: false,
      },
      {
        id: 'thread-lift',
        name: 'PDO Thread Lift',
        description: 'Non-surgical face lift for lifted, defined contours',
        price: 495,
        originalPrice: null,
        duration: '60 mins',
        features: [
          'Instant lifting effect',
          'Collagen stimulation',
          'Long-lasting results',
          'Minimal downtime',
          'Natural enhancement',
        ],
        popular: false,
      },
      {
        id: 'polynucleotides',
        name: 'Polynucleotides',
        description: 'Next-generation bio-stimulator for skin regeneration',
        price: 295,
        originalPrice: null,
        duration: '30 mins',
        features: [
          'DNA-based treatment',
          'Tissue regeneration',
          'Improves skin quality',
          'Under-eye specialist',
          'Course available',
        ],
        popular: false,
      },
    ],
  },
  packages: {
    title: 'Packages',
    description: 'Curated treatment combinations for best results & value',
    treatments: [
      {
        id: 'bridal',
        name: 'Bridal Glow Package',
        description: 'Look radiant on your special day with our curated treatments',
        price: 495,
        originalPrice: 595,
        duration: '3 sessions',
        features: [
          '3 HydraFacial treatments',
          'Skin consultation',
          'Treatment timeline',
          'Pre-wedding facial',
          'Emergency kit',
          '£100 savings',
        ],
        popular: true,
        badge: 'Popular',
      },
      {
        id: 'full-face',
        name: 'Full Face Rejuvenation',
        description: 'Complete anti-aging treatment for comprehensive results',
        price: 750,
        originalPrice: 895,
        duration: 'Multi-session',
        features: [
          '3 areas anti-wrinkle',
          '1ml dermal filler',
          'Skin booster treatment',
          'HydraFacial',
          'Skincare consultation',
          '£145 savings',
        ],
        popular: false,
      },
      {
        id: 'skin-transformation',
        name: 'Skin Transformation',
        description: '3-month journey to your best skin ever',
        price: 650,
        originalPrice: 780,
        duration: '3 months',
        features: [
          '3 Microneedling sessions',
          '3 Chemical peels',
          'Medical-grade skincare',
          'Progress photos',
          'Dedicated support',
          '£130 savings',
        ],
        popular: false,
      },
      {
        id: 'mens-refresh',
        name: 'Men\'s Refresh',
        description: 'Subtle, natural treatments designed for men',
        price: 395,
        originalPrice: 470,
        duration: '2 sessions',
        features: [
          '3 areas anti-wrinkle',
          'HydraFacial',
          'Skincare starter kit',
          'Discreet service',
          'Natural results',
          '£75 savings',
        ],
        popular: false,
      },
    ],
  },
};

// Category tabs
const categories = [
  { id: 'injectables', label: 'Injectables', icon: '💉' },
  { id: 'skin', label: 'Skin', icon: '✨' },
  { id: 'advanced', label: 'Advanced', icon: '🔬' },
  { id: 'packages', label: 'Packages', icon: '🎁' },
];

const PricingSection = ({
  id = 'pricing',
  className = '',
}) => {
  const [activeCategory, setActiveCategory] = useState('injectables');
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);

  const tabRefs = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // Update tab indicator position
  useEffect(() => {
    const activeIndex = categories.findIndex(cat => cat.id === activeCategory);
    const activeTab = tabRefs.current[activeIndex];

    if (activeTab) {
      setIndicatorStyle({
        width: activeTab.offsetWidth,
        transform: `translateX(${activeTab.offsetLeft}px)`,
      });
    }
  }, [activeCategory]);

  // Handle category change
  const handleCategoryChange = (categoryId) => {
    if (categoryId === activeCategory) return;

    setIsAnimating(true);
    setActiveCategory(categoryId);

    setTimeout(() => setIsAnimating(false), 400);
  };

  // Get active category data
  const activeCategoryData = pricingData[activeCategory];

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`pricing-section section section--cream ${isVisible ? 'pricing-section--visible' : ''} ${className}`}
    >
      <div className="container">
        {/* Section Header */}
        <ScrollReveal animation="fadeUp">
          <SectionTitle
            eyebrow="Transparent Pricing"
            title="Investment in Yourself"
            subtitle="Quality treatments at fair prices. All prices include consultation, treatment, and aftercare."
            align="center"
          />
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal animation="fadeUp" delay={100}>
          <div className="pricing-section__tabs">
            <div className="pricing-section__tabs-container">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  ref={el => tabRefs.current[index] = el}
                  className={`pricing-section__tab ${activeCategory === category.id ? 'pricing-section__tab--active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                  aria-selected={activeCategory === category.id}
                  role="tab"
                >
                  <span className="pricing-section__tab-icon">{category.icon}</span>
                  <span className="pricing-section__tab-label">{category.label}</span>
                </button>
              ))}

              {/* Sliding indicator */}
              <div
                className="pricing-section__tab-indicator"
                style={indicatorStyle}
                aria-hidden="true"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Category Description */}
        <div className={`pricing-section__category-info ${isAnimating ? 'pricing-section__category-info--animating' : ''}`}>
          <p className="pricing-section__category-description">
            {activeCategoryData.description}
          </p>
        </div>

        {/* Pricing Grid */}
        <div className={`pricing-section__grid ${isAnimating ? 'pricing-section__grid--animating' : ''}`}>
          {activeCategoryData.treatments.map((treatment, index) => (
            <ScrollReveal
              key={treatment.id}
              animation="fadeUp"
              delay={prefersReducedMotion ? 0 : index * 100}
              className={`pricing-section__item ${treatment.popular ? 'pricing-section__item--popular' : ''}`}
            >
              <PriceCard treatment={treatment} />
            </ScrollReveal>
          ))}
        </div>

        {/* Additional Info */}
        <ScrollReveal animation="fadeUp" delay={300}>
          <div className="pricing-section__info">
            <div className="pricing-section__info-card">
              <div className="pricing-section__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="pricing-section__info-content">
                <h4>Quality Guarantee</h4>
                <p>We only use premium, FDA-approved products from trusted brands.</p>
              </div>
            </div>

            <div className="pricing-section__info-card">
              <div className="pricing-section__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="pricing-section__info-content">
                <h4>0% Finance Available</h4>
                <p>Spread the cost with our flexible payment plans. Apply at consultation.</p>
              </div>
            </div>

            <div className="pricing-section__info-card">
              <div className="pricing-section__info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="pricing-section__info-content">
                <h4>Free Consultations</h4>
                <p>Book a no-obligation consultation to discuss your goals and options.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal animation="fadeUp" delay={400}>
          <div className="pricing-section__cta">
            <p className="pricing-section__cta-text">
              Not sure which treatment is right for you?
            </p>
            <div className="pricing-section__cta-buttons">
              <MagneticButton
                href="#quiz"
                variant="primary"
                size="lg"
              >
                Take Our Quiz
              </MagneticButton>
              <MagneticButton
                href="#contact"
                variant="outline"
                size="lg"
              >
                Book Consultation
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Background decoration */}
      <div className="pricing-section__bg" aria-hidden="true">
        <div className="pricing-section__bg-shape pricing-section__bg-shape--1" />
        <div className="pricing-section__bg-shape pricing-section__bg-shape--2" />
      </div>
    </section>
  );
};

export default PricingSection;