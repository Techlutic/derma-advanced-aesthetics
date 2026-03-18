/**
 * Debounce Utility
 * ================
 * Delay function execution until after a specified time
 */

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @param {Object} options - Options
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300, options = {}) => {
  const { leading = false, trailing = true, maxWait = null } = options;
  
  let timeoutId = null;
  let lastCallTime = null;
  let lastInvokeTime = 0;
  let lastArgs = null;
  let lastThis = null;
  let result = null;

  // Check if we should invoke
  const shouldInvoke = (time) => {
    const timeSinceLastCall = lastCallTime === null ? 0 : time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;

    return (
      lastCallTime === null ||
      timeSinceLastCall >= wait ||
      timeSinceLastCall < 0 ||
      (maxWait !== null && timeSinceLastInvoke >= maxWait)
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

  // Start timer
  const startTimer = (pendingFunc, waitTime) => {
    return setTimeout(pendingFunc, waitTime);
  };

  // Cancel timer
  const cancelTimer = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  // Leading edge
  const leadingEdge = (time) => {
    lastInvokeTime = time;
    timeoutId = startTimer(timerExpired, wait);
    return leading ? invokeFunc(time) : result;
  };

  // Remaining wait
  const remainingWait = (time) => {
    const timeSinceLastCall = time - lastCallTime;
    const timeSinceLastInvoke = time - lastInvokeTime;
    const timeWaiting = wait - timeSinceLastCall;

    return maxWait !== null
      ? Math.min(timeWaiting, maxWait - timeSinceLastInvoke)
      : timeWaiting;
  };

  // Timer expired
  const timerExpired = () => {
    const time = Date.now();
    
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    
    timeoutId = startTimer(timerExpired, remainingWait(time));
  };

  // Trailing edge
  const trailingEdge = (time) => {
    timeoutId = null;

    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    
    lastArgs = null;
    lastThis = null;
    
    return result;
  };

  // Cancel
  const cancel = () => {
    cancelTimer();
    lastInvokeTime = 0;
    lastArgs = null;
    lastCallTime = null;
    lastThis = null;
  };

  // Flush
  const flush = () => {
    if (timeoutId === null) {
      return result;
    }
    return trailingEdge(Date.now());
  };

  // Pending
  const pending = () => {
    return timeoutId !== null;
  };

  // The debounced function
  const debounced = function (...args) {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);

    lastArgs = args;
    lastThis = this;
    lastCallTime = time;

    if (isInvoking) {
      if (timeoutId === null) {
        return leadingEdge(time);
      }
      if (maxWait !== null) {
        timeoutId = startTimer(timerExpired, wait);
        return invokeFunc(time);
      }
    }

    if (timeoutId === null) {
      timeoutId = startTimer(timerExpired, wait);
    }

    return result;
  };

  debounced.cancel = cancel;
  debounced.flush = flush;
  debounced.pending = pending;

  return debounced;
};

/**
 * Simple debounce (no options)
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export const simpleDebounce = (func, wait = 300) => {
  let timeoutId = null;

  const debounced = (...args) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func.apply(this, args);
      timeoutId = null;
    }, wait);
  };

  debounced.cancel = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
};

/**
 * Debounce with immediate execution option
 * @param {Function} func - Function to debounce  
 * @param {number} wait - Wait time in ms
 * @param {boolean} immediate - Execute immediately
 * @returns {Function} Debounced function
 */
export const debounceImmediate = (func, wait = 300, immediate = false) => {
  let timeoutId = null;

  return function (...args) {
    const callNow = immediate && !timeoutId;

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) {
        func.apply(this, args);
      }
    }, wait);

    if (callNow) {
      func.apply(this, args);
    }
  };
};

export default debounce;