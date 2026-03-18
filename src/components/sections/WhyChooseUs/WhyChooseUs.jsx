/**
 * WhyChooseUs Component
 * =====================
 * Premium section showcasing clinic advantages
 * 
 * Features:
 * - Dark luxury background with aurora effect
 * - Animated counter statistics
 * - Icon features with floating animation
 * - Staggered reveal on scroll
 * - Glass card morphism
 * - Certification badges
 * - Award mentions
 * 
 * @component
 */

import React from 'react';
import {
  useScrollAnimation,
  useCountUp,
  usePrefersReducedMotion,
} from '../../../hooks';
import {
  SectionTitle,
  ScrollReveal,
  GlassCard,
  MagneticButton,
} from '../../common';
import './WhyChooseUs.css';

// Statistics data
const statistics = [
  {
    id: 'years',
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
        <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'clients',
    value: 5000,
    suffix: '+',
    label: 'Happy Clients',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'treatments',
    value: 50,
    suffix: '+',
    label: 'Treatments',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'rating',
    value: 5.0,
    suffix: '',
    label: 'Star Rating',
    decimals: 1,
    isRating: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

// Features data
const features = [
  {
    id: 'cqc',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'CQC Registered',
    description: 'Fully regulated clinic with the Care Quality Commission, ensuring the highest standards of safety and care.',
  },
  {
    id: 'award',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="8" r="7" strokeWidth="2"/>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Award Winning',
    description: 'Recognised as one of the UK\'s leading aesthetics clinics with multiple industry awards.',
  },
  {
    id: 'products',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17l10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12l10 5 10-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Premium Products',
    description: 'We exclusively use FDA-approved, premium quality products from world-leading manufacturers.',
  },
  {
    id: 'care',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Personalised Care',
    description: 'Every treatment is tailored to your unique needs with thorough consultations and bespoke plans.',
  },
  {
    id: 'team',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 14l9-5-9-5-9 5 9 5z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 14v7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Expert Practitioners',
    description: 'Our team consists of qualified medical professionals with extensive training in aesthetic medicine.',
  },
  {
    id: 'results',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Proven Results',
    description: 'Thousands of satisfied clients with natural-looking, long-lasting results you can see in our gallery.',
  },
];

// Certifications
const certifications = [
  { name: 'CQC', label: 'Registered' },
  { name: 'JCCP', label: 'Accredited' },
  { name: 'ACE', label: 'Member' },
  { name: 'BCAM', label: 'Member' },
];

const WhyChooseUs = ({
  id = 'why-us',
  className = '',
}) => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`why-choose-section section section--dark ${isVisible ? 'why-choose-section--visible' : ''} ${className}`}
    >
      {/* Aurora Background */}
      <div className="why-choose-section__bg" aria-hidden="true">
        <div className="why-choose-section__aurora">
          <div className="why-choose-section__aurora-blob why-choose-section__aurora-blob--1" />
          <div className="why-choose-section__aurora-blob why-choose-section__aurora-blob--2" />
          <div className="why-choose-section__aurora-blob why-choose-section__aurora-blob--3" />
        </div>
        <div className="why-choose-section__grid-pattern" />
        <div className="why-choose-section__noise" />
      </div>

      <div className="container">
        {/* Section Header */}
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Excellence in Every Detail"
          subtitle="Discover why thousands of clients trust Derma Advanced Aesthetics for their aesthetic journey. We combine expertise, luxury, and results."
          align="center"
          size="lg"
          dark
          animated={isVisible}
        />

        {/* Statistics */}
        <div className="why-choose-section__stats">
          {statistics.map((stat, index) => (
            <StatCard
              key={stat.id}
              stat={stat}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Features Grid */}
        <div className="why-choose-section__features">
          {features.map((feature, index) => (
            <ScrollReveal
              key={feature.id}
              animation="fadeUp"
              delay={prefersReducedMotion ? 0 : 100 + index * 100}
            >
              <FeatureCard feature={feature} index={index} />
            </ScrollReveal>
          ))}
        </div>

        {/* Certifications */}
        <ScrollReveal animation="fadeUp" delay={prefersReducedMotion ? 0 : 600}>
          <div className="why-choose-section__certifications">
            <h3 className="why-choose-section__certifications-title">
              Accreditations & Memberships
            </h3>
            <div className="why-choose-section__certifications-list">
              {certifications.map((cert, index) => (
                <div 
                  key={cert.name}
                  className="why-choose-section__certification"
                  style={{ '--cert-index': index }}
                >
                  <span className="why-choose-section__certification-name">{cert.name}</span>
                  <span className="why-choose-section__certification-label">{cert.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal animation="fadeUp" delay={prefersReducedMotion ? 0 : 700}>
          <div className="why-choose-section__cta">
            <p className="why-choose-section__cta-text">
              Ready to experience the difference? Book your complimentary consultation today.
            </p>
            <div className="why-choose-section__cta-buttons">
              <MagneticButton
                href="#booking"
                variant="primary"
                size="lg"
              >
                Book Free Consultation
              </MagneticButton>
              <MagneticButton
                href="tel:+441234567890"
                variant="outline"
                size="lg"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: 18, height: 18, marginRight: 8 }}>
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Call Us Now
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

/**
 * StatCard Component
 * Individual statistic with animated counter
 */
const StatCard = ({ stat, index, isVisible }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const { displayValue, ref } = useCountUp({
    end: stat.value,
    duration: 2500,
    delay: 500 + index * 200,
    decimals: stat.decimals || 0,
    suffix: stat.suffix,
    startOnView: true,
  });

  return (
    <div
      ref={ref}
      className="why-choose-section__stat"
      style={{ '--stat-index': index }}
    >
      <div className="why-choose-section__stat-icon">
        {stat.icon}
      </div>
      <div className="why-choose-section__stat-content">
        <span className="why-choose-section__stat-value">
          {displayValue}
          {stat.isRating && (
            <span className="why-choose-section__stat-stars">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
            </span>
          )}
        </span>
        <span className="why-choose-section__stat-label">{stat.label}</span>
      </div>
    </div>
  );
};

/**
 * FeatureCard Component
 * Individual feature with glass card effect
 */
const FeatureCard = ({ feature, index }) => {
  return (
    <GlassCard
      className="why-choose-section__feature"
      variant="default"
      padding="lg"
      hoverable
    >
      <div 
        className="why-choose-section__feature-icon"
        style={{ '--feature-index': index }}
      >
        {feature.icon}
      </div>
      <h4 className="why-choose-section__feature-title">
        {feature.title}
      </h4>
      <p className="why-choose-section__feature-description">
        {feature.description}
      </p>
    </GlassCard>
  );
};

export default WhyChooseUs;