/**
 * useLocalStorage Hook
 * ====================
 * Syncs state with localStorage for persistence
 * Handles SSR and JSON serialization
 * 
 * @param {string} key - Storage key
 * @param {*} initialValue - Initial value if key doesn't exist
 * @param {Object} options - Configuration options
 * 
 * @returns {Array} [value, setValue, removeValue]
 */

import { useState, useEffect, useCallback, useRef } from 'react';

const useLocalStorage = (key, initialValue, options = {}) => {
  const {
    serialize = JSON.stringify,
    deserialize = JSON.parse,
    syncTabs = true,
  } = options;

  // Track if this is the initial mount
  const isInitialMount = useRef(true);

  // Get initial value from storage or use provided initial value
  const getStoredValue = useCallback(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      
      if (item === null) {
        return initialValue;
      }

      return deserialize(item);
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  }, [key, initialValue, deserialize]);

  const [storedValue, setStoredValue] = useState(getStoredValue);

  // Set value to localStorage
  const setValue = useCallback(
    (value) => {
      if (typeof window === 'undefined') {
        console.warn('localStorage is not available');
        return;
      }

      try {
        // Allow value to be a function (like useState)
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, serialize(valueToStore));

        // Dispatch custom event for sync across components
        window.dispatchEvent(
          new CustomEvent('local-storage-change', {
            detail: { key, value: valueToStore },
          })
        );
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, serialize, storedValue]
  );

  // Remove value from localStorage
  const removeValue = useCallback(() => {
    if (typeof window === 'undefined') return;

    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);

      window.dispatchEvent(
        new CustomEvent('local-storage-change', {
          detail: { key, value: null },
        })
      );
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  // Sync with other tabs/windows
  useEffect(() => {
    if (!syncTabs || typeof window === 'undefined') return;

    const handleStorageChange = (event) => {
      if (event.key === key && event.newValue !== null) {
        try {
          setStoredValue(deserialize(event.newValue));
        } catch (error) {
          console.warn(`Error parsing localStorage change for key "${key}":`, error);
        }
      } else if (event.key === key && event.newValue === null) {
        setStoredValue(initialValue);
      }
    };

    // Listen for changes from other tabs
    window.addEventListener('storage', handleStorageChange);

    // Listen for changes from same tab (custom event)
    const handleLocalChange = (event) => {
      if (event.detail.key === key) {
        setStoredValue(event.detail.value ?? initialValue);
      }
    };
    window.addEventListener('local-storage-change', handleLocalChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-change', handleLocalChange);
    };
  }, [key, initialValue, deserialize, syncTabs]);

  // Update localStorage if key changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Re-read value when key changes
    setStoredValue(getStoredValue());
  }, [key, getStoredValue]);

  return [storedValue, setValue, removeValue];
};

export default useLocalStorage;

/**
 * useSessionStorage Hook
 * ======================
 * Same as useLocalStorage but uses sessionStorage
 * 
 * @param {string} key - Storage key
 * @param {*} initialValue - Initial value
 * 
 * @returns {Array} [value, setValue, removeValue]
 */
export const useSessionStorage = (key, initialValue, options = {}) => {
  const {
    serialize = JSON.stringify,
    deserialize = JSON.parse,
  } = options;

  const getStoredValue = useCallback(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.sessionStorage.getItem(key);
      return item ? deserialize(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading sessionStorage key "${key}":`, error);
      return initialValue;
    }
  }, [key, initialValue, deserialize]);

  const [storedValue, setStoredValue] = useState(getStoredValue);

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        
        if (typeof window !== 'undefined') {
          window.sessionStorage.setItem(key, serialize(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting sessionStorage key "${key}":`, error);
      }
    },
    [key, serialize, storedValue]
  );

  const removeValue = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(key);
      }
      setStoredValue(initialValue);
    } catch (error) {
      console.warn(`Error removing sessionStorage key "${key}":`, error);
    }
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
};

/**
 * useCookieConsent Hook
 * =====================
 * Specific hook for managing cookie consent state
 * 
 * @returns {Object} { hasConsent, acceptAll, rejectAll, updatePreferences, preferences }
 */
export const useCookieConsent = () => {
  const [preferences, setPreferences, removePreferences] = useLocalStorage(
    'cookie-consent',
    {
      necessary: true, // Always true
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: null,
    }
  );

  const hasConsent = preferences.timestamp !== null;

  const acceptAll = useCallback(() => {
    setPreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
      timestamp: Date.now(),
    });
  }, [setPreferences]);

  const rejectAll = useCallback(() => {
    setPreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
      timestamp: Date.now(),
    });
  }, [setPreferences]);

  const updatePreferences = useCallback(
    (newPreferences) => {
      setPreferences((prev) => ({
        ...prev,
        ...newPreferences,
        necessary: true, // Always required
        timestamp: Date.now(),
      }));
    },
    [setPreferences]
  );

  return {
    hasConsent,
    acceptAll,
    rejectAll,
    updatePreferences,
    preferences,
    resetConsent: removePreferences,
  };
};

/**
 * useThemePreference Hook
 * =======================
 * Manages theme preference with system detection
 * 
 * @returns {Object} { theme, setTheme, systemTheme, isSystemTheme }
 */
export const useThemePreference = () => {
  const [theme, setTheme] = useLocalStorage('theme-preference', 'system');
  
  // Detect system preference
  const prefersDark = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-color-scheme: dark)').matches 
    : false;
  
  const systemTheme = prefersDark ? 'dark' : 'light';
  const resolvedTheme = theme === 'system' ? systemTheme : theme;
  const isSystemTheme = theme === 'system';

  // Apply theme to document
  useEffect(() => {
    if (typeof document === 'undefined') return;
    
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(resolvedTheme);
  }, [resolvedTheme]);

  return {
    theme,
    setTheme,
    systemTheme,
    resolvedTheme,
    isSystemTheme,
  };
};