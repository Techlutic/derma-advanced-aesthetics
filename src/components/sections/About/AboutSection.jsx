/**
 * AboutSection Component
 * ======================
 * Premium about section with asymmetric layout
 * 
 * Features:
 * - Asymmetric image/text layout
 * - Image reveal animation (curtain effect)
 * - Floating accent images with parallax
 * - Text reveal line by line
 * - Animated experience badge
 * - Icon features with staggered entrance
 * - Signature element
 * - Philosophy accordion
 * 
 * @component
 */

import React, { useState } from 'react';
import {
  useScrollAnimation,
  useParallax,
  useCountUp,
  usePrefersReducedMotion,
} from '../../../hooks';
import {
  SectionTitle,
  AnimatedText,
  MagneticButton,
  GlassCard,
  ScrollReveal,
} from '../../common';
import './AboutSection.css';

// Features data
const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'CQC Registered',
    description: 'Fully regulated and inspected clinic ensuring the highest standards of care.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Medical Expertise',
    description: 'Our practitioners are qualified medical professionals with extensive training.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Premium Products',
    description: 'We only use FDA-approved, premium quality products from trusted suppliers.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Personalised Care',
    description: 'Every treatment plan is tailored to your unique needs and aesthetic goals.',
  },
];

// Philosophy items
const philosophyItems = [
  {
    title: 'Natural Enhancement',
    content: 'We believe in enhancing your natural beauty, not changing who you are. Our approach focuses on subtle, refined results that make you look refreshed and confident while maintaining your unique features.',
  },
  {
    title: 'Science-Led Approach',
    content: 'Every treatment we offer is backed by scientific research and clinical evidence. We stay at the forefront of aesthetic medicine, continuously updating our techniques and technologies.',
  },
  {
    title: 'Patient Safety First',
    content: 'Your safety is our absolute priority. We maintain rigorous safety protocols, use only approved products, and ensure all treatments are performed by qualified medical professionals.',
  },
];

const AboutSection = ({
  id = 'about',
  className = '',
}) => {
  const [activePhilosophy, setActivePhilosophy] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animations
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.2 });

  // Parallax for floating images
  const { style: parallaxStyle1 } = useParallax({ speed: 0.2 });
  const { style: parallaxStyle2 } = useParallax({ speed: -0.15 });

  // Years counter
  const { displayValue: yearsValue, ref: yearsRef } = useCountUp({
    end: 10,
    duration: 2000,
    suffix: '+',
    startOnView: true,
  });

  // Toggle philosophy accordion
  const togglePhilosophy = (index) => {
    setActivePhilosophy(activePhilosophy === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`about-section section ${isVisible ? 'about-section--visible' : ''} ${className}`}
    >
      <div className="container">
        <div className="about-section__grid">
          {/* Image Column */}
          <div ref={imageRef} className="about-section__images">
            {/* Main Image */}
            <div className={`about-section__main-image ${imageVisible ? 'about-section__main-image--visible' : ''}`}>
              <div className="about-section__image-reveal">
                <div className="about-section__image-wrapper">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
                    alt="Derma Advanced Aesthetics clinic interior"
                    className="about-section__image"
                    loading="lazy"
                  />
                </div>
              </div>
              
              {/* Experience Badge */}
              <div 
                ref={yearsRef}
                className="about-section__experience-badge"
              >
                <span className="about-section__experience-value">{yearsValue}</span>
                <span className="about-section__experience-label">Years of Excellence</span>
              </div>
            </div>

            {/* Floating Accent Images */}
            <div 
              className="about-section__float-image about-section__float-image--1"
              style={prefersReducedMotion ? {} : parallaxStyle1}
            >
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80"
                alt="Aesthetic treatment"
                loading="lazy"
              />
            </div>

            <div 
              className="about-section__float-image about-section__float-image--2"
              style={prefersReducedMotion ? {} : parallaxStyle2}
            >
              <img
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=80"
                alt="Skincare products"
                loading="lazy"
              />
            </div>

            {/* Decorative Elements */}
            <div className="about-section__decoration about-section__decoration--dots" aria-hidden="true" />
            <div className="about-section__decoration about-section__decoration--circle" aria-hidden="true" />
          </div>

          {/* Content Column */}
          <div ref={contentRef} className="about-section__content">
            <SectionTitle
              eyebrow="About Us"
              title="Where Science Meets Beauty"
              subtitle="Founded with a passion for excellence, Derma Advanced Aesthetics has become one of the UK's most trusted destinations for premium aesthetic treatments."
              align="left"
              variant="elegant"
              size="lg"
              showLine={false}
              animated={contentVisible}
            />

            {/* Main Text */}
            <div className="about-section__text">
              <ScrollReveal animation="fadeUp" delay={200}>
                <p>
                  Our state-of-the-art clinic combines cutting-edge technology with 
                  artistry to deliver results that enhance your natural beauty. Every 
                  treatment is performed by highly qualified medical professionals who 
                  share our commitment to excellence.
                </p>
              </ScrollReveal>
              
              <ScrollReveal animation="fadeUp" delay={300}>
                <p>
                  We understand that choosing aesthetic treatments is a personal journey. 
                  That's why we take the time to understand your goals, address your 
                  concerns, and create a bespoke treatment plan designed specifically for you.
                </p>
              </ScrollReveal>
            </div>

            {/* Features Grid */}
            <div className="about-section__features">
              {features.map((feature, index) => (
                <ScrollReveal
                  key={feature.title}
                  animation="fadeUp"
                  delay={400 + index * 100}
                >
                  <div className="about-section__feature">
                    <div className="about-section__feature-icon">
                      {feature.icon}
                    </div>
                    <div className="about-section__feature-content">
                      <h4 className="about-section__feature-title">{feature.title}</h4>
                      <p className="about-section__feature-description">{feature.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Philosophy Accordion */}
            <div className="about-section__philosophy">
              <h3 className="about-section__philosophy-heading">Our Philosophy</h3>
              
              {philosophyItems.map((item, index) => (
                <div 
                  key={item.title}
                  className={`about-section__philosophy-item ${activePhilosophy === index ? 'about-section__philosophy-item--active' : ''}`}
                >
                  <button
                    className="about-section__philosophy-trigger"
                    onClick={() => togglePhilosophy(index)}
                    aria-expanded={activePhilosophy === index}
                  >
                    <span>{item.title}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="12" y1="5" x2="12" y2="19" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </button>
                  <div className="about-section__philosophy-content">
                    <p>{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about-section__cta">
              <MagneticButton
                href="#team"
                variant="primary"
                size="lg"
              >
                Meet Our Team
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </MagneticButton>

              {/* Signature */}
              <div className="about-section__signature">
                <div className="about-section__signature-image">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&q=80"
                    alt="Dr. Sarah Mitchell"
                    loading="lazy"
                  />
                </div>
                <div className="about-section__signature-text">
                  <span className="about-section__signature-name">Dr. Sarah Mitchell</span>
                  <span className="about-section__signature-title">Founder & Lead Practitioner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="about-section__bg" aria-hidden="true">
        <div className="about-section__bg-shape about-section__bg-shape--1" />
        <div className="about-section__bg-shape about-section__bg-shape--2" />
      </div>
    </section>
  );
};

export default AboutSection;