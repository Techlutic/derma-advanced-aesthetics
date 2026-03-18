/**
 * TestimonialsSection Component
 * =============================
 * Premium testimonials showcase with 3D carousel
 * 
 * Features:
 * - 3D carousel effect
 * - Cards flip to show full review
 * - Video testimonial support
 * - Animated star ratings
 * - Auto-rotate with pause on hover
 * - Touch/drag support
 * 
 * @component
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import { SectionTitle, ScrollReveal } from '../../common';
import TestimonialCard from './TestimonialCard';
import './TestimonialsSection.css';

// Testimonials data
const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    rating: 5,
    treatment: 'Anti-Wrinkle & Lip Fillers',
    quote: 'Absolutely incredible experience from start to finish. The team made me feel so comfortable and the results exceeded my expectations.',
    fullReview: 'I was nervous about my first treatment, but from the moment I walked in, I felt completely at ease. The consultation was thorough, and the practitioner took time to understand exactly what I wanted. The results are so natural - my friends keep asking what my secret is! I\'ve finally found my forever clinic.',
    date: 'November 2024',
    verified: true,
    video: null,
  },
  {
    id: 2,
    name: 'Emma Thompson',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating: 5,
    treatment: 'Profhilo & HydraFacial',
    quote: 'The professionalism and attention to detail is unmatched. My skin has never looked better!',
    fullReview: 'After trying numerous skincare routines with minimal results, I decided to invest in professional treatments. The Profhilo treatment combined with regular HydraFacials has completely transformed my skin. The clinic is beautiful, the staff are knowledgeable, and the results speak for themselves. Worth every penny!',
    date: 'October 2024',
    verified: true,
    video: null,
  },
  {
    id: 3,
    name: 'Charlotte Davies',
    role: 'Fashion Designer',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    rating: 5,
    treatment: 'Dermal Fillers',
    quote: 'Natural, beautiful results that enhanced my features perfectly. I couldn\'t be happier!',
    fullReview: 'I wanted subtle enhancements that would look natural, and that\'s exactly what I got. The practitioner has an amazing eye for aesthetics and understood my goals immediately. The cheek and jawline work has given me so much confidence. I\'ve already recommended the clinic to all my friends.',
    date: 'October 2024',
    verified: true,
    video: null,
  },
  {
    id: 4,
    name: 'James Anderson',
    role: 'Entrepreneur',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 5,
    treatment: 'Anti-Wrinkle Treatment',
    quote: 'Discreet, professional service. The results are subtle but make a huge difference to my confidence.',
    fullReview: 'As a man, I was unsure about aesthetics treatments, but the team at Derma made me feel completely comfortable. They understood that I wanted to look refreshed, not "done". The anti-wrinkle treatment has taken years off my appearance while still looking completely natural. Highly recommend for anyone on the fence.',
    date: 'September 2024',
    verified: true,
    video: null,
  },
  {
    id: 5,
    name: 'Olivia Johnson',
    role: 'Solicitor',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    rating: 5,
    treatment: 'Skin Rejuvenation',
    quote: 'The microneedling course has transformed my skin texture. People think I\'ve had a holiday!',
    fullReview: 'I struggled with acne scarring and uneven texture for years. After a course of microneedling treatments, my skin is smoother and more radiant than ever. The clinic uses the latest technology and the aftercare advice was excellent. I\'m now on a maintenance plan and couldn\'t be happier with my skin.',
    date: 'September 2024',
    verified: true,
    video: null,
  },
  {
    id: 6,
    name: 'Sophie Williams',
    role: 'Interior Designer',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
    rating: 5,
    treatment: 'Thread Lift',
    quote: 'A non-surgical facelift that actually works! The lifting effect is incredible.',
    fullReview: 'I wasn\'t ready for surgery but wanted to address some sagging around my jawline. The thread lift procedure was straightforward with minimal downtime, and the results are amazing. My face looks lifted and more defined. The team explained everything clearly and I felt in safe hands throughout.',
    date: 'August 2024',
    verified: true,
    video: null,
  },
];

const TestimonialsSection = ({
  id = 'testimonials',
  className = '',
  autoPlay = true,
  autoPlayInterval = 5000,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  
  const carouselRef = useRef(null);
  const autoPlayRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // Total testimonials
  const totalItems = testimonialsData.length;

  // Navigate to specific slide
  const goToSlide = useCallback((index) => {
    setIsFlipped(false);
    setActiveIndex(index);
  }, []);

  // Next slide
  const nextSlide = useCallback(() => {
    goToSlide((activeIndex + 1) % totalItems);
  }, [activeIndex, totalItems, goToSlide]);

  // Previous slide
  const prevSlide = useCallback(() => {
    goToSlide(activeIndex === 0 ? totalItems - 1 : activeIndex - 1);
  }, [activeIndex, totalItems, goToSlide]);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isPaused || !isVisible || prefersReducedMotion) {
      return;
    }

    autoPlayRef.current = setInterval(nextSlide, autoPlayInterval);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, isPaused, isVisible, autoPlayInterval, nextSlide, prefersReducedMotion]);

  // Touch handlers for swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }

    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    switch (e.key) {
      case 'ArrowLeft':
        prevSlide();
        break;
      case 'ArrowRight':
        nextSlide();
        break;
      default:
        break;
    }
  }, [prevSlide, nextSlide]);

  // Get card position class
  const getCardPosition = (index) => {
    const diff = index - activeIndex;
    const totalVisible = 3; // Show 3 cards at a time

    // Handle wrap-around
    let position = diff;
    if (diff > totalItems / 2) position = diff - totalItems;
    if (diff < -totalItems / 2) position = diff + totalItems;

    if (position === 0) return 'center';
    if (position === 1 || position === -totalItems + 1) return 'right';
    if (position === -1 || position === totalItems - 1) return 'left';
    if (position > 1) return 'far-right';
    if (position < -1) return 'far-left';

    return 'hidden';
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`testimonials-section section section--dark ${isVisible ? 'testimonials-section--visible' : ''} ${className}`}
      onKeyDown={handleKeyDown}
      tabIndex="0"
      role="region"
      aria-label="Client Testimonials"
    >
      {/* Background Effects */}
      <div className="testimonials-section__bg" aria-hidden="true">
        <div className="testimonials-section__gradient-orb testimonials-section__gradient-orb--1" />
        <div className="testimonials-section__gradient-orb testimonials-section__gradient-orb--2" />
        <div className="testimonials-section__gradient-orb testimonials-section__gradient-orb--3" />
      </div>

      <div className="container">
        {/* Section Header */}
        <ScrollReveal animation="fadeUp">
          <SectionTitle
            eyebrow="Testimonials"
            title="Loved by Thousands"
            subtitle="Don't just take our word for it. Hear from our clients who have experienced the Derma difference."
            align="center"
            dark
          />
        </ScrollReveal>

        {/* Carousel Container */}
        <div
          ref={carouselRef}
          className="testimonials-section__carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Cards Track */}
          <div className="testimonials-section__track">
            {testimonialsData.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonials-section__card-wrapper testimonials-section__card-wrapper--${getCardPosition(index)}`}
                onClick={() => {
                  if (index !== activeIndex) {
                    goToSlide(index);
                  }
                }}
              >
                <TestimonialCard
                  testimonial={testimonial}
                  isActive={index === activeIndex}
                  isFlipped={index === activeIndex && isFlipped}
                  onFlip={() => index === activeIndex && setIsFlipped(!isFlipped)}
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            className="testimonials-section__nav testimonials-section__nav--prev"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            className="testimonials-section__nav testimonials-section__nav--next"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="testimonials-section__dots" role="tablist">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              className={`testimonials-section__dot ${index === activeIndex ? 'testimonials-section__dot--active' : ''}`}
              onClick={() => goToSlide(index)}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to testimonial ${index + 1}`}
            >
              <span className="testimonials-section__dot-progress" />
            </button>
          ))}
        </div>

        {/* Trust Indicators */}
        <ScrollReveal animation="fadeUp" delay={300}>
          <div className="testimonials-section__trust">
            <div className="testimonials-section__trust-item">
              <div className="testimonials-section__trust-rating">
                <span className="testimonials-section__trust-score">5.0</span>
                <div className="testimonials-section__trust-stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <span className="testimonials-section__trust-label">Google Reviews</span>
            </div>

            <div className="testimonials-section__trust-divider" />

            <div className="testimonials-section__trust-item">
              <span className="testimonials-section__trust-number">500+</span>
              <span className="testimonials-section__trust-label">5-Star Reviews</span>
            </div>

            <div className="testimonials-section__trust-divider" />

            <div className="testimonials-section__trust-item">
              <span className="testimonials-section__trust-number">98%</span>
              <span className="testimonials-section__trust-label">Would Recommend</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialsSection;