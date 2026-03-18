/**
 * BookingCTA Component
 * ====================
 * Full-width luxury call-to-action section
 * 
 * Features:
 * - Dark luxury background
 * - Aurora/gradient effect
 * - Large compelling headline
 * - Animated text reveal
 * - Consultation benefits list
 * - Dual CTAs (Book / Call)
 * - Floating decorative elements
 * - Urgency element
 * - Trust badges row
 * 
 * @component
 */

import React, { useState, useEffect } from 'react';
import {
  useScrollAnimation,
  useParallax,
  usePrefersReducedMotion,
} from '../../../hooks';
import { AnimatedText, MagneticButton, ScrollReveal } from '../../common';
import './BookingCTA.css';

// Benefits list
const consultationBenefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    text: 'Free consultation',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    text: 'Personalized treatment plan',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    text: 'No obligation',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    text: 'Expert advice',
  },
];

// Trust badges
const trustBadges = [
  { icon: '🏆', text: 'Award Winning' },
  { icon: '⭐', text: '5.0 Rating' },
  { icon: '✓', text: 'CQC Registered' },
  { icon: '💎', text: 'Premium Products' },
];

const BookingCTA = ({
  id = 'book',
  className = '',
  variant = 'default', // default, minimal, compact
  showUrgency = true,
  showTrustBadges = true,
}) => {
  const [availableSlots, setAvailableSlots] = useState(3);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.15 });

  // Parallax for decorative elements
  const { ref: parallaxRef, style: parallaxStyle } = useParallax({
    speed: 0.2,
    disabled: prefersReducedMotion,
  });

  // Simulate changing available slots (for urgency)
  useEffect(() => {
    if (!showUrgency) return;

    const interval = setInterval(() => {
      setAvailableSlots((prev) => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newValue = prev + change;
        return Math.max(1, Math.min(5, newValue));
      });
    }, 30000); // Change every 30 seconds

    return () => clearInterval(interval);
  }, [showUrgency]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`booking-cta section section--dark ${isVisible ? 'booking-cta--visible' : ''} booking-cta--${variant} ${className}`}
    >
      {/* Background Effects */}
      <div className="booking-cta__bg" aria-hidden="true">
        {/* Aurora gradient orbs */}
        <div className="booking-cta__aurora">
          <div className="booking-cta__aurora-orb booking-cta__aurora-orb--1" />
          <div className="booking-cta__aurora-orb booking-cta__aurora-orb--2" />
          <div className="booking-cta__aurora-orb booking-cta__aurora-orb--3" />
        </div>

        {/* Animated gradient mesh */}
        <div className="booking-cta__mesh" />

        {/* Floating particles */}
        <div className="booking-cta__particles">
          {[...Array(20)].map((_, i) => (
            <span
              key={i}
              className="booking-cta__particle"
              style={{
                '--particle-x': `${Math.random() * 100}%`,
                '--particle-y': `${Math.random() * 100}%`,
                '--particle-delay': `${Math.random() * 5}s`,
                '--particle-duration': `${15 + Math.random() * 10}s`,
                '--particle-size': `${2 + Math.random() * 4}px`,
              }}
            />
          ))}
        </div>

        {/* Decorative shapes */}
        <div
          ref={parallaxRef}
          className="booking-cta__shapes"
          style={parallaxStyle}
        >
          <div className="booking-cta__shape booking-cta__shape--1" />
          <div className="booking-cta__shape booking-cta__shape--2" />
          <div className="booking-cta__shape booking-cta__shape--3" />
        </div>
      </div>

      <div className="container">
        <div className="booking-cta__content">
          {/* Eyebrow */}
          <ScrollReveal animation="fadeUp">
            <span className="booking-cta__eyebrow">
              <span className="booking-cta__eyebrow-dot" />
              Start Your Transformation
            </span>
          </ScrollReveal>

          {/* Main Headline */}
          <ScrollReveal animation="fadeUp" delay={100}>
            <h2 className="booking-cta__title">
              {prefersReducedMotion ? (
                <>Ready to Reveal Your <span className="text-gradient">Best Self?</span></>
              ) : (
                <>
                  Ready to Reveal Your{' '}
                  <AnimatedText
                    animation="slideUp"
                    splitBy="chars"
                    stagger={30}
                    delay={300}
                    className="text-gradient"
                  >
                    Best Self?
                  </AnimatedText>
                </>
              )}
            </h2>
          </ScrollReveal>

          {/* Subtitle */}
          <ScrollReveal animation="fadeUp" delay={200}>
            <p className="booking-cta__subtitle">
              Book your complimentary consultation today and discover how we can help you achieve your aesthetic goals with our award-winning treatments.
            </p>
          </ScrollReveal>

          {/* Benefits */}
          <ScrollReveal animation="fadeUp" delay={300}>
            <ul className="booking-cta__benefits">
              {consultationBenefits.map((benefit, index) => (
                <li
                  key={index}
                  className="booking-cta__benefit"
                  style={{ '--benefit-index': index }}
                >
                  <span className="booking-cta__benefit-icon">{benefit.icon}</span>
                  <span className="booking-cta__benefit-text">{benefit.text}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Urgency Element */}
          {showUrgency && (
            <ScrollReveal animation="fadeUp" delay={350}>
              <div className="booking-cta__urgency">
                <span className="booking-cta__urgency-pulse" />
                <span className="booking-cta__urgency-text">
                  <strong>{availableSlots}</strong> consultation slots available this week
                </span>
              </div>
            </ScrollReveal>
          )}

          {/* CTA Buttons */}
          <ScrollReveal animation="fadeUp" delay={400}>
            <div className="booking-cta__buttons">
              <MagneticButton
                href="#booking-form"
                variant="primary"
                size="xl"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                    <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" />
                    <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" />
                    <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
                  </svg>
                }
              >
                Book Free Consultation
              </MagneticButton>

              <MagneticButton
                href="tel:+441onal234567890"
                variant="outline"
                size="xl"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
              >
                Call Us Now
              </MagneticButton>
            </div>
          </ScrollReveal>

          {/* Trust Badges */}
          {showTrustBadges && (
            <ScrollReveal animation="fadeUp" delay={500}>
              <div className="booking-cta__trust">
                {trustBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="booking-cta__trust-badge"
                    style={{ '--badge-index': index }}
                  >
                    <span className="booking-cta__trust-icon">{badge.icon}</span>
                    <span className="booking-cta__trust-text">{badge.text}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Contact Quick Info */}
          <ScrollReveal animation="fadeUp" delay={600}>
            <div className="booking-cta__contact">
              <a href="mailto:hello@dermaadvanced.co.uk" className="booking-cta__contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points="22,6 12,13 2,6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>hello@dermaadvanced.co.uk</span>
              </a>
              <span className="booking-cta__contact-divider">|</span>
              <a href="tel:+441234567890" className="booking-cta__contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>+44 123 456 7890</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;