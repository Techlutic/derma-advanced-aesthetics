/**
 * useCountUp Hook
 * ================
 * Animated number counter with easing
 * Perfect for statistics, achievements, and metrics
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.end - Target number to count to
 * @param {number} options.start - Starting number
 * @param {number} options.duration - Animation duration in ms
 * @param {boolean} options.startOnView - Start when element is visible
 * @param {string} options.easing - Easing function name
 * @param {number} options.decimals - Decimal places to show
 * @param {string} options.prefix - Prefix string (e.g., '£')
 * @param {string} options.suffix - Suffix string (e.g., '+', '%')
 * @param {boolean} options.separator - Use thousand separators
 * 
 * @returns {Object} { value, displayValue, isAnimating, ref, start, reset }
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import useScrollAnimation from './useScrollAnimation';

// Easing functions
const easingFunctions = {
  linear: (t) => t,
  easeOut: (t) => 1 - Math.pow(1 - t, 3),
  easeIn: (t) => t * t * t,
  easeInOut: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
  easeOutBack: (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};

const useCountUp = (options = {}) => {
  const {
    end = 100,
    start = 0,
    duration = 2000,
    startOnView = true,
    easing = 'easeOutExpo',
    decimals = 0,
    prefix = '',
    suffix = '',
    separator = true,
    delay = 0,
    onComplete = null,
    disabled = false,
  } = options;

  const [value, setValue] = useState(start);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);
  
  // Scroll trigger
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.3,
    triggerOnce: true,
    disabled: !startOnView || disabled,
  });

  // Format number with separators
  const formatNumber = useCallback((num) => {
    const fixed = num.toFixed(decimals);
    
    if (!separator) {
      return `${prefix}${fixed}${suffix}`;
    }

    const parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    return `${prefix}${parts.join('.')}${suffix}`;
  }, [decimals, prefix, suffix, separator]);

  // Animation loop
  const animate = useCallback((timestamp) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp;
    }

    const elapsed = timestamp - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    
    // Apply easing
    const easingFn = easingFunctions[easing] || easingFunctions.easeOutExpo;
    const easedProgress = easingFn(progress);
    
    // Calculate current value
    const currentValue = start + (end - start) * easedProgress;
    setValue(currentValue);

    if (progress < 1) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      setValue(end);
      setIsAnimating(false);
      setHasCompleted(true);
      
      if (onComplete) {
        onComplete();
      }
    }
  }, [start, end, duration, easing, onComplete]);

  // Start counting
  const startCounting = useCallback(() => {
    if (disabled || isAnimating) return;

    setIsAnimating(true);
    setHasCompleted(false);
    startTimeRef.current = null;

    if (delay > 0) {
      setTimeout(() => {
        animationRef.current = requestAnimationFrame(animate);
      }, delay);
    } else {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [disabled, isAnimating, animate, delay]);

  // Reset counter
  const reset = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setValue(start);
    setIsAnimating(false);
    setHasCompleted(false);
    startTimeRef.current = null;
  }, [start]);

  // Start on visibility
  useEffect(() => {
    if (startOnView && isVisible && !hasCompleted && !isAnimating) {
      startCounting();
    }
  }, [isVisible, startOnView, hasCompleted, isAnimating, startCounting]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return {
    value,
    displayValue: formatNumber(value),
    rawValue: value,
    isAnimating,
    hasCompleted,
    ref,
    start: startCounting,
    reset,
    progress: (value - start) / (end - start),
  };
};

export default useCountUp;

/**
 * useCountUpGroup Hook
 * ====================
 * Manage multiple counters with staggered start
 * 
 * @param {Array} counters - Array of counter configs
 * @param {Object} options - Group options
 * 
 * @returns {Object} { counters, startAll, resetAll, ref }
 */
export const useCountUpGroup = (counterConfigs = [], options = {}) => {
  const {
    staggerDelay = 150,
    startOnView = true,
  } = options;

  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.3,
    triggerOnce: true,
    disabled: !startOnView,
  });

  const [hasStarted, setHasStarted] = useState(false);
  const countersRef = useRef([]);

  // Initialize counters
  const counters = counterConfigs.map((config, index) => {
    const delay = (options.delay || 0) + index * staggerDelay;
    
    return useCountUp({
      ...config,
      delay,
      startOnView: false, // We'll control this manually
      disabled: !hasStarted,
    });
  });

  // Start all counters when visible
  useEffect(() => {
    if (startOnView && isVisible && !hasStarted) {
      setHasStarted(true);
      counters.forEach((counter, index) => {
        setTimeout(() => {
          counter.start();
        }, index * staggerDelay);
      });
    }
  }, [isVisible, startOnView, hasStarted, staggerDelay]);

  // Start all manually
  const startAll = useCallback(() => {
    setHasStarted(true);
    counters.forEach((counter, index) => {
      setTimeout(() => {
        counter.start();
      }, index * staggerDelay);
    });
  }, [counters, staggerDelay]);

  // Reset all
  const resetAll = useCallback(() => {
    setHasStarted(false);
    counters.forEach((counter) => counter.reset());
  }, [counters]);

  return {
    counters,
    startAll,
    resetAll,
    ref,
    isVisible,
    hasStarted,
  };
};

/**
 * Counter Presets
 * ===============
 * Common counter configurations
 */
export const counterPresets = {
  years: {
    suffix: '+',
    decimals: 0,
    duration: 2000,
    easing: 'easeOutExpo',
  },
  clients: {
    suffix: '+',
    decimals: 0,
    duration: 2500,
    easing: 'easeOutQuart',
    separator: true,
  },
  rating: {
    decimals: 1,
    duration: 1500,
    easing: 'easeOutBack',
  },
  percentage: {
    suffix: '%',
    decimals: 0,
    duration: 2000,
    easing: 'easeOutExpo',
  },
  currency: {
    prefix: '£',
    decimals: 0,
    duration: 2000,
    separator: true,
    easing: 'easeOutExpo',
  },
  treatments: {
    suffix: '+',
    decimals: 0,
    duration: 2200,
    separator: true,
    easing: 'easeOutQuart',
  },
};