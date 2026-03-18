/**
 * StickyBookingBar Component
 * ==========================
 * Sticky booking bar that appears after scrolling
 * 
 * Features:
 * - Appears after scrolling past hero
 * - Compact treatment selector
 * - Date quick pick
 * - Prominent "Book Now" CTA
 * - Dismiss/minimize option
 * - Mobile: Bottom fixed position
 * 
 * @component
 */

import React, { useState, useEffect, useCallback } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './StickyBookingBar.css';

// Treatment options
const treatments = [
  { value: '', label: 'Select Treatment' },
  { value: 'anti-wrinkle', label: 'Anti-Wrinkle' },
  { value: 'dermal-fillers', label: 'Dermal Fillers' },
  { value: 'lip-enhancement', label: 'Lip Enhancement' },
  { value: 'skin-treatments', label: 'Skin Treatments' },
  { value: 'consultation', label: 'Consultation' },
];

// Quick date options
const getQuickDates = () => {
  const dates = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    // Skip Sundays
    if (date.getDay() === 0) continue;

    dates.push({
      value: date.toISOString().split('T')[0],
      label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' }),
      full: date.toLocaleDateString('en-GB', { weekday: 'long', month: 'long', day: 'numeric' }),
    });

    if (dates.length >= 5) break;
  }

  return dates;
};

const StickyBookingBar = ({
  showAfterScroll = 600,
  bookingUrl = '#booking',
  phoneNumber = '+441234567890',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [quickDates] = useState(getQuickDates);

  const prefersReducedMotion = usePrefersReducedMotion();

  // Handle scroll
  const handleScroll = useCallback(() => {
    if (isDismissed) return;

    const scrollY = window.scrollY;
    const shouldShow = scrollY > showAfterScroll;

    setIsVisible(shouldShow);
  }, [showAfterScroll, isDismissed]);

  // Setup scroll listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Handle dismiss
  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  // Handle minimize/maximize
  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  // Build booking URL with params
  const buildBookingUrl = () => {
    const params = new URLSearchParams();
    if (selectedTreatment) params.set('treatment', selectedTreatment);
    if (selectedDate) params.set('date', selectedDate);

    const queryString = params.toString();
    return queryString ? `${bookingUrl}?${queryString}` : bookingUrl;
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Version */}
      <div
        className={`sticky-booking-bar sticky-booking-bar--desktop ${isMinimized ? 'sticky-booking-bar--minimized' : ''}`}
        role="complementary"
        aria-label="Quick booking"
      >
        <div className="sticky-booking-bar__container">
          {/* Logo/Brand */}
          <div className="sticky-booking-bar__brand">
            <span className="sticky-booking-bar__logo">D</span>
            <span className="sticky-booking-bar__brand-text">Quick Book</span>
          </div>

          {!isMinimized && (
            <>
              {/* Treatment Selector */}
              <div className="sticky-booking-bar__field">
                <label htmlFor="sticky-treatment" className="sr-only">
                  Select Treatment
                </label>
                <select
                  id="sticky-treatment"
                  value={selectedTreatment}
                  onChange={(e) => setSelectedTreatment(e.target.value)}
                  className="sticky-booking-bar__select"
                >
                  {treatments.map((treatment) => (
                    <option key={treatment.value} value={treatment.value}>
                      {treatment.label}
                    </option>
                  ))}
                </select>
                <span className="sticky-booking-bar__select-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M6 9l6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              {/* Quick Date Selection */}
              <div className="sticky-booking-bar__dates">
                {quickDates.map((date) => (
                  <button
                    key={date.value}
                    className={`sticky-booking-bar__date ${selectedDate === date.value ? 'sticky-booking-bar__date--selected' : ''}`}
                    onClick={() => setSelectedDate(selectedDate === date.value ? '' : date.value)}
                    title={date.full}
                  >
                    {date.label}
                  </button>
                ))}
              </div>

              {/* Book Button */}
              <a
                href={buildBookingUrl()}
                className="sticky-booking-bar__book-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                  <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" />
                  <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
                </svg>
                <span>Book Now</span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${phoneNumber}`}
                className="sticky-booking-bar__phone"
                aria-label="Call us"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </>
          )}

          {/* Controls */}
          <div className="sticky-booking-bar__controls">
            <button
              className="sticky-booking-bar__control-btn"
              onClick={toggleMinimize}
              aria-label={isMinimized ? 'Expand booking bar' : 'Minimize booking bar'}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                {isMinimized ? (
                  <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                )}
              </svg>
            </button>
            <button
              className="sticky-booking-bar__control-btn sticky-booking-bar__control-btn--close"
              onClick={handleDismiss}
              aria-label="Close booking bar"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
                <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="sticky-booking-bar sticky-booking-bar--mobile">
        <a
          href={buildBookingUrl()}
          className="sticky-booking-bar__mobile-btn sticky-booking-bar__mobile-btn--primary"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
            <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" />
            <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
          </svg>
          <span>Book Now</span>
        </a>
        <a
          href={`tel:${phoneNumber}`}
          className="sticky-booking-bar__mobile-btn sticky-booking-bar__mobile-btn--secondary"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Call</span>
        </a>
      </div>
    </>
  );
};

export default StickyBookingBar;