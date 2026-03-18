/**
 * Smooth Scroll Utilities
 * =======================
 * Custom smooth scrolling functionality
 */

/**
 * Smooth scroll to element
 * @param {string|HTMLElement} target - Element selector or element
 * @param {Object} options - Scroll options
 */
export const scrollToElement = (target, options = {}) => {
  const {
    offset = 0,
    duration = 800,
    easing = 'easeInOutCubic',
    callback = null,
  } = options;

  // Get element
  const element = typeof target === 'string' 
    ? document.querySelector(target) 
    : target;

  if (!element) {
    console.warn(`Element not found: ${target}`);
    return;
  }

  // Calculate positions
  const startPosition = window.pageYOffset;
  const elementPosition = element.getBoundingClientRect().top;
  const targetPosition = startPosition + elementPosition - offset;
  const distance = targetPosition - startPosition;
  
  let startTime = null;

  // Easing functions
  const easingFunctions = {
    linear: (t) => t,
    easeInQuad: (t) => t * t,
    easeOutQuad: (t) => t * (2 - t),
    easeInOutQuad: (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
    easeInCubic: (t) => t * t * t,
    easeOutCubic: (t) => (--t) * t * t + 1,
    easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1),
    easeInQuart: (t) => t * t * t * t,
    easeOutQuart: (t) => 1 - (--t) * t * t * t,
    easeInOutQuart: (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t),
  };

  const easingFunction = easingFunctions[easing] || easingFunctions.easeInOutCubic;

  // Animation function
  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const easedProgress = easingFunction(progress);
    
    window.scrollTo(0, startPosition + distance * easedProgress);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    } else {
      // Ensure we're at exact position
      window.scrollTo(0, targetPosition);
      
      if (callback) callback();
    }
  };

  requestAnimationFrame(animation);
};

/**
 * Smooth scroll to top
 * @param {Object} options - Scroll options
 */
export const scrollToTop = (options = {}) => {
  const { duration = 600, easing = 'easeOutCubic', callback = null } = options;
  
  const startPosition = window.pageYOffset;
  let startTime = null;

  const easingFunctions = {
    easeOutCubic: (t) => (--t) * t * t + 1,
    easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1),
  };

  const easingFunction = easingFunctions[easing] || easingFunctions.easeOutCubic;

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const easedProgress = easingFunction(progress);
    
    window.scrollTo(0, startPosition * (1 - easedProgress));

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    } else {
      window.scrollTo(0, 0);
      if (callback) callback();
    }
  };

  requestAnimationFrame(animation);
};

/**
 * Initialize smooth scroll for anchor links
 * @param {Object} options - Options
 */
export const initSmoothScroll = (options = {}) => {
  const {
    selector = 'a[href^="#"]',
    offset = 80, // Account for fixed header
    exclude = ['.no-smooth-scroll', '[data-no-smooth]'],
  } = options;

  const handleClick = (e) => {
    const link = e.target.closest(selector);
    
    if (!link) return;
    
    // Check exclusions
    for (const excludeSelector of exclude) {
      if (link.matches(excludeSelector)) return;
    }

    const href = link.getAttribute('href');
    
    // Only handle same-page anchors
    if (!href || href === '#' || !href.startsWith('#')) return;

    const target = document.querySelector(href);
    
    if (!target) return;

    e.preventDefault();
    
    // Update URL without scrolling
    history.pushState(null, '', href);
    
    scrollToElement(target, { offset });
  };

  document.addEventListener('click', handleClick);

  // Return cleanup function
  return () => {
    document.removeEventListener('click', handleClick);
  };
};

/**
 * Scroll to hash on page load
 */
export const scrollToHashOnLoad = (options = {}) => {
  const { offset = 80, delay = 100 } = options;

  if (window.location.hash) {
    // Wait for page to render
    setTimeout(() => {
      const target = document.querySelector(window.location.hash);
      if (target) {
        scrollToElement(target, { offset });
      }
    }, delay);
  }
};

/**
 * Lock scroll (for modals)
 */
export const lockScroll = () => {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  
  document.body.style.overflow = 'hidden';
  document.body.style.paddingRight = `${scrollbarWidth}px`;
  
  return () => {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  };
};

/**
 * Get scroll direction
 */
export const getScrollDirection = (() => {
  let lastScrollY = window.pageYOffset;

  return () => {
    const scrollY = window.pageYOffset;
    const direction = scrollY > lastScrollY ? 'down' : 'up';
    lastScrollY = scrollY;
    return direction;
  };
})();

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @param {number} threshold - Visibility threshold (0-1)
 */
export const isInViewport = (element, threshold = 0) => {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  
  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
  const elementHeight = rect.bottom - rect.top;
  
  return visibleHeight / elementHeight >= threshold;
};

export default {
  scrollToElement,
  scrollToTop,
  initSmoothScroll,
  scrollToHashOnLoad,
  lockScroll,
  getScrollDirection,
  isInViewport,
};