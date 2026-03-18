/**
 * FAQAccordion Component
 * ======================
 * Individual FAQ accordion item
 * 
 * Features:
 * - Smooth expand/collapse animation
 * - Animated plus to minus icon
 * - Popular question badge
 * - Category tag
 * - Answer fade in animation
 * 
 * @component
 */

import React, { useRef, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './FAQAccordion.css';

const FAQAccordion = ({
  item,
  isOpen = false,
  onToggle = null,
  showCategory = false,
}) => {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { question, answer, popular, categoryTitle } = item;

  // Update height when open state changes
  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  // Handle keyboard interaction
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle?.();
    }
  };

  return (
    <article
      className={`faq-accordion ${isOpen ? 'faq-accordion--open' : ''} ${popular ? 'faq-accordion--popular' : ''}`}
    >
      {/* Header/Button */}
      <button
        className="faq-accordion__header"
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-controls={`faq-content-${item.id}`}
      >
        {/* Question Text */}
        <div className="faq-accordion__question-wrapper">
          {/* Popular Badge */}
          {popular && (
            <span className="faq-accordion__badge">Popular</span>
          )}
          
          {/* Category Tag */}
          {showCategory && categoryTitle && (
            <span className="faq-accordion__category">{categoryTitle}</span>
          )}

          {/* Question */}
          <h3 className="faq-accordion__question">{question}</h3>
        </div>

        {/* Icon */}
        <span className="faq-accordion__icon" aria-hidden="true">
          <span className="faq-accordion__icon-line faq-accordion__icon-line--horizontal" />
          <span className="faq-accordion__icon-line faq-accordion__icon-line--vertical" />
        </span>
      </button>

      {/* Content */}
      <div
        id={`faq-content-${item.id}`}
        className="faq-accordion__content"
        style={{ 
          height: prefersReducedMotion ? (isOpen ? 'auto' : 0) : height,
          opacity: isOpen ? 1 : 0,
        }}
        aria-hidden={!isOpen}
      >
        <div ref={contentRef} className="faq-accordion__content-inner">
          <p className="faq-accordion__answer">{answer}</p>
          
          {/* Helpful section (optional enhancement) */}
          {isOpen && (
            <div className="faq-accordion__helpful">
              <span className="faq-accordion__helpful-text">Was this helpful?</span>
              <div className="faq-accordion__helpful-buttons">
                <button className="faq-accordion__helpful-btn" aria-label="Yes, this was helpful">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button className="faq-accordion__helpful-btn" aria-label="No, this was not helpful">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom border/glow for popular items */}
      {popular && <div className="faq-accordion__glow" aria-hidden="true" />}
    </article>
  );
};

export default FAQAccordion;