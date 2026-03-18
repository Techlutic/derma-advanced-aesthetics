/**
 * TestimonialCard Component
 * =========================
 * Individual testimonial card with flip animation
 * 
 * Features:
 * - 3D flip effect
 * - Star rating animation
 * - Verified badge
 * - Video testimonial support
 * - Glassmorphism design
 * 
 * @component
 */

import React, { useState } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './TestimonialCard.css';

const TestimonialCard = ({
  testimonial,
  isActive = false,
  isFlipped = false,
  onFlip = null,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const {
    name,
    role,
    image,
    rating,
    treatment,
    quote,
    fullReview,
    date,
    verified,
    video,
  } = testimonial;

  // Handle card click for flip
  const handleClick = () => {
    if (isActive && onFlip) {
      onFlip();
    }
  };

  // Render star rating
  const renderStars = () => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`testimonial-card__star ${index < rating ? 'testimonial-card__star--filled' : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ));
  };

  return (
    <article
      className={`testimonial-card ${isActive ? 'testimonial-card--active' : ''} ${isFlipped ? 'testimonial-card--flipped' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={isActive ? 0 : -1}
      aria-label={`Testimonial from ${name}. ${isActive ? 'Click to see full review' : ''}`}
    >
      {/* Card Inner (for flip effect) */}
      <div className="testimonial-card__inner">
        {/* Front Face */}
        <div className="testimonial-card__front">
          {/* Gradient Border */}
          <div className="testimonial-card__border" aria-hidden="true" />

          {/* Quote Icon */}
          <div className="testimonial-card__quote-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Stars */}
          <div className="testimonial-card__rating">
            {renderStars()}
          </div>

          {/* Quote */}
          <blockquote className="testimonial-card__quote">
            "{quote}"
          </blockquote>

          {/* Treatment Tag */}
          <div className="testimonial-card__treatment">
            <span>{treatment}</span>
          </div>

          {/* Client Info */}
          <div className="testimonial-card__client">
            <div className="testimonial-card__avatar">
              <img
                src={image}
                alt={name}
                className={imageLoaded ? 'loaded' : ''}
                loading="lazy"
                onLoad={() => setImageLoaded(true)}
              />
              {verified && (
                <div className="testimonial-card__verified" title="Verified Review">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="testimonial-card__client-info">
              <h4 className="testimonial-card__name">{name}</h4>
              <p className="testimonial-card__role">{role}</p>
            </div>
          </div>

          {/* Flip Hint */}
          {isActive && (
            <div className="testimonial-card__flip-hint">
              <span>Click to read more</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}

          {/* Video Indicator */}
          {video && (
            <div className="testimonial-card__video-badge">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Video</span>
            </div>
          )}
        </div>

        {/* Back Face */}
        <div className="testimonial-card__back">
          {/* Gradient Border */}
          <div className="testimonial-card__border" aria-hidden="true" />

          {/* Header */}
          <div className="testimonial-card__back-header">
            <div className="testimonial-card__back-avatar">
              <img src={image} alt={name} />
            </div>
            <div>
              <h4 className="testimonial-card__name">{name}</h4>
              <p className="testimonial-card__date">{date}</p>
            </div>
          </div>

          {/* Full Review */}
          <div className="testimonial-card__full-review">
            <p>{fullReview}</p>
          </div>

          {/* Treatment */}
          <div className="testimonial-card__back-treatment">
            <span className="testimonial-card__treatment-label">Treatment:</span>
            <span className="testimonial-card__treatment-name">{treatment}</span>
          </div>

          {/* Flip Back Hint */}
          <div className="testimonial-card__flip-hint">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20 20v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15M4 4v5h.582m0 0a8.001 8.001 0 0115.356 2M4.582 9H9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Flip back</span>
          </div>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="testimonial-card__glow" aria-hidden="true" />
    </article>
  );
};

export default TestimonialCard;