/**
 * useMagneticEffect Hook
 * ======================
 * Creates a magnetic pull effect for buttons and interactive elements
 * Element follows cursor when nearby and snaps back when cursor leaves
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.strength - Pull strength (0-1)
 * @param {number} options.distance - Activation distance in pixels
 * @param {number} options.returnSpeed - Speed of return animation
 * @param {boolean} options.disabled - Disable the effect
 * 
 * @returns {Object} { ref, style, isActive, x, y }
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const useMagneticEffect = (options = {}) => {
  const {
    strength = 0.3,
    distance = 100,
    returnSpeed = 0.3,
    disabled = false,
    scale = 1.05,
    innerMovement = true, // Move inner content slightly
  } = options;

  const ref = useRef(null);
  const innerRef = useRef(null);
  
  const [state, setState] = useState({
    x: 0,
    y: 0,
    isActive: false,
    isHovered: false,
  });

  const animationRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  // Lerp function for smooth animation
  const lerp = (start, end, factor) => start + (end - start) * factor;

  // Animate return to center
  const animateReturn = useCallback(() => {
    const ease = returnSpeed;
    
    currentRef.current.x = lerp(currentRef.current.x, 0, ease);
    currentRef.current.y = lerp(currentRef.current.y, 0, ease);

    setState((prev) => ({
      ...prev,
      x: currentRef.current.x,
      y: currentRef.current.y,
    }));

    // Continue animation if not close enough to center
    if (Math.abs(currentRef.current.x) > 0.1 || Math.abs(currentRef.current.y) > 0.1) {
      animationRef.current = requestAnimationFrame(animateReturn);
    } else {
      currentRef.current = { x: 0, y: 0 };
      setState((prev) => ({ ...prev, x: 0, y: 0 }));
    }
  }, [returnSpeed]);

  // Handle mouse move
  const handleMouseMove = useCallback(
    (event) => {
      if (disabled || !ref.current) return;

      const element = ref.current;
      const rect = element.getBoundingClientRect();
      
      // Calculate center of element
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate distance from cursor to center
      const distanceX = event.clientX - centerX;
      const distanceY = event.clientY - centerY;
      const dist = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      // Check if cursor is within activation distance
      if (dist < distance) {
        // Cancel any return animation
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }

        // Calculate pull based on strength
        const pull = (1 - dist / distance) * strength;
        const x = distanceX * pull;
        const y = distanceY * pull;

        currentRef.current = { x, y };
        targetRef.current = { x, y };

        setState({
          x,
          y,
          isActive: true,
          isHovered: true,
        });
      } else if (state.isActive) {
        // Cursor moved outside activation zone
        setState((prev) => ({ ...prev, isActive: false, isHovered: false }));
        animationRef.current = requestAnimationFrame(animateReturn);
      }
    },
    [disabled, distance, strength, state.isActive, animateReturn]
  );

  // Handle mouse leave
  const handleMouseLeave = useCallback(() => {
    if (disabled) return;

    setState((prev) => ({ ...prev, isActive: false, isHovered: false }));
    animationRef.current = requestAnimationFrame(animateReturn);
  }, [disabled, animateReturn]);

  // Setup event listeners
  useEffect(() => {
    if (disabled) return;

    // Use document for mouse tracking (more reliable)
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    const element = ref.current;
    if (element) {
      element.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      
      if (element) {
        element.removeEventListener('mouseleave', handleMouseLeave);
      }

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [disabled, handleMouseMove, handleMouseLeave]);

  // Generate style object
  const style = {
    transform: `translate(${state.x}px, ${state.y}px) scale(${state.isHovered ? scale : 1})`,
    transition: state.isActive 
      ? 'transform 0.1s ease-out' 
      : `transform ${returnSpeed * 2}s cubic-bezier(0.23, 1, 0.32, 1)`,
  };

  // Inner content style (moves opposite direction for depth effect)
  const innerStyle = innerMovement ? {
    transform: `translate(${-state.x * 0.3}px, ${-state.y * 0.3}px)`,
    transition: state.isActive ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
  } : {};

  return {
    ref,
    innerRef,
    style,
    innerStyle,
    isActive: state.isActive,
    isHovered: state.isHovered,
    x: state.x,
    y: state.y,
  };
};

export default useMagneticEffect;

/**
 * MagneticButton Component Helper
 * ===============================
 * Returns props to spread on button element
 */
export const useMagneticButton = (options = {}) => {
  const magnetic = useMagneticEffect({
    strength: 0.4,
    distance: 150,
    scale: 1.02,
    ...options,
  });

  return {
    ref: magnetic.ref,
    style: magnetic.style,
    'data-magnetic': true,
    'data-active': magnetic.isActive,
  };
};