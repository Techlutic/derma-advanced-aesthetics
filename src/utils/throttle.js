/**
 * Throttle Utility
 * ================
 * Limit function execution rate
 */

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} wait - Minimum time between executions (ms)
 * @param {Object} options - Options
 * @returns {Function} Throttled function
 */
export const throttle = (func, wait = 300, options = {}) => {
  const { leading = true, trailing = true } = options;
  
  let timeoutId = null;
  let lastArgs = null;
  let lastThis = null;
  let lastCallTime = null;
  let lastInvokeTime = 0;
  let result = null;

  // Check if we should invoke
  const shouldInvoke = (time) => {
    const timeSinceLastCall = lastCallTime === null ? wait : time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;

    return (
      lastCallTime === null ||
      timeSinceLastCall >= wait ||
      timeSinceLastInvoke >= wait
    );
  };

  // Invoke the function
  const invokeFunc = (time) => {
    const args = lastArgs;
    const thisArg = lastThis;

    lastArgs = null;
    lastThis = null;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);

    return result;
  };

  // Timer callback
  const timerCallback = () => {
    const time = Date.now();
    timeoutId = null;

    if (trailing && lastArgs) {
      invokeFunc(time);
      lastArgs = null;
      lastThis = null;
    }
  };

  // The throttled function
  const throttled = function (...args) {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);

    lastArgs = args;
    lastThis = this;
    lastCallTime = time;

    if (isInvoking) {
      if (timeoutId === null) {
        lastInvokeTime = time;
        
        if (leading) {
          result = invokeFunc(time);
        }
        
        timeoutId = setTimeout(timerCallback, wait);
      }
    }

    return result;
  };

  // Cancel
  throttled.cancel = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    lastInvokeTime = 0;
    lastArgs = null;
    lastCallTime = null;
    lastThis = null;
  };

  // Flush
  throttled.flush = () => {
    if (timeoutId !== null && lastArgs) {
      invokeFunc(Date.now());
      throttled.cancel();
    }
    return result;
  };

  return throttled;
};

/**
 * Simple throttle (no options)
 * @param {Function} func - Function to throttle
 * @param {number} wait - Minimum time between executions (ms)
 * @returns {Function} Throttled function
 */
export const simpleThrottle = (func, wait = 300) => {
  let lastTime = 0;
  let timeoutId = null;

  return function (...args) {
    const now = Date.now();

    if (now - lastTime >= wait) {
      lastTime = now;
      func.apply(this, args);
    } else {
      // Schedule trailing call
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      timeoutId = setTimeout(() => {
        lastTime = Date.now();
        timeoutId = null;
        func.apply(this, args);
      }, wait - (now - lastTime));
    }
  };
};

/**
 * Request Animation Frame throttle
 * Perfect for scroll/resize handlers
 * @param {Function} func - Function to throttle
 * @returns {Function} Throttled function
 */
export const rafThrottle = (func) => {
  let rafId = null;
  let lastArgs = null;

  const throttled = function (...args) {
    lastArgs = args;

    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        func.apply(this, lastArgs);
        rafId = null;
      });
    }
  };

  throttled.cancel = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  return throttled;
};

/**
 * Throttle for scroll events
 * @param {Function} func - Scroll handler
 * @param {number} wait - Throttle time
 * @returns {Function} Throttled function
 */
export const scrollThrottle = (func, wait = 16) => {
  let ticking = false;
  let lastScrollY = 0;

  return function () {
    lastScrollY = window.scrollY;

    if (!ticking) {
      requestAnimationFrame(() => {
        func(lastScrollY);
        ticking = false;
      });
      ticking = true;
    }
  };
};

export default throttle;