/**
 * PriceCard Component
 * ===================
 * Individual pricing card with features list
 * 
 * Features:
 * - Glassmorphism design
 * - Popular/Best Value badge
 * - Animated features checklist
 * - Original price strikethrough
 * - Savings indicator
 * - Quick book button
 * 
 * @component
 */

import React, { useState } from 'react';
import { useTiltEffect, usePrefersReducedMotion } from '../../../hooks';
import { MagneticButton } from '../../common';
import './PriceCard.css';

const PriceCard = ({ treatment }) => {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const {
    name,
    description,
    price,
    originalPrice,
    duration,
    perUnit,
    features,
    popular,
    badge,
  } = treatment;

  // Calculate savings
  const savings = originalPrice ? originalPrice - price : 0;
  const savingsPercent = originalPrice ? Math.round((savings / originalPrice) * 100) : 0;

  // Subtle tilt effect
  const {
    ref: tiltRef,
    style: tiltStyle,
  } = useTiltEffect({
    maxTilt: 5,
    perspective: 1200,
    scale: 1.02,
    glare: false,
    disabled: prefersReducedMotion || !popular,
  });

  return (
    <article
      ref={tiltRef}
      className={`price-card ${popular ? 'price-card--popular' : ''} ${isHovered ? 'price-card--hovered' : ''}`}
      style={prefersReducedMotion ? {} : tiltStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {badge && (
        <div className="price-card__badge">
          <span>{badge}</span>
        </div>
      )}

      {/* Gradient Border for popular */}
      {popular && (
        <div className="price-card__border" aria-hidden="true" />
      )}

      {/* Header */}
      <div className="price-card__header">
        <h3 className="price-card__name">{name}</h3>
        <p className="price-card__description">{description}</p>
      </div>

      {/* Price */}
      <div className="price-card__price-container">
        {originalPrice && (
          <span className="price-card__original-price">
            £{originalPrice}
          </span>
        )}
        <div className="price-card__price">
          <span className="price-card__currency">£</span>
          <span className="price-card__amount">{price}</span>
          {perUnit && (
            <span className="price-card__per-unit">{perUnit}</span>
          )}
        </div>
        {savings > 0 && (
          <div className="price-card__savings">
            <span className="price-card__savings-badge">
              Save £{savings} ({savingsPercent}% off)
            </span>
          </div>
        )}
      </div>

      {/* Duration */}
      <div className="price-card__duration">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>{duration}</span>
      </div>

      {/* Features */}
      <ul className="price-card__features">
        {features.map((feature, index) => (
          <li
            key={index}
            className="price-card__feature"
            style={{ '--feature-index': index }}
          >
            <span className="price-card__feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="price-card__feature-text">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="price-card__cta">
        <MagneticButton
          variant={popular ? 'primary' : 'outline'}
          size="md"
          fullWidth
          magneticStrength={0.2}
        >
          Book Now
        </MagneticButton>
      </div>

      {/* Shine Effect */}
      <div className="price-card__shine" aria-hidden="true" />
    </article>
  );
};

export default PriceCard;