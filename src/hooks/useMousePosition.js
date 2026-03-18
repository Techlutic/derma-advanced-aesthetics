/**
 * useMousePosition Hook
 * =====================
 * Tracks mouse position for parallax effects, cursor following, etc.
 * Provides raw coordinates and normalized values (-1 to 1)
 * 
 * @param {Object} options - Configuration options
 * @param {boolean} options.normalized - Return normalized values (-1 to 1)
 * @param {boolean} options.centered - Center point at element center
 * @param {React.RefObject} options.containerRef - Container element reference
 * @param {number} options.smoothing - Smoothing factor (0-1, higher = more smoothing)
 * @param {boolean} options.disabled - Disable tracking
 * 
 * @returns {Object} { x, y, normalizedX, normalizedY, isInside }
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const useMousePosition = (options = {}) => {
  const {
    normalized = false,
    centered = true,
    containerRef = null,
    smoothing = 0,
    disabled = false,
    throttleMs = 16, // ~60fps
  } = options;

  // Raw mouse coordinates
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
    isInside: false,
    clientX: 0,
    clientY: 0,
  });

  // Refs for animation frame and last position
  const animationFrameRef = useRef(null);
  const lastUpdateRef = useRef(0);
  const targetPositionRef = useRef({ x: 0, y: 0 });
  const currentPositionRef = useRef({ x: 0, y: 0 });

  // Smooth position update using lerp
  const lerp = (start, end, factor) => {
    return start + (end - start) * factor;
  };

  // Update position with optional smoothing
  const updatePosition = useCallback(() => {
    if (smoothing > 0) {
      const smoothFactor = 1 - smoothing;
      currentPositionRef.current.x = lerp(
        currentPositionRef.current.x,
        targetPositionRef.current.x,
        smoothFactor
      );
      currentPositionRef.current.y = lerp(
        currentPositionRef.current.y,
        targetPositionRef.current.y,
        smoothFactor
      );

      setPosition((prev) => ({
        ...prev,
        x: currentPositionRef.current.x,
        y: currentPositionRef.current.y,
      }));

      // Continue animation if not close enough
      const dx = Math.abs(targetPositionRef.current.x - currentPositionRef.current.x);
      const dy = Math.abs(targetPositionRef.current.y - currentPositionRef.current.y);
      
      if (dx > 0.1 || dy > 0.1) {
        animationFrameRef.current = requestAnimationFrame(updatePosition);
      }
    }
  }, [smoothing]);

  // Handle mouse move
  const handleMouseMove = useCallback(
    (event) => {
      if (disabled) return;

      const now = Date.now();
      if (now - lastUpdateRef.current < throttleMs) return;
      lastUpdateRef.current = now;

      let x, y, normalizedX, normalizedY;
      const container = containerRef?.current;

      if (container) {
        // Position relative to container
        const rect = container.getBoundingClientRect();
        x = event.clientX - rect.left;
        y = event.clientY - rect.top;

        if (centered) {
          // Center-based coordinates
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          x = event.clientX - rect.left - centerX;
          y = event.clientY - rect.top - centerY;
          
          // Normalized (-1 to 1)
          normalizedX = x / centerX;
          normalizedY = y / centerY;
        } else {
          // Normalized (0 to 1)
          normalizedX = x / rect.width;
          normalizedY = y / rect.height;
        }
      } else {
        // Position relative to window
        x = event.clientX;
        y = event.clientY;

        if (centered) {
          const centerX = window.innerWidth / 2;
          const centerY = window.innerHeight / 2;
          x = event.clientX - centerX;
          y = event.clientY - centerY;
          
          normalizedX = x / centerX;
          normalizedY = y / centerY;
        } else {
          normalizedX = x / window.innerWidth;
          normalizedY = y / window.innerHeight;
        }
      }

      // Clamp normalized values
      normalizedX = Math.max(-1, Math.min(1, normalizedX));
      normalizedY = Math.max(-1, Math.min(1, normalizedY));

      const newPosition = {
        x: normalized ? normalizedX : x,
        y: normalized ? normalizedY : y,
        normalizedX,
        normalizedY,
        isInside: true,
        clientX: event.clientX,
        clientY: event.clientY,
      };

      if (smoothing > 0) {
        targetPositionRef.current = { x: newPosition.x, y: newPosition.y };
        setPosition((prev) => ({
          ...prev,
          normalizedX,
          normalizedY,
          isInside: true,
          clientX: event.clientX,
          clientY: event.clientY,
        }));
        
        if (!animationFrameRef.current) {
          animationFrameRef.current = requestAnimationFrame(updatePosition);
        }
      } else {
        setPosition(newPosition);
      }
    },
    [disabled, normalized, centered, containerRef, throttleMs, smoothing, updatePosition]
  );

  // Handle mouse leave
  const handleMouseLeave = useCallback(() => {
    setPosition((prev) => ({
      ...prev,
      isInside: false,
    }));
  }, []);

  // Handle mouse enter
  const handleMouseEnter = useCallback(() => {
    setPosition((prev) => ({
      ...prev,
      isInside: true,
    }));
  }, []);

  useEffect(() => {
    if (disabled) return;

    const container = containerRef?.current;
    const target = container || window;

    target.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    if (container) {
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('mouseenter', handleMouseEnter);
    }

    return () => {
      target.removeEventListener('mousemove', handleMouseMove);
      
      if (container) {
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('mouseenter', handleMouseEnter);
      }

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [disabled, containerRef, handleMouseMove, handleMouseLeave, handleMouseEnter]);

  return position;
};

export default useMousePosition;

/**
 * useMouseParallax Hook
 * =====================
 * Simplified hook for parallax effects based on mouse position
 * 
 * @param {number} intensity - Movement intensity multiplier
 * @param {Object} options - useMousePosition options
 * 
 * @returns {Object} { x, y, style }
 */
export const useMouseParallax = (intensity = 20, options = {}) => {
  const { normalizedX, normalizedY, isInside } = useMousePosition({
    ...options,
    normalized: true,
    centered: true,
  });

  const x = isInside ? normalizedX * intensity : 0;
  const y = isInside ? normalizedY * intensity : 0;

  const style = {
    transform: `translate(${x}px, ${y}px)`,
    transition: isInside ? 'none' : 'transform 0.5s ease-out',
  };

  return { x, y, style, isInside };
};

/**
 * useMouseRotate Hook
 * ===================
 * Hook for 3D rotation effects based on mouse position
 * 
 * @param {number} maxRotation - Maximum rotation in degrees
 * @param {Object} options - useMousePosition options
 * 
 * @returns {Object} { rotateX, rotateY, style }
 */
export const useMouseRotate = (maxRotation = 15, options = {}) => {
  const { normalizedX, normalizedY, isInside } = useMousePosition({
    ...options,
    normalized: true,
    centered: true,
  });

  // Invert Y for natural rotation feel
  const rotateX = isInside ? -normalizedY * maxRotation : 0;
  const rotateY = isInside ? normalizedX * maxRotation : 0;

  const style = {
    transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    transition: isInside ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
  };

  return { rotateX, rotateY, style, isInside };
};