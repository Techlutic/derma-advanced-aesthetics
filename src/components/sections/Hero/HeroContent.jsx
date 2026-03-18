/**
 * HeroContent Component
 * =====================
 * Main content area of the hero section
 * 
 * Features:
 * - Animated badge
 * - Split text title animation
 * - Rotating words
 * - Subtitle
 * - CTA buttons
 * - Trust indicators
 * 
 * @component
 */

import React, { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import { MagneticButton, AnimatedText, GlassBadge } from '../../common';

// Rotating words for the hero
const rotatingWords = ['Beauty', 'Confidence', 'Radiance', 'Youth', 'Elegance'];

const HeroContent = ({
  title = 'Transform Your',
  titleAccent = 'Natural Beauty',
  subtitle = 'Experience premium aesthetic treatments tailored to enhance your unique beauty.',
  ctaPrimary = { text: 'Book Consultation', href: '#booking' },
  ctaSecondary = { text: 'View Treatments', href: '#treatments' },
  onNavClick,
  isVisible = true,
  parallaxStyle = {},
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Rotate words effect
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <div 
      className="hero__content"
      style={parallaxStyle}
    >
      {/* Badge */}
      <div className="hero__badge-wrapper">
        <GlassBadge variant="gold" className="hero__badge">
          <span className="hero__badge-icon">✦</span>
          Premium Aesthetics Clinic
        </GlassBadge>
      </div>

      {/* Main Headline */}
      <h1 className="hero__title">
        <span className="hero__title-line">
          <AnimatedText
            animation="slideUp"
            splitBy="chars"
            stagger={30}
            delay={200}
            className="hero__title-text"
          >
            {title}
          </AnimatedText>
        </span>
        <span className="hero__title-line hero__title-line--accent">
          <AnimatedText
            animation="slideUp"
            splitBy="chars"
            stagger={30}
            delay={500}
            className="hero__title-accent"
          >
            {titleAccent}
          </AnimatedText>
        </span>
      </h1>

      {/* Rotating Words */}
      <div className="hero__rotating-words" aria-live="polite">
        <span className="hero__rotating-label">Discover Your</span>
        <div className="hero__rotating-container">
          {rotatingWords.map((word, index) => (
            <span
              key={word}
              className={`hero__rotating-word ${
                index === currentWordIndex ? 'hero__rotating-word--active' : ''
              }`}
              aria-hidden={index !== currentWordIndex}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* Subtitle */}
      <div className="hero__subtitle-wrapper">
        <AnimatedText
          as="p"
          animation="fadeUp"
          delay={800}
          className="hero__subtitle"
        >
          {subtitle}
        </AnimatedText>
      </div>

      {/* CTA Buttons */}
      <div className="hero__cta-group">
        <MagneticButton
          variant="primary"
          size="lg"
          href={ctaPrimary.href}
          onClick={(e) => onNavClick && onNavClick(e, ctaPrimary.href)}
          className="hero__cta hero__cta--primary"
          cursorText="Book"
        >
          {ctaPrimary.text}
          <svg className="hero__cta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </MagneticButton>

        <MagneticButton
          variant="outline"
          size="lg"
          href={ctaSecondary.href}
          onClick={(e) => onNavClick && onNavClick(e, ctaSecondary.href)}
          className="hero__cta hero__cta--secondary"
          cursorText="View"
        >
          {ctaSecondary.text}
        </MagneticButton>
      </div>

      {/* Trust Indicators */}
      <div className="hero__trust">
        <div className="hero__trust-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 12l2 2 4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>CQC Registered</span>
        </div>
        <div className="hero__trust-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>5-Star Rated</span>
        </div>
        <div className="hero__trust-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Expert Team</span>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;