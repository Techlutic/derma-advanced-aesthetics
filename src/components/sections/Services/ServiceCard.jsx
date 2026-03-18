/**
 * ServiceCard Component
 * =====================
 * Premium 3D service card with hover effects
 * 
 * Features:
 * - 3D tilt effect on hover
 * - Glassmorphism style
 * - Animated gradient border
 * - Image zoom on hover
 * - Popular badge
 * - Quick book button on hover
 * - Price and duration display
 * 
 * @component
 */

import React, { useState, useRef } from 'react';
import {
  useTiltEffect,
  usePrefersReducedMotion,
} from '../../../hooks';
import { MagneticButton, GlassBadge } from '../../common';
import './ServiceCard.css';

const ServiceCard = ({
  service,
  index = 0,
  layout = 'bento',
  onClick = null,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // 3D tilt effect
  const {
    ref: tiltRef,
    style: tiltStyle,
    glareStyle,
    isHovered: isTilting,
  } = useTiltEffect({
    maxTilt: 8,
    perspective: 1000,
    scale: 1.02,
    glare: true,
    maxGlare: 0.15,
    disabled: prefersReducedMotion,
  });

  // Combine refs
  const setRefs = (node) => {
    cardRef.current = node;
    tiltRef.current = node;
  };

  // Handle card click
  const handleCardClick = () => {
    if (onClick) {
      onClick(service);
    }
  };

  // Handle book click
  const handleBookClick = (e) => {
    e.stopPropagation();
    // Navigate to booking with service pre-selected
    console.log('Book:', service.id);
  };

  return (
    <article
      ref={setRefs}
      className={`service-card ${isHovered ? 'service-card--hovered' : ''} ${service.featured ? 'service-card--featured' : ''}`}
      style={prefersReducedMotion ? {} : tiltStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      data-cursor="view"
      data-cursor-text="View"
    >
      {/* Gradient Border */}
      <div className="service-card__border" aria-hidden="true" />

      {/* Glare Effect */}
      {!prefersReducedMotion && (
        <div className="service-card__glare" style={glareStyle} aria-hidden="true" />
      )}

      {/* Image */}
      <div className="service-card__image-wrapper">
        <div className="service-card__image-container">
          <img
            src={service.image}
            alt={service.title}
            className={`service-card__image ${imageLoaded ? 'service-card__image--loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
        </div>

        {/* Overlay */}
        <div className="service-card__image-overlay" />

        {/* Popular Badge */}
        {service.popular && (
          <div className="service-card__badge">
            <GlassBadge variant="gold">
              <span className="service-card__badge-icon">★</span>
              Popular
            </GlassBadge>
          </div>
        )}

        {/* Quick Actions (Visible on hover) */}
        <div className="service-card__quick-actions">
          <button 
            className="service-card__quick-btn"
            onClick={handleBookClick}
            aria-label={`Book ${service.title}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
              <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round"/>
              <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/>
            </svg>
            <span>Book Now</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="service-card__content">
        {/* Category Tag */}
        <span className="service-card__category">
          {service.category}
        </span>

        {/* Title */}
        <h3 className="service-card__title">
          {service.title}
        </h3>

        {/* Description */}
        <p className="service-card__description">
          {service.description}
        </p>

        {/* Benefits (shown on larger cards) */}
        {service.benefits && service.featured && (
          <ul className="service-card__benefits">
            {service.benefits.map((benefit, i) => (
              <li key={i} className="service-card__benefit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        <div className="service-card__footer">
          <div className="service-card__meta">
            <span className="service-card__price">{service.price}</span>
            <span className="service-card__duration">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {service.duration}
            </span>
          </div>

          <div className="service-card__link">
            <span>Learn More</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Shine Effect */}
      <div className="service-card__shine" aria-hidden="true" />
    </article>
  );
};

export default ServiceCard;