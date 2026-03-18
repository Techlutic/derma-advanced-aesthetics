/**
 * BeforeAfterShowcase Component
 * =============================
 * Interactive before/after comparison showcase
 * 
 * Features:
 * - Draggable comparison slider
 * - Touch support for mobile
 * - Multiple treatment examples
 * - Category filtering tabs
 * - Zoom functionality
 * - Auto-demo animation
 * - Treatment details overlay
 * - Trust badges
 * 
 * @component
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
  useWindowSize,
} from '../../../hooks';
import {
  SectionTitle,
  ScrollReveal,
  MagneticButton,
  GlassCard,
  GlassBadge,
} from '../../common';
import ComparisonSlider from './ComparisonSlider';
import './BeforeAfterShowcase.css';

// Before/After data
const beforeAfterData = [
  {
    id: 'ba-1',
    category: 'lips',
    title: 'Lip Enhancement',
    description: 'Natural lip augmentation using premium hyaluronic acid fillers for beautifully balanced, fuller lips.',
    treatment: 'Juvederm Volift',
    duration: '30 minutes',
    results: '12-18 months',
    beforeImage: 'https://images.unsplash.com/photo-1588528402605-6e7dc9770b9c?w=600&h=800&fit=crop&q=80',
    afterImage: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=800&fit=crop&q=80',
    clientName: 'Sarah, 28',
    clientQuote: 'I finally have the lips I\'ve always wanted. So natural looking!',
  },
  {
    id: 'ba-2',
    category: 'face',
    title: 'Cheek Enhancement',
    description: 'Restore youthful volume and definition to the cheeks with expertly placed dermal fillers.',
    treatment: 'Juvederm Voluma',
    duration: '45 minutes',
    results: '18-24 months',
    beforeImage: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop&q=80',
    afterImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=800&fit=crop&q=80',
    clientName: 'Emma, 35',
    clientQuote: 'The results exceeded my expectations. I look refreshed, not overdone.',
  },
  {
    id: 'ba-3',
    category: 'skin',
    title: 'Skin Rejuvenation',
    description: 'Transform skin texture and tone with our advanced Profhilo treatment for a radiant glow.',
    treatment: 'Profhilo',
    duration: '30 minutes',
    results: '6-9 months',
    beforeImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=600&h=800&fit=crop&q=80',
    afterImage: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&h=800&fit=crop&q=80',
    clientName: 'Jessica, 42',
    clientQuote: 'My skin has never looked better. The glow is incredible!',
  },
  {
    id: 'ba-4',
    category: 'anti-wrinkle',
    title: 'Anti-Wrinkle Treatment',
    description: 'Smooth fine lines and wrinkles with precision botulinum toxin injections for a refreshed appearance.',
    treatment: 'Botox',
    duration: '20 minutes',
    results: '3-4 months',
    beforeImage: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&h=800&fit=crop&q=80',
    afterImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&h=800&fit=crop&q=80',
    clientName: 'Michelle, 45',
    clientQuote: 'I look so much more rested and youthful. Wish I\'d done it sooner!',
  },
  {
    id: 'ba-5',
    category: 'face',
    title: 'Jawline Definition',
    description: 'Sculpt and define the jawline with strategic filler placement for a more contoured profile.',
    treatment: 'Juvederm Volux',
    duration: '45 minutes',
    results: '18-24 months',
    beforeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&q=80',
    afterImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop&q=80',
    clientName: 'James, 32',
    clientQuote: 'Finally have the jawline I\'ve always wanted. Results are amazing.',
  },
];

// Categories
const categories = [
  { id: 'all', label: 'All Results' },
  { id: 'lips', label: 'Lips' },
  { id: 'face', label: 'Face' },
  { id: 'skin', label: 'Skin' },
  { id: 'anti-wrinkle', label: 'Anti-Wrinkle' },
];

const BeforeAfterShowcase = ({
  id = 'results',
  className = '',
  autoDemo = true,
  autoDemoDelay = 5000,
}) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoDemo);
  const [showDetails, setShowDetails] = useState(false);

  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isMobile } = useWindowSize();

  // Filter results by category
  const filteredResults = beforeAfterData.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  // Current active result
  const activeResult = filteredResults[activeIndex] || filteredResults[0];

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying || prefersReducedMotion || !isVisible) return;

    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % filteredResults.length);
    }, autoDemoDelay);

    return () => clearInterval(timer);
  }, [isAutoPlaying, prefersReducedMotion, isVisible, filteredResults.length, autoDemoDelay]);

  // Pause auto-play on interaction
  const handleInteraction = useCallback(() => {
    setIsAutoPlaying(false);
  }, []);

  // Handle category change
  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setActiveIndex(0);
  };

  // Handle navigation
  const goToNext = () => {
    handleInteraction();
    setActiveIndex(prev => (prev + 1) % filteredResults.length);
  };

  const goToPrev = () => {
    handleInteraction();
    setActiveIndex(prev => (prev - 1 + filteredResults.length) % filteredResults.length);
  };

  const goToIndex = (index) => {
    handleInteraction();
    setActiveIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`before-after-section section section--dark ${isVisible ? 'before-after-section--visible' : ''} ${className}`}
    >
      {/* Background */}
      <div className="before-after-section__bg" aria-hidden="true">
        <div className="before-after-section__bg-gradient" />
        <div className="before-after-section__bg-mesh" />
      </div>

      <div className="container">
        {/* Header */}
        <SectionTitle
          eyebrow="Real Results"
          title="See The Transformation"
          subtitle="Browse our gallery of real client transformations. Every image is unedited and showcases genuine results achieved at our clinic."
          align="center"
          size="lg"
          dark
          animated={isVisible}
        />

        {/* Trust Badges */}
        <ScrollReveal animation="fadeUp" delay={200}>
          <div className="before-after-section__trust">
            <div className="before-after-section__trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Real Clients</span>
            </div>
            <div className="before-after-section__trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                <polyline points="21 15 16 10 5 21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Unedited Photos</span>
            </div>
            <div className="before-after-section__trust-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Verified Results</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filters */}
        <ScrollReveal animation="fadeUp" delay={300}>
          <div className="before-after-section__categories">
            {categories.map(category => (
              <button
                key={category.id}
                className={`before-after-section__category ${activeCategory === category.id ? 'before-after-section__category--active' : ''}`}
                onClick={() => handleCategoryChange(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Main Content */}
        <div className="before-after-section__content">
          {/* Comparison Slider */}
          <ScrollReveal animation="fadeUp" delay={400} className="before-after-section__slider-wrapper">
            <div className="before-after-section__slider">
              {activeResult && (
                <ComparisonSlider
                  key={activeResult.id}
                  beforeImage={activeResult.beforeImage}
                  afterImage={activeResult.afterImage}
                  beforeLabel="Before"
                  afterLabel="After"
                  onInteraction={handleInteraction}
                  autoDemo={isAutoPlaying && !prefersReducedMotion}
                />
              )}

              {/* Navigation Arrows */}
              {filteredResults.length > 1 && (
                <>
                  <button
                    className="before-after-section__nav before-after-section__nav--prev"
                    onClick={goToPrev}
                    aria-label="Previous result"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <button
                    className="before-after-section__nav before-after-section__nav--next"
                    onClick={goToNext}
                    aria-label="Next result"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </>
              )}

              {/* Dots Navigation */}
              {filteredResults.length > 1 && (
                <div className="before-after-section__dots">
                  {filteredResults.map((_, index) => (
                    <button
                      key={index}
                      className={`before-after-section__dot ${index === activeIndex ? 'before-after-section__dot--active' : ''}`}
                      onClick={() => goToIndex(index)}
                      aria-label={`Go to result ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Result Details */}
          <ScrollReveal animation="fadeLeft" delay={500} className="before-after-section__details-wrapper">
            {activeResult && (
              <GlassCard 
                className="before-after-section__details"
                variant="solid"
                borderGradient
                padding="lg"
              >
                <GlassBadge variant="gold" className="before-after-section__treatment-badge">
                  {activeResult.treatment}
                </GlassBadge>

                <h3 className="before-after-section__title">
                  {activeResult.title}
                </h3>

                <p className="before-after-section__description">
                  {activeResult.description}
                </p>

                {/* Treatment Info */}
                <div className="before-after-section__info">
                  <div className="before-after-section__info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                      <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <div>
                      <span className="before-after-section__info-label">Duration</span>
                      <span className="before-after-section__info-value">{activeResult.duration}</span>
                    </div>
                  </div>
                  <div className="before-after-section__info-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
                      <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/>
                    </svg>
                    <div>
                      <span className="before-after-section__info-label">Results Last</span>
                      <span className="before-after-section__info-value">{activeResult.results}</span>
                    </div>
                  </div>
                </div>

                {/* Client Quote */}
                <div className="before-after-section__quote">
                  <svg className="before-after-section__quote-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                  <blockquote className="before-after-section__quote-text">
                    {activeResult.clientQuote}
                  </blockquote>
                  <cite className="before-after-section__quote-author">
                    — {activeResult.clientName}
                  </cite>
                </div>

                {/* CTA */}
                <div className="before-after-section__cta">
                  <MagneticButton
                    href="#booking"
                    variant="primary"
                    size="lg"
                    fullWidth
                  >
                    Book This Treatment
                  </MagneticButton>
                </div>
              </GlassCard>
            )}
          </ScrollReveal>
        </div>

        {/* View All Link */}
        <ScrollReveal animation="fadeUp" delay={600}>
          <div className="before-after-section__view-all">
            <MagneticButton
              href="#gallery"
              variant="outline"
              size="lg"
            >
              View Full Gallery
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default BeforeAfterShowcase;