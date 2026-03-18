/**
 * QuizResult Component
 * ====================
 * Quiz results with treatment recommendation
 * 
 * @component
 */

import React from 'react';
import { MagneticButton, GlassBadge } from '../../common';
import './QuizResult.css';

const QuizResult = ({
  recommendation,
  answers,
  email,
  setEmail,
  emailSubmitted,
  onEmailSubmit,
  onReset,
}) => {
  return (
    <div className="quiz-result">
      {/* Success Header */}
      <div className="quiz-result__header">
        <div className="quiz-result__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="quiz-result__title">Your Perfect Treatment</h3>
        <p className="quiz-result__subtitle">
          Based on your answers, we recommend the following treatment for you:
        </p>
      </div>

      {/* Recommendation Card */}
      <div className="quiz-result__recommendation">
        <GlassBadge variant="gold" className="quiz-result__badge">
          Recommended for You
        </GlassBadge>

        <h2 className="quiz-result__treatment-name">
          {recommendation.treatment}
        </h2>

        <p className="quiz-result__treatment-description">
          {recommendation.description}
        </p>

        {/* Benefits */}
        <div className="quiz-result__benefits">
          {recommendation.benefits.map((benefit, index) => (
            <div key={index} className="quiz-result__benefit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="quiz-result__price">
          <span className="quiz-result__price-label">Starting</span>
          <span className="quiz-result__price-value">{recommendation.price}</span>
        </div>

        {/* CTA Buttons */}
        <div className="quiz-result__cta">
          <MagneticButton
            href="#booking"
            variant="primary"
            size="lg"
            fullWidth
          >
            Book This Treatment
          </MagneticButton>
          
          <MagneticButton
            href={`#${recommendation.treatment.toLowerCase().replace(/\s+/g, '-')}`}
            variant="outline"
            size="lg"
            fullWidth
          >
            Learn More
          </MagneticButton>
        </div>
      </div>

      {/* Email Capture */}
      <div className="quiz-result__email-section">
        {!emailSubmitted ? (
          <>
            <h4 className="quiz-result__email-title">
              Save Your Results & Get 10% Off
            </h4>
            <p className="quiz-result__email-description">
              Enter your email to save your personalised recommendation and receive an exclusive discount code.
            </p>
            <form onSubmit={onEmailSubmit} className="quiz-result__email-form">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="quiz-result__email-input"
                required
              />
              <button type="submit" className="quiz-result__email-btn">
                Save & Get Offer
              </button>
            </form>
            <p className="quiz-result__email-note">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </>
        ) : (
          <div className="quiz-result__email-success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2"/>
              <path d="M22 4L12 14.01l-3-3" strokeWidth="2"/>
            </svg>
            <p>
              <strong>Check your inbox!</strong><br/>
              Your results and exclusive 10% discount code are on their way.
            </p>
          </div>
        )}
      </div>

      {/* Reset */}
      <div className="quiz-result__reset">
        <button onClick={onReset} className="quiz-result__reset-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 12a9 9 0 019-9 9.75 9.75 0 016.74 2.74L21 8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 3v5h-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 12a9 9 0 01-9 9 9.75 9.75 0 01-6.74-2.74L3 16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 21v-5h5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Start Over
        </button>
      </div>
    </div>
  );
};

export default QuizResult;