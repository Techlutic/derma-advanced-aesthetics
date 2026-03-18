/**
 * useParallax Hook
 * ================
 * Creates parallax scrolling effects
 * Moves elements at different speeds based on scroll position
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.speed - Parallax speed (-1 to 1, negative = opposite)
 * @param {string} options.direction - 'vertical' | 'horizontal' | 'both'
 * @param {boolean} options.disabled - Disable the effect
 * @param {number} options.offset - Starting offset
 * 
 * @returns {Object} { ref, style, value, progress }
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const useParallax = (options = {}) => {
  const {
    speed = 0.5,
    direction = 'vertical',
    disabled = false,
    offset = 0,
    clamp = true, // Clamp values to prevent extreme movements
    maxOffset = 200,
  } = options;

  const ref = useRef(null);
  
  const [state, setState] = useState({
    value: 0,
    progress: 0,
    isInView: false,
    x: 0,
    y: 0,
  });

  const ticking = useRef(false);

  // Calculate parallax values
  const calculateParallax = useCallback(() => {
    if (!ref.current || disabled) return;

    const element = ref.current;
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calculate how much of the element is visible
    const elementTop = rect.top;
    const elementBottom = rect.bottom;
    
    // Element is in view if any part is visible
    const isInView = elementBottom > 0 && elementTop < windowHeight;
    
    if (!isInView && clamp) {
      return;
    }

    // Calculate progress (0 when element enters bottom, 1 when exits top)
    // Adjusted for element height for smoother effect
    const elementCenter = elementTop + rect.height / 2;
    const viewportCenter = windowHeight / 2;
    const distanceFromCenter = elementCenter - viewportCenter;
    
    // Normalize to -1 to 1 range (1 when at bottom, -1 when at top)
    const normalizedDistance = distanceFromCenter / (windowHeight / 2 + rect.height / 2);
    const progress = Math.max(0, Math.min(1, (1 - normalizedDistance) / 2));
    
    // Calculate parallax offset
    let value = distanceFromCenter * speed + offset;
    
    // Clamp if needed
    if (clamp) {
      value = Math.max(-maxOffset, Math.min(maxOffset, value));
    }

    // Calculate x and y based on direction
    let x = 0, y = 0;
    
    switch (direction) {
      case 'horizontal':
        x = value;
        break;
      case 'both':
        x = value * 0.5;
        y = value;
        break;
      case 'vertical':
      default:
        y = value;
        break;
    }

    setState({
      value,
      progress,
      isInView,
      x,
      y,
    });
  }, [speed, direction, disabled, offset, clamp, maxOffset]);

  // Handle scroll with requestAnimationFrame
  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(() => {
        calculateParallax();
        ticking.current = false;
      });
      ticking.current = true;
    }
  }, [calculateParallax]);

  // Setup scroll listener
  useEffect(() => {
    if (disabled) return;

    // Initial calculation
    calculateParallax();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [disabled, handleScroll, calculateParallax]);

  // Generate style object
  const style = {
    transform: `translate3d(${state.x}px, ${state.y}px, 0)`,
    willChange: 'transform',
  };

  return {
    ref,
    style,
    value: state.value,
    progress: state.progress,
    isInView: state.isInView,
    x: state.x,
    y: state.y,
  };
};

export default useParallax;

/**
 * useParallaxLayer Hook
 * =====================
 * For creating multi-layer parallax backgrounds
 * 
 * @param {number} layer - Layer index (0 = back, higher = front)
 * @param {number} baseSpeed - Base speed for calculations
 * 
 * @returns {Object} Same as useParallax
 */
export const useParallaxLayer = (layer = 0, baseSpeed = 0.1) => {
  // Closer layers (higher index) move faster
  const speed = baseSpeed * (layer + 1);
  
  return useParallax({
    speed,
    direction: 'vertical',
  });
};

/**
 * useParallaxImage Hook
 * =====================
 * Optimized for parallax image backgrounds
 * 
 * @param {Object} options - Configuration
 * 
 * @returns {Object} { ref, style, wrapperStyle }
 */
export const useParallaxImage = (options = {}) => {
  const {
    speed = 0.3,
    overflow = 50, // Extra height for parallax room
  } = options;

  const parallax = useParallax({ speed });

  // Wrapper style to hide overflow
  const wrapperStyle = {
    overflow: 'hidden',
    position: 'relative',
  };

  // Image style with extra height
  const imageStyle = {
    ...parallax.style,
    height: `calc(100% + ${overflow * 2}px)`,
    marginTop: `-${overflow}px`,
    objectFit: 'cover',
    width: '100%',
  };

  return {
    ref: parallax.ref,
    style: imageStyle,
    wrapperStyle,
    progress: parallax.progress,
    isInView: parallax.isInView,
  };
};

/**
 * useScrollProgress Hook
 * ======================
 * Returns scroll progress of the page (0 to 1)
 * 
 * @returns {Object} { progress, scrollY, direction }
 */
export const useScrollProgress = () => {
  const [state, setState] = useState({
    progress: 0,
    scrollY: 0,
    direction: null,
  });

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
        const direction = scrollY > lastScrollY.current ? 'down' : 'up';
        
        lastScrollY.current = scrollY;

        setState({
          progress: Math.max(0, Math.min(1, progress)),
          scrollY,
          direction,
        });
        
        ticking.current = false;
      });
      ticking.current = true;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return state;
};