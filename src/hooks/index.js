/**
 * Custom Hooks Export Hub
 * =======================
 * Central export point for all custom hooks
 */

// Scroll & Animation
export { default as useScrollAnimation } from './useScrollAnimation';
export { useScrollAnimationGroup, useInView } from './useScrollAnimation';

// Mouse & Cursor
export { default as useMousePosition } from './useMousePosition';
export { useMouseParallax, useMouseRotate } from './useMousePosition';

// Interactive Effects
export { default as useMagneticEffect } from './useMagneticEffect';
export { useMagneticButton } from './useMagneticEffect';

export { default as useTiltEffect } from './useTiltEffect';
export { useTilt3DCard } from './useTiltEffect';

// Animation
export { default as useCountUp } from './useCountUp';
export { useCountUpGroup, counterPresets } from './useCountUp';

export { default as useParallax } from './useParallax';
export { useParallaxLayer, useParallaxImage, useScrollProgress } from './useParallax';

// Responsive
export { default as useWindowSize } from './useWindowSize';
export { useBreakpoint, useIsMobile, useIsDesktop } from './useWindowSize';

export { default as useMediaQuery } from './useMediaQuery';
export {
  useIsMobileQuery,
  useIsTabletQuery,
  useIsDesktopQuery,
  usePrefersDarkMode,
  usePrefersReducedMotion,
  useHasHover,
  useHasTouch,
  useIsLandscape,
  useIsPortrait,
  useMediaQueries,
  useResponsiveValue,
} from './useMediaQuery';

// Storage
export { default as useLocalStorage } from './useLocalStorage';
export {
  useSessionStorage,
  useCookieConsent,
  useThemePreference,
} from './useLocalStorage';