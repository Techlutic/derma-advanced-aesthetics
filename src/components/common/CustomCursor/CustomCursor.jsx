/**
 * CustomCursor Component
 * ======================
 * Premium custom cursor with multiple states and effects
 * 
 * Features:
 * - Smooth following animation
 * - Hover state changes (expand, text display)
 * - Magnetic attraction to interactive elements
 * - Blend mode for contrast
 * - Mobile detection (hidden on touch devices)
 * - Performance optimized
 * 
 * @component
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useMediaQuery } from '../../../hooks';
import './CustomCursor.css';

const CustomCursor = ({
  color = 'var(--primary-gold)',
  size = 12,
  expandedSize = 60,
  trailDelay = 0.08,
  blendMode = true,
  showTrail = true,
  disabled = false,
}) => {
  // State
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailPosition, setTrailPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isHidden, setIsHidden] = useState(false);
  const [cursorType, setCursorType] = useState('default');

  // Refs
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const animationRef = useRef(null);
  const trailAnimationRef = useRef(null);

  // Check for touch device
  const isTouchDevice = useMediaQuery('(hover: none)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  // Lerp function for smooth animation
  const lerp = (start, end, factor) => start + (end - start) * factor;

  // Update trail position with delay
  const updateTrailPosition = useCallback(() => {
    setTrailPosition((prev) => ({
      x: lerp(prev.x, position.x, trailDelay),
      y: lerp(prev.y, position.y, trailDelay),
    }));

    trailAnimationRef.current = requestAnimationFrame(updateTrailPosition);
  }, [position, trailDelay]);

  // Handle mouse movement
  const handleMouseMove = useCallback((e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  }, []);

  // Handle mouse down
  const handleMouseDown = useCallback(() => {
    setIsClicking(true);
  }, []);

  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    setIsClicking(false);
  }, []);

  // Handle mouse leave window
  const handleMouseLeave = useCallback(() => {
    setIsHidden(true);
  }, []);

  // Handle mouse enter window
  const handleMouseEnter = useCallback(() => {
    setIsHidden(false);
  }, []);

  // Setup interactive element detection
  useEffect(() => {
    if (disabled || isTouchDevice || prefersReducedMotion) return;

    // Selectors for interactive elements
    const interactiveSelectors = [
      'a',
      'button',
      '[role="button"]',
      'input',
      'textarea',
      'select',
      '[data-cursor]',
      '[data-cursor-text]',
      '[data-cursor-stick]',
      '.clickable',
      '.magnetic-button',
    ].join(', ');

    // Handle hover on interactive elements
    const handleElementEnter = (e) => {
      const target = e.target.closest(interactiveSelectors);
      if (!target) return;

      setIsHovering(true);

      // Check for custom cursor text
      const cursorText = target.dataset.cursorText;
      if (cursorText) {
        setHoverText(cursorText);
      }

      // Check for cursor type
      const cursorTypeAttr = target.dataset.cursor;
      if (cursorTypeAttr) {
        setCursorType(cursorTypeAttr);
      }

      // Check for image/gallery
      if (target.tagName === 'IMG' || target.closest('[data-cursor="view"]')) {
        setHoverText('View');
        setCursorType('view');
      }

      // Check for links
      if (target.tagName === 'A' && !cursorText) {
        setCursorType('link');
      }
    };

    const handleElementLeave = (e) => {
      const target = e.target.closest(interactiveSelectors);
      if (!target) return;

      setIsHovering(false);
      setHoverText('');
      setCursorType('default');
    };

    // Add event listeners
    document.addEventListener('mouseover', handleElementEnter);
    document.addEventListener('mouseout', handleElementLeave);

    return () => {
      document.removeEventListener('mouseover', handleElementEnter);
      document.removeEventListener('mouseout', handleElementLeave);
    };
  }, [disabled, isTouchDevice, prefersReducedMotion]);

  // Setup mouse tracking
  useEffect(() => {
    if (disabled || isTouchDevice || prefersReducedMotion) return;

    // Add class to body for hiding default cursor
    document.body.classList.add('has-custom-cursor');

    // Event listeners
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Start trail animation
    if (showTrail) {
      trailAnimationRef.current = requestAnimationFrame(updateTrailPosition);
    }

    return () => {
      document.body.classList.remove('has-custom-cursor');
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (trailAnimationRef.current) {
        cancelAnimationFrame(trailAnimationRef.current);
      }
    };
  }, [
    disabled,
    isTouchDevice,
    prefersReducedMotion,
    showTrail,
    handleMouseMove,
    handleMouseDown,
    handleMouseUp,
    handleMouseLeave,
    handleMouseEnter,
    updateTrailPosition,
  ]);

  // Don't render on touch devices or when disabled
  if (disabled || isTouchDevice || prefersReducedMotion) {
    return null;
  }

  // CSS custom properties
  const cursorStyle = {
    '--cursor-x': `${position.x}px`,
    '--cursor-y': `${position.y}px`,
    '--cursor-size': `${size}px`,
    '--cursor-expanded-size': `${expandedSize}px`,
    '--cursor-color': color,
  };

  const trailStyle = {
    '--trail-x': `${trailPosition.x}px`,
    '--trail-y': `${trailPosition.y}px`,
  };

  // Determine cursor classes
  const cursorClasses = [
    'custom-cursor',
    isHovering && 'custom-cursor--hovering',
    isClicking && 'custom-cursor--clicking',
    isHidden && 'custom-cursor--hidden',
    hoverText && 'custom-cursor--has-text',
    blendMode && 'custom-cursor--blend',
    cursorType && `custom-cursor--${cursorType}`,
  ]
    .filter(Boolean)
    .join(' ');

  const trailClasses = [
    'custom-cursor__trail',
    isHovering && 'custom-cursor__trail--hovering',
    isHidden && 'custom-cursor__trail--hidden',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className={cursorClasses}
        style={cursorStyle}
        aria-hidden="true"
      >
        {hoverText && (
          <span className="custom-cursor__text">{hoverText}</span>
        )}
      </div>

      {/* Trail/outline circle */}
      {showTrail && (
        <div
          ref={trailRef}
          className={trailClasses}
          style={{ ...cursorStyle, ...trailStyle }}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default CustomCursor;