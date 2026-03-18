/**
 * Hero Component
 * ==============
 * Premium hero section with advanced animations
 * 
 * Features:
 * - Multi-layer parallax background
 * - Animated gradient mesh
 * - Floating gold particles
 * - 3D floating elements
 * - Split text reveal animation
 * - Rotating words animation
 * - Mouse-tracking parallax
 * - Animated statistics counters
 * - Scroll indicator
 * - Video background option
 * 
 * @component
 */

import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  useMousePosition,
  useScrollProgress,
  useScrollAnimation,
  useCountUp,
  usePrefersReducedMotion,
  useWindowSize,
} from '../../../hooks';
import { MagneticButton, AnimatedText, GlassBadge } from '../../common';
import HeroBackground from './HeroBackground';
import ParticleEffect from './ParticleEffect';
import './Hero.css';

// Rotating words for the hero
const rotatingWords = ['Beauty', 'Confidence', 'Radiance', 'Youth', 'Elegance'];

// Statistics data
const statistics = [
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 5000, suffix: '+', label: 'Happy Clients' },
  { value: 50, suffix: '+', label: 'Treatments' },
  { value: 5.0, suffix: '', label: 'Star Rating', decimals: 1 },
];

const Hero = ({
  title = 'Transform Your',
  titleAccent = 'Natural Beauty',
  subtitle = 'Experience premium aesthetic treatments tailored to enhance your unique beauty. Our expert practitioners combine artistry with advanced techniques for results that look naturally stunning.',
  ctaPrimary = { text: 'Book Consultation', href: '#booking' },
  ctaSecondary = { text: 'View Treatments', href: '#treatments' },
  showStats = true,
  showParticles = true,
  showScrollIndicator = true,
  videoSrc = null,
  imageSrc = null,
}) => {
  // State
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Refs
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  // Hooks
  const { scrollY, progress: scrollProgress } = useScrollProgress();
  const { normalizedX, normalizedY, isInside } = useMousePosition({ normalized: true, centered: true });
  const { ref: animationRef, isVisible } = useScrollAnimation({ threshold: 0, triggerOnce: false });
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isMobile, isTablet } = useWindowSize();

  // Disable heavy effects on mobile
  const enableParallax = !prefersReducedMotion && !isMobile;
  const enableParticles = showParticles && !prefersReducedMotion && !isMobile;

  // Set loaded state after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Rotate words effect
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  // Calculate parallax values
  const parallaxValues = useMemo(() => {
    if (!enableParallax) return { x: 0, y: 0, scale: 1 };

    return {
      x: normalizedX * 20,
      y: normalizedY * 20,
      scale: 1 + scrollProgress * 0.1,
      opacity: 1 - scrollProgress * 0.5,
    };
  }, [normalizedX, normalizedY, scrollProgress, enableParallax]);

  // Scroll-based transformations
  const scrollTransforms = useMemo(() => {
    if (prefersReducedMotion) return {};

    return {
      '--scroll-progress': scrollProgress,
      '--scroll-y': `${scrollY * 0.3}px`,
      '--parallax-x': `${parallaxValues.x}px`,
      '--parallax-y': `${parallaxValues.y}px`,
    };
  }, [scrollProgress, scrollY, parallaxValues, prefersReducedMotion]);

  // Handle smooth scroll to section
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navbarHeight = 90;
      const targetPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  // Build class names
  const heroClasses = [
    'hero',
    isLoaded && 'hero--loaded',
    isVisible && 'hero--visible',
    enableParallax && isInside && 'hero--interactive',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      ref={heroRef}
      id="home"
      className={heroClasses}
      style={scrollTransforms}
    >
      {/* Background Layers */}
      <HeroBackground
        videoSrc={videoSrc}
        imageSrc={imageSrc}
        parallaxValues={parallaxValues}
        scrollProgress={scrollProgress}
        enableParallax={enableParallax}
      />

      {/* Particle Effect */}
      {enableParticles && <ParticleEffect />}

      {/* Gradient Overlays */}
      <div className="hero__overlay" aria-hidden="true">
        <div className="hero__overlay-gradient" />
        <div className="hero__overlay-vignette" />
        <div className="hero__overlay-noise" />
      </div>

      {/* Floating Decorative Elements */}
      <div className="hero__decorations" aria-hidden="true">
        <div 
          className="hero__float-element hero__float-element--1"
          style={enableParallax ? {
            transform: `translate(${parallaxValues.x * 2}px, ${parallaxValues.y * 2}px)`,
          } : {}}
        />
        <div 
          className="hero__float-element hero__float-element--2"
          style={enableParallax ? {
            transform: `translate(${-parallaxValues.x * 1.5}px, ${-parallaxValues.y * 1.5}px)`,
          } : {}}
        />
        <div 
          className="hero__float-element hero__float-element--3"
          style={enableParallax ? {
            transform: `translate(${parallaxValues.x}px, ${-parallaxValues.y}px)`,
          } : {}}
        />
      </div>

      {/* Main Content */}
      <div className="hero__container container" ref={contentRef}>
        <div 
          className="hero__content"
          ref={animationRef}
          style={enableParallax ? {
            transform: `translate(${parallaxValues.x * 0.5}px, ${parallaxValues.y * 0.5}px)`,
          } : {}}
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
              onClick={(e) => handleNavClick(e, ctaPrimary.href)}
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
              onClick={(e) => handleNavClick(e, ctaSecondary.href)}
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

        {/* Statistics Bar */}
        {showStats && (
          <div className="hero__stats">
            {statistics.map((stat, index) => (
              <HeroStat
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        )}
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <div 
          className="hero__scroll-indicator"
          onClick={(e) => handleNavClick(e, '#about')}
          role="button"
          tabIndex={0}
          aria-label="Scroll to next section"
          onKeyDown={(e) => e.key === 'Enter' && handleNavClick(e, '#about')}
        >
          <div className="hero__scroll-mouse">
            <div className="hero__scroll-wheel" />
          </div>
          <span className="hero__scroll-text">Scroll</span>
          <div className="hero__scroll-arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 5v14M19 12l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      )}

      {/* Bottom Gradient Fade */}
      <div className="hero__bottom-fade" aria-hidden="true" />
    </section>
  );
};

/**
 * HeroStat Component
 * Individual statistic with animated counter
 */
const HeroStat = ({ value, suffix, label, decimals = 0, index, isVisible }) => {
  const { displayValue, ref } = useCountUp({
    end: value,
    duration: 2500,
    delay: 1000 + index * 200,
    decimals,
    startOnView: true,
    suffix,
  });

  return (
    <div 
      ref={ref}
      className="hero__stat"
      style={{ '--stat-index': index }}
    >
      <span className="hero__stat-value">{displayValue}</span>
      <span className="hero__stat-label">{label}</span>
    </div>
  );
};

export default Hero;