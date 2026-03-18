/**
 * CookieConsent Component
 * =======================
 * GDPR-compliant cookie consent banner
 * 
 * Features:
 * - Elegant slide-up banner
 * - Accept all / Customize options
 * - Smooth animations
 * - Remembers preference in localStorage
 * - Accessible design
 * 
 * @component
 */

import React, { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './CookieConsent.css';

const STORAGE_KEY = 'derma_cookie_consent';

// Cookie categories
const cookieCategories = [
  {
    id: 'necessary',
    name: 'Necessary',
    description: 'Essential for the website to function properly. Cannot be disabled.',
    required: true,
    defaultEnabled: true,
  },
  {
    id: 'analytics',
    name: 'Analytics',
    description: 'Help us understand how visitors interact with our website.',
    required: false,
    defaultEnabled: false,
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description: 'Used to deliver personalized advertisements.',
    required: false,
    defaultEnabled: false,
  },
  {
    id: 'preferences',
    name: 'Preferences',
    description: 'Remember your settings and preferences for a better experience.',
    required: false,
    defaultEnabled: true,
  },
];

const CookieConsent = ({
  privacyPolicyUrl = '/privacy-policy',
  cookiePolicyUrl = '/cookie-policy',
  onAccept = null,
  onDecline = null,
  onCustomize = null,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState(
    cookieCategories.reduce((acc, cat) => ({
      ...acc,
      [cat.id]: cat.defaultEnabled,
    }), {})
  );

  const prefersReducedMotion = usePrefersReducedMotion();

  // Check for existing consent on mount
  useEffect(() => {
    const storedConsent = localStorage.getItem(STORAGE_KEY);
    
    if (!storedConsent) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, []);

  // Save consent to localStorage
  const saveConsent = (consent) => {
    const data = {
      timestamp: new Date().toISOString(),
      preferences: consent,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  // Handle accept all
  const handleAcceptAll = () => {
    const allAccepted = cookieCategories.reduce((acc, cat) => ({
      ...acc,
      [cat.id]: true,
    }), {});

    saveConsent(allAccepted);
    setIsVisible(false);

    if (onAccept) onAccept(allAccepted);
  };

  // Handle decline (necessary only)
  const handleDecline = () => {
    const necessaryOnly = cookieCategories.reduce((acc, cat) => ({
      ...acc,
      [cat.id]: cat.required,
    }), {});

    saveConsent(necessaryOnly);
    setIsVisible(false);

    if (onDecline) onDecline(necessaryOnly);
  };

  // Handle save preferences
  const handleSavePreferences = () => {
    saveConsent(preferences);
    setIsVisible(false);
    setShowCustomize(false);

    if (onCustomize) onCustomize(preferences);
  };

  // Toggle preference
  const togglePreference = (categoryId) => {
    const category = cookieCategories.find((c) => c.id === categoryId);
    if (category?.required) return;

    setPreferences((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-description">
      <div className={`cookie-consent__backdrop ${showCustomize ? 'cookie-consent__backdrop--visible' : ''}`} onClick={() => setShowCustomize(false)} />
      
      <div className={`cookie-consent__banner ${showCustomize ? 'cookie-consent__banner--expanded' : ''}`}>
        {/* Main Content */}
        {!showCustomize ? (
          <div className="cookie-consent__main">
            {/* Icon */}
            <div className="cookie-consent__icon" aria-hidden="true">
              🍪
            </div>

            {/* Text */}
            <div className="cookie-consent__content">
              <h3 id="cookie-title" className="cookie-consent__title">
                We value your privacy
              </h3>
              <p id="cookie-description" className="cookie-consent__text">
                We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies. 
                <a href={privacyPolicyUrl} className="cookie-consent__link">Privacy Policy</a>
              </p>
            </div>

            {/* Actions */}
            <div className="cookie-consent__actions">
              <button
                className="cookie-consent__btn cookie-consent__btn--customize"
                onClick={() => setShowCustomize(true)}
              >
                Customize
              </button>
              <button
                className="cookie-consent__btn cookie-consent__btn--decline"
                onClick={handleDecline}
              >
                Decline
              </button>
              <button
                className="cookie-consent__btn cookie-consent__btn--accept"
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          /* Customize Panel */
          <div className="cookie-consent__customize">
            <div className="cookie-consent__customize-header">
              <h3 className="cookie-consent__title">Cookie Preferences</h3>
              <p className="cookie-consent__text">
                Manage your cookie preferences. You can enable or disable different types of cookies below.
              </p>
            </div>

            {/* Categories */}
            <div className="cookie-consent__categories">
              {cookieCategories.map((category) => (
                <div key={category.id} className="cookie-consent__category">
                  <div className="cookie-consent__category-header">
                    <div className="cookie-consent__category-info">
                      <h4 className="cookie-consent__category-name">
                        {category.name}
                        {category.required && (
                          <span className="cookie-consent__required-badge">Required</span>
                        )}
                      </h4>
                      <p className="cookie-consent__category-desc">{category.description}</p>
                    </div>
                    <label className="cookie-consent__toggle">
                      <input
                        type="checkbox"
                        checked={preferences[category.id]}
                        onChange={() => togglePreference(category.id)}
                        disabled={category.required}
                        aria-label={`${category.name} cookies`}
                      />
                      <span className="cookie-consent__toggle-slider" />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            {/* Customize Actions */}
            <div className="cookie-consent__customize-actions">
              <button
                className="cookie-consent__btn cookie-consent__btn--back"
                onClick={() => setShowCustomize(false)}
              >
                ← Back
              </button>
              <button
                className="cookie-consent__btn cookie-consent__btn--save"
                onClick={handleSavePreferences}
              >
                Save Preferences
              </button>
            </div>

            {/* Links */}
            <div className="cookie-consent__links">
              <a href={cookiePolicyUrl} className="cookie-consent__link">Cookie Policy</a>
              <span>•</span>
              <a href={privacyPolicyUrl} className="cookie-consent__link">Privacy Policy</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;