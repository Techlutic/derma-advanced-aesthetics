/**
 * ComparisonSlider Component
 * ==========================
 * Interactive before/after image comparison slider
 * 
 * Features:
 * - Smooth drag functionality
 * - Touch support for mobile
 * - Keyboard accessible
 * - Auto-demo animation
 * - Comparison labels
 * - Zoom on hover (optional)
 * 
 * @component
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './ComparisonSlider.css';

const ComparisonSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  initialPosition = 50,
  onInteraction = null,
  autoDemo = false,
  autoDemoSpeed = 3000,
  className = '',
}) => {
  const [sliderPosition, setSliderPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({ before: false, after: false });

  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const autoDemoRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Check if both images are loaded
  const allImagesLoaded = imagesLoaded.before && imagesLoaded.after;

  // Calculate slider position from event
  const calculatePosition = useCallback((clientX) => {
    if (!containerRef.current) return sliderPosition;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    
    return Math.max(0, Math.min(100, percentage));
  }, [sliderPosition]);

  // Handle mouse/touch move
  const handleMove = useCallback((clientX) => {
    if (onInteraction) onInteraction();
    const newPosition = calculatePosition(clientX);
    setSliderPosition(newPosition);
  }, [calculatePosition, onInteraction]);

  // Mouse event handlers
  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    if (onInteraction) onInteraction();
    handleMove(e.clientX);
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Touch event handlers
  const handleTouchStart = (e) => {
    setIsDragging(true);
    if (onInteraction) onInteraction();
    handleMove(e.touches[0].clientX);
  };

  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (onInteraction) onInteraction();
    
    const step = e.shiftKey ? 10 : 2;
    
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        setSliderPosition(prev => Math.max(0, prev - step));
        break;
      case 'ArrowRight':
        e.preventDefault();
        setSliderPosition(prev => Math.min(100, prev + step));
        break;
      case 'Home':
        e.preventDefault();
        setSliderPosition(0);
        break;
      case 'End':
        e.preventDefault();
        setSliderPosition(100);
        break;
      default:
        break;
    }
  };

  // Setup global event listeners for dragging
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  // Auto-demo animation
  useEffect(() => {
    if (!autoDemo || isDragging || isHovering || prefersReducedMotion) {
      if (autoDemoRef.current) {
        cancelAnimationFrame(autoDemoRef.current);
      }
      return;
    }

    let startTime = null;
    let direction = 1;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      // Oscillate between 25% and 75%
      const progress = (elapsed % autoDemoSpeed) / autoDemoSpeed;
      const easeProgress = Math.sin(progress * Math.PI);
      const position = 25 + easeProgress * 50;
      
      setSliderPosition(position);
      autoDemoRef.current = requestAnimationFrame(animate);
    };

    autoDemoRef.current = requestAnimationFrame(animate);

    return () => {
      if (autoDemoRef.current) {
        cancelAnimationFrame(autoDemoRef.current);
      }
    };
  }, [autoDemo, isDragging, isHovering, prefersReducedMotion, autoDemoSpeed]);

  // Reset position when images change
  useEffect(() => {
    setSliderPosition(initialPosition);
    setImagesLoaded({ before: false, after: false });
  }, [beforeImage, afterImage, initialPosition]);

  return (
    <div
      ref={containerRef}
      className={`comparison-slider ${isDragging ? 'comparison-slider--dragging' : ''} ${allImagesLoaded ? 'comparison-slider--loaded' : ''} ${className}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPosition)}
      aria-label="Image comparison slider"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Loading Skeleton */}
      {!allImagesLoaded && (
        <div className="comparison-slider__skeleton">
          <div className="comparison-slider__skeleton-shimmer" />
        </div>
      )}

      {/* Before Image (Background) */}
      <div className="comparison-slider__before">
        <img
          src={beforeImage}
          alt="Before treatment"
          className="comparison-slider__image"
          draggable="false"
          onLoad={() => setImagesLoaded(prev => ({ ...prev, before: true }))}
        />
        <span className="comparison-slider__label comparison-slider__label--before">
          {beforeLabel}
        </span>
      </div>

      {/* After Image (Overlay with clip) */}
      <div 
        className="comparison-slider__after"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={afterImage}
          alt="After treatment"
          className="comparison-slider__image"
          draggable="false"
          onLoad={() => setImagesLoaded(prev => ({ ...prev, after: true }))}
        />
        <span className="comparison-slider__label comparison-slider__label--after">
          {afterLabel}
        </span>
      </div>

      {/* Slider Handle */}
      <div
        ref={sliderRef}
        className="comparison-slider__handle"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className="comparison-slider__handle-line" />
        <div className="comparison-slider__handle-button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 8l-6-6-6 6M6 16l6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="rotate(90 12 12)"/>
          </svg>
        </div>
        <div className="comparison-slider__handle-line" />
      </div>

      {/* Instructions */}
      <div className="comparison-slider__instructions">
        <span>Drag to compare</span>
      </div>
    </div>
  );
};

export default ComparisonSlider;