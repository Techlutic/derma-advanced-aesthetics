/**
 * useMediaQuery Hook
 * ==================
 * Evaluates CSS media queries in JavaScript
 * Perfect for conditional rendering and responsive logic
 * 
 * @param {string} query - CSS media query string
 * @param {boolean} defaultValue - Default value for SSR
 * 
 * @returns {boolean} Whether the media query matches
 */

import { useState, useEffect, useCallback } from 'react';

const useMediaQuery = (query, defaultValue = false) => {
  // Handle SSR
  const getMatches = useCallback((query) => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }
    return window.matchMedia(query).matches;
  }, [defaultValue]);

  const [matches, setMatches] = useState(() => getMatches(query));

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia(query);
    
    // Set initial value
    setMatches(mediaQuery.matches);

    // Handler for changes
    const handler = (event) => {
      setMatches(event.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handler);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handler);
      } else {
        mediaQuery.removeListener(handler);
      }
    };
  }, [query]);

  return matches;
};

export default useMediaQuery;

/**
 * Predefined Media Query Hooks
 * ============================
 * Convenient hooks for common queries
 */

// Breakpoint queries
export const useIsMobileQuery = () => useMediaQuery('(max-width: 768px)');
export const useIsTabletQuery = () => useMediaQuery('(min-width: 769px) and (max-width: 1024px)');
export const useIsDesktopQuery = () => useMediaQuery('(min-width: 1025px)');
export const useIsLargeDesktopQuery = () => useMediaQuery('(min-width: 1201px)');

// Feature queries
export const usePrefersDarkMode = () => useMediaQuery('(prefers-color-scheme: dark)');
export const usePrefersLightMode = () => useMediaQuery('(prefers-color-scheme: light)');
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
export const usePrefersHighContrast = () => useMediaQuery('(prefers-contrast: high)');

// Device capability queries
export const useHasHover = () => useMediaQuery('(hover: hover)');
export const useHasTouch = () => useMediaQuery('(pointer: coarse)');
export const useHasFinePointer = () => useMediaQuery('(pointer: fine)');

// Orientation queries
export const useIsLandscape = () => useMediaQuery('(orientation: landscape)');
export const useIsPortrait = () => useMediaQuery('(orientation: portrait)');

// Print query
export const useIsPrint = () => useMediaQuery('print');

/**
 * useMediaQueries Hook
 * ====================
 * Evaluate multiple media queries at once
 * 
 * @param {Object} queries - Object of query names to query strings
 * @returns {Object} Object of query names to boolean results
 * 
 * @example
 * const { mobile, dark } = useMediaQueries({
 *   mobile: '(max-width: 768px)',
 *   dark: '(prefers-color-scheme: dark)',
 * });
 */
export const useMediaQueries = (queries) => {
  const results = {};
  
  Object.entries(queries).forEach(([key, query]) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    results[key] = useMediaQuery(query);
  });

  return results;
};

/**
 * useResponsiveValue Hook
 * =======================
 * Return different values based on breakpoints
 * 
 * @param {Object} values - Object with breakpoint keys and values
 * @param {*} defaultValue - Default value if no breakpoint matches
 * 
 * @returns {*} Value for current breakpoint
 * 
 * @example
 * const columns = useResponsiveValue({
 *   base: 1,
 *   sm: 2,
 *   md: 3,
 *   lg: 4,
 * });
 */
export const useResponsiveValue = (values, defaultValue = null) => {
  const isXs = useMediaQuery('(max-width: 480px)');
  const isSm = useMediaQuery('(min-width: 481px) and (max-width: 768px)');
  const isMd = useMediaQuery('(min-width: 769px) and (max-width: 1024px)');
  const isLg = useMediaQuery('(min-width: 1025px) and (max-width: 1200px)');
  const isXl = useMediaQuery('(min-width: 1201px) and (max-width: 1440px)');
  const is2Xl = useMediaQuery('(min-width: 1441px)');

  if (is2Xl && values['2xl'] !== undefined) return values['2xl'];
  if (isXl && values.xl !== undefined) return values.xl;
  if (isLg && values.lg !== undefined) return values.lg;
  if (isMd && values.md !== undefined) return values.md;
  if (isSm && values.sm !== undefined) return values.sm;
  if (isXs && values.xs !== undefined) return values.xs;
  if (values.base !== undefined) return values.base;
  
  return defaultValue;
};