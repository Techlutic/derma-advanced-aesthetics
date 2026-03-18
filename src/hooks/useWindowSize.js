/**
 * useWindowSize Hook
 * ==================
 * Tracks window dimensions with debouncing
 * Useful for responsive logic and calculations
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.debounce - Debounce delay in ms
 * @param {boolean} options.initialValue - Use initial values on mount
 * 
 * @returns {Object} { width, height, isMobile, isTablet, isDesktop }
 */

import { useState, useEffect, useCallback, useRef } from 'react';

// Breakpoint constants (matching CSS)
const BREAKPOINTS = {
  xs: 0,
  sm: 481,
  md: 769,
  lg: 1025,
  xl: 1201,
  '2xl': 1441,
};

const useWindowSize = (options = {}) => {
  const {
    debounce: debounceDelay = 100,
    includeScrollbar = true,
  } = options;

  // Get initial dimensions (handle SSR)
  const getSize = useCallback(() => {
    if (typeof window === 'undefined') {
      return { width: 0, height: 0 };
    }

    return {
      width: includeScrollbar ? window.innerWidth : document.documentElement.clientWidth,
      height: includeScrollbar ? window.innerHeight : document.documentElement.clientHeight,
    };
  }, [includeScrollbar]);

  const [size, setSize] = useState(getSize);
  const timeoutRef = useRef(null);

  // Debounced resize handler
  const handleResize = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setSize(getSize());
    }, debounceDelay);
  }, [debounceDelay, getSize]);

  useEffect(() => {
    // Set initial size
    setSize(getSize());

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleResize, getSize]);

  // Device type helpers
  const isMobile = size.width < BREAKPOINTS.md;
  const isTablet = size.width >= BREAKPOINTS.md && size.width < BREAKPOINTS.lg;
  const isDesktop = size.width >= BREAKPOINTS.lg;
  const isLargeDesktop = size.width >= BREAKPOINTS.xl;
  const isUltraWide = size.width >= BREAKPOINTS['2xl'];

  // Orientation
  const isLandscape = size.width > size.height;
  const isPortrait = size.height > size.width;

  // Breakpoint checks
  const isAbove = useCallback(
    (breakpoint) => {
      const value = typeof breakpoint === 'string' ? BREAKPOINTS[breakpoint] : breakpoint;
      return size.width >= value;
    },
    [size.width]
  );

  const isBelow = useCallback(
    (breakpoint) => {
      const value = typeof breakpoint === 'string' ? BREAKPOINTS[breakpoint] : breakpoint;
      return size.width < value;
    },
    [size.width]
  );

  const isBetween = useCallback(
    (min, max) => {
      const minValue = typeof min === 'string' ? BREAKPOINTS[min] : min;
      const maxValue = typeof max === 'string' ? BREAKPOINTS[max] : max;
      return size.width >= minValue && size.width < maxValue;
    },
    [size.width]
  );

  // Current breakpoint
  const getCurrentBreakpoint = useCallback(() => {
    if (size.width >= BREAKPOINTS['2xl']) return '2xl';
    if (size.width >= BREAKPOINTS.xl) return 'xl';
    if (size.width >= BREAKPOINTS.lg) return 'lg';
    if (size.width >= BREAKPOINTS.md) return 'md';
    if (size.width >= BREAKPOINTS.sm) return 'sm';
    return 'xs';
  }, [size.width]);

  return {
    width: size.width,
    height: size.height,
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    isUltraWide,
    isLandscape,
    isPortrait,
    isAbove,
    isBelow,
    isBetween,
    breakpoint: getCurrentBreakpoint(),
    breakpoints: BREAKPOINTS,
  };
};

export default useWindowSize;

/**
 * useBreakpoint Hook
 * ==================
 * Simple hook to check current breakpoint
 * 
 * @returns {string} Current breakpoint name
 */
export const useBreakpoint = () => {
  const { breakpoint } = useWindowSize({ debounce: 150 });
  return breakpoint;
};

/**
 * useIsMobile Hook
 * ================
 * Simple hook to check if device is mobile
 * 
 * @returns {boolean} Is mobile device
 */
export const useIsMobile = () => {
  const { isMobile } = useWindowSize({ debounce: 150 });
  return isMobile;
};

/**
 * useIsDesktop Hook
 * =================
 * Simple hook to check if device is desktop
 * 
 * @returns {boolean} Is desktop device
 */
export const useIsDesktop = () => {
  const { isDesktop } = useWindowSize({ debounce: 150 });
  return isDesktop;
};