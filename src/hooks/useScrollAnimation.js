/**
 * useScrollAnimation Hook
 * ========================
 * Intersection Observer hook for triggering animations on scroll
 * Provides visibility detection and animation control
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.threshold - Visibility threshold (0-1)
 * @param {string} options.rootMargin - Root margin for early/late triggering
 * @param {boolean} options.triggerOnce - Only trigger animation once
 * @param {boolean} options.disabled - Disable the observer
 * 
 * @returns {Object} { ref, isVisible, hasAnimated, entry }
 */

import { useState, useEffect, useRef, useCallback } from 'react';

const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    disabled = false,
    delay = 0,
  } = options;

  // State for visibility and animation status
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [entry, setEntry] = useState(null);
  
  // Ref for the target element
  const ref = useRef(null);
  
  // Ref for timeout cleanup
  const timeoutRef = useRef(null);

  // Callback when intersection changes
  const handleIntersection = useCallback(
    (entries) => {
      const [entry] = entries;
      setEntry(entry);

      if (entry.isIntersecting) {
        // Clear any existing timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        // Apply delay if specified
        if (delay > 0) {
          timeoutRef.current = setTimeout(() => {
            setIsVisible(true);
            if (triggerOnce) {
              setHasAnimated(true);
            }
          }, delay);
        } else {
          setIsVisible(true);
          if (triggerOnce) {
            setHasAnimated(true);
          }
        }
      } else if (!triggerOnce) {
        // Reset visibility when leaving viewport (if not triggerOnce)
        setIsVisible(false);
      }
    },
    [triggerOnce, delay]
  );

  useEffect(() => {
    // Don't observe if disabled or already animated (with triggerOnce)
    if (disabled || (triggerOnce && hasAnimated)) {
      return;
    }

    const element = ref.current;
    if (!element) return;

    // Check for IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
      // Fallback: immediately show element
      setIsVisible(true);
      setHasAnimated(true);
      return;
    }

    // Create observer
    const observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin,
    });

    observer.observe(element);

    // Cleanup
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, disabled, hasAnimated, handleIntersection]);

  // Reset function to allow re-animation
  const reset = useCallback(() => {
    setIsVisible(false);
    setHasAnimated(false);
  }, []);

  return {
    ref,
    isVisible,
    hasAnimated,
    entry,
    reset,
  };
};

export default useScrollAnimation;

/**
 * useScrollAnimationGroup Hook
 * ============================
 * For staggered animations on multiple elements
 * 
 * @param {number} itemCount - Number of items to animate
 * @param {Object} options - Same options as useScrollAnimation
 * @param {number} options.staggerDelay - Delay between each item (ms)
 * 
 * @returns {Object} { containerRef, isVisible, getItemStyle, getItemDelay }
 */
export const useScrollAnimationGroup = (itemCount, options = {}) => {
  const {
    staggerDelay = 100,
    ...scrollOptions
  } = options;

  const { ref: containerRef, isVisible, hasAnimated } = useScrollAnimation(scrollOptions);

  // Get animation delay for each item
  const getItemDelay = useCallback(
    (index) => {
      return isVisible ? index * staggerDelay : 0;
    },
    [isVisible, staggerDelay]
  );

  // Get inline style for each item
  const getItemStyle = useCallback(
    (index) => {
      return {
        '--index': index,
        '--stagger-delay': `${index * staggerDelay}ms`,
        animationDelay: isVisible ? `${index * staggerDelay}ms` : '0ms',
        transitionDelay: isVisible ? `${index * staggerDelay}ms` : '0ms',
      };
    },
    [isVisible, staggerDelay]
  );

  return {
    containerRef,
    isVisible,
    hasAnimated,
    getItemStyle,
    getItemDelay,
  };
};

/**
 * useInView Hook (Simplified version)
 * ====================================
 * Simple hook to check if element is in viewport
 * 
 * @param {Object} options - IntersectionObserver options
 * @returns {Array} [ref, inView]
 */
export const useInView = (options = {}) => {
  const { ref, isVisible } = useScrollAnimation(options);
  return [ref, isVisible];
};