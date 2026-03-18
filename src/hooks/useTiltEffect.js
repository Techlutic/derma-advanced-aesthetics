/**
 * useTiltEffect Hook
 * ==================
 * Creates 3D tilt/perspective effect on cards and containers
 * Follows mouse position to create depth illusion
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.maxTilt - Maximum tilt angle in degrees
 * @param {number} options.perspective - CSS perspective value
 * @param {number} options.scale - Scale on hover
 * @param {number} options.speed - Transition speed
 * @param {boolean} options.glare - Enable glare effect
 * @param {number} options.maxGlare - Maximum glare opacity
 * @param {boolean} options.disabled - Disable the effect
 * 
 * @returns {Object} { ref, style, glareStyle, isHovered }
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const useTiltEffect = (options = {}) => {
  const {
    maxTilt = 15,
    perspective = 1000,
    scale = 1.02,
    speed = 400,
    glare = true,
    maxGlare = 0.3,
    disabled = false,
    reverse = false,
    reset = true, // Reset on mouse leave
    easing = 'cubic-bezier(0.23, 1, 0.32, 1)',
  } = options;

  const ref = useRef(null);
  
  const [state, setState] = useState({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    glareX: 50,
    glareY: 50,
    glareOpacity: 0,
    isHovered: false,
  });

  // Calculate tilt values from mouse position
  const calculateTilt = useCallback(
    (event) => {
      if (!ref.current) return null;

      const element = ref.current;
      const rect = element.getBoundingClientRect();
      
      // Get mouse position relative to element
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      // Calculate center
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate percentage from center (-1 to 1)
      const percentX = (x - centerX) / centerX;
      const percentY = (y - centerY) / centerY;
      
      // Calculate tilt (reversed Y for natural feel)
      const tiltX = (reverse ? percentY : -percentY) * maxTilt;
      const tiltY = (reverse ? -percentX : percentX) * maxTilt;
      
      // Calculate glare position
      const glareX = (percentX + 1) * 50; // 0 to 100
      const glareY = (percentY + 1) * 50; // 0 to 100
      
      return {
        rotateX: tiltX,
        rotateY: tiltY,
        glareX,
        glareY,
        glareOpacity: glare ? Math.max(Math.abs(percentX), Math.abs(percentY)) * maxGlare : 0,
      };
    },
    [maxTilt, reverse, glare, maxGlare]
  );

  // Handle mouse move
  const handleMouseMove = useCallback(
    (event) => {
      if (disabled) return;

      const tilt = calculateTilt(event);
      if (!tilt) return;

      setState((prev) => ({
        ...prev,
        ...tilt,
        scale,
        isHovered: true,
      }));
    },
    [disabled, calculateTilt, scale]
  );

  // Handle mouse enter
  const handleMouseEnter = useCallback(() => {
    if (disabled) return;

    setState((prev) => ({
      ...prev,
      scale,
      isHovered: true,
    }));
  }, [disabled, scale]);

  // Handle mouse leave
  const handleMouseLeave = useCallback(() => {
    if (disabled) return;

    if (reset) {
      setState({
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        glareX: 50,
        glareY: 50,
        glareOpacity: 0,
        isHovered: false,
      });
    } else {
      setState((prev) => ({
        ...prev,
        scale: 1,
        isHovered: false,
      }));
    }
  }, [disabled, reset]);

  // Setup event listeners
  useEffect(() => {
    const element = ref.current;
    if (!element || disabled) return;

    element.addEventListener('mousemove', handleMouseMove, { passive: true });
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [disabled, handleMouseMove, handleMouseEnter, handleMouseLeave]);

  // Generate transform style
  const style = {
    transform: `
      perspective(${perspective}px) 
      rotateX(${state.rotateX}deg) 
      rotateY(${state.rotateY}deg) 
      scale3d(${state.scale}, ${state.scale}, ${state.scale})
    `,
    transition: state.isHovered 
      ? `transform ${speed / 4}ms ${easing}`
      : `transform ${speed}ms ${easing}`,
    transformStyle: 'preserve-3d',
    willChange: 'transform',
  };

  // Glare style
  const glareStyle = glare ? {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    borderRadius: 'inherit',
    background: `
      radial-gradient(
        circle at ${state.glareX}% ${state.glareY}%,
        rgba(255, 255, 255, ${state.glareOpacity}) 0%,
        transparent 60%
      )
    `,
    transition: state.isHovered 
      ? `opacity ${speed / 4}ms ${easing}`
      : `opacity ${speed}ms ${easing}`,
    opacity: state.isHovered ? 1 : 0,
  } : {};

  // Props to spread on container
  const containerProps = {
    ref,
    style: {
      ...style,
      position: 'relative',
      overflow: 'hidden',
    },
    'data-tilt': true,
    'data-tilt-active': state.isHovered,
  };

  return {
    ref,
    style,
    glareStyle,
    containerProps,
    isHovered: state.isHovered,
    rotateX: state.rotateX,
    rotateY: state.rotateY,
  };
};

export default useTiltEffect;

/**
 * Tilt3DCard - Returns ready-to-use props for a 3D card
 */
export const useTilt3DCard = (options = {}) => {
  const tilt = useTiltEffect({
    maxTilt: 10,
    perspective: 1000,
    scale: 1.02,
    glare: true,
    maxGlare: 0.2,
    ...options,
  });

  return {
    containerRef: tilt.ref,
    containerStyle: tilt.style,
    glareElement: tilt.glareStyle,
    isActive: tilt.isHovered,
  };
};