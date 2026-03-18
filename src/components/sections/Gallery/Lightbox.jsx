/**
 * Lightbox Component
 * ==================
 * Full-screen image/video lightbox with navigation
 * 
 * Features:
 * - Full-screen display
 * - Keyboard navigation (arrows, escape)
 * - Touch swipe support
 * - Zoom functionality
 * - Video support
 * - Image counter
 * - Smooth transitions
 * 
 * @component
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './Lightbox.css';

const Lightbox = ({
  items = [],
  isOpen = false,
  initialIndex = 0,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoading, setIsLoading] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  const lightboxRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const currentItem = items[currentIndex];
  const totalItems = items.length;

  // Update index when initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Navigate to next item
  const goNext = useCallback(() => {
    setIsLoading(true);
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  }, [totalItems]);

  // Navigate to previous item
  const goPrev = useCallback(() => {
    setIsLoading(true);
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  }, [totalItems]);

  // Toggle zoom
  const toggleZoom = useCallback(() => {
    if (currentItem?.type !== 'video') {
      setIsZoomed((prev) => !prev);
    }
  }, [currentItem]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowRight':
          goNext();
          break;
        case 'ArrowLeft':
          goPrev();
          break;
        case 'Escape':
          onClose();
          break;
        case ' ':
          e.preventDefault();
          toggleZoom();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, goNext, goPrev, onClose, toggleZoom]);

  // Touch handling for swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    setTouchStart(null);
  };

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === lightboxRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={lightboxRef}
      className={`lightbox ${isOpen ? 'lightbox--open' : ''}`}
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {/* Close Button */}
      <button
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round"/>
          <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Navigation */}
      {totalItems > 1 && (
        <>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={goPrev}
            aria-label="Previous image"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={goNext}
            aria-label="Next image"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </>
      )}

      {/* Main Content */}
      <div className={`lightbox__content ${isZoomed ? 'lightbox__content--zoomed' : ''}`}>
        {/* Loading Spinner */}
        {isLoading && (
          <div className="lightbox__loading">
            <div className="lightbox__spinner" />
          </div>
        )}

        {/* Image */}
        {currentItem?.type === 'image' && (
          <img
            src={currentItem.src}
            alt={currentItem.title || 'Gallery image'}
            className={`lightbox__image ${isLoading ? '' : 'lightbox__image--loaded'}`}
            onClick={toggleZoom}
            onLoad={() => setIsLoading(false)}
            draggable="false"
          />
        )}

        {/* Before/After */}
        {currentItem?.type === 'beforeAfter' && (
          <div className="lightbox__before-after">
            <div className="lightbox__ba-image">
              <span className="lightbox__ba-label">Before</span>
              <img
                src={currentItem.beforeSrc}
                alt="Before"
                onLoad={() => setIsLoading(false)}
              />
            </div>
            <div className="lightbox__ba-image">
              <span className="lightbox__ba-label">After</span>
              <img
                src={currentItem.afterSrc}
                alt="After"
                onLoad={() => setIsLoading(false)}
              />
            </div>
          </div>
        )}

        {/* Video */}
        {currentItem?.type === 'video' && (
          <video
            src={currentItem.src}
            className="lightbox__video"
            controls
            autoPlay
            onLoadedData={() => setIsLoading(false)}
          />
        )}
      </div>

      {/* Info Bar */}
      <div className="lightbox__info">
        <div className="lightbox__details">
          <h3 className="lightbox__title">{currentItem?.title}</h3>
          {currentItem?.description && (
            <p className="lightbox__description">{currentItem.description}</p>
          )}
        </div>

        <div className="lightbox__counter">
          {currentIndex + 1} / {totalItems}
        </div>
      </div>

      {/* Thumbnails (optional for larger galleries) */}
      {totalItems > 1 && totalItems <= 10 && (
        <div className="lightbox__thumbnails">
          {items.map((item, index) => (
            <button
              key={item.id}
              className={`lightbox__thumbnail ${index === currentIndex ? 'lightbox__thumbnail--active' : ''}`}
              onClick={() => {
                setIsLoading(true);
                setCurrentIndex(index);
              }}
              aria-label={`Go to image ${index + 1}`}
            >
              <img src={item.thumbnail} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Lightbox;