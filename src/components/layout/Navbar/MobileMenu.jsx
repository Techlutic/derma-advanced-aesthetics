/**
 * MobileMenu Component
 * ====================
 * Full-screen mobile navigation menu
 * 
 * Features:
 * - Full-screen overlay
 * - Staggered link animations
 * - Accordion for submenu items
 * - Contact information
 * - Social links
 * - Smooth open/close transitions
 * 
 * @component
 */

import React, { useState, useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import MagneticButton from '../../common/MagneticButton/MagneticButton';
import './MobileMenu.css';

// Social links data
const socialLinks = [
  { 
    name: 'Instagram', 
    href: 'https://instagram.com/derma_advanced_aesthetics',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2"/>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" strokeWidth="2"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2"/>
      </svg>
    )
  },
  { 
    name: 'Facebook', 
    href: 'https://facebook.com/dermaadvancedaesthetics',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  { 
    name: 'TikTok', 
    href: 'https://tiktok.com/@dermaadvanced',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
      </svg>
    )
  },
];

const MobileMenu = ({
  isOpen = false,
  onClose,
  navLinks = [],
  onNavClick,
  ctaText = 'Book Now',
  ctaHref = '#booking',
}) => {
  const [expandedItem, setExpandedItem] = useState(null);
  const menuRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  // Toggle submenu accordion
  const toggleSubmenu = (index) => {
    setExpandedItem(expandedItem === index ? null : index);
  };

  // Handle link click
  const handleLinkClick = (e, href) => {
    if (onNavClick) {
      onNavClick(e, href);
    }
    onClose();
  };

  // Build class names
  const menuClasses = [
    'mobile-menu',
    isOpen && 'mobile-menu--open',
    prefersReducedMotion && 'mobile-menu--reduced-motion',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div 
      className={menuClasses}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div 
        className="mobile-menu__backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Content */}
      <div className="mobile-menu__content" ref={menuRef}>
        {/* Navigation Links */}
        <nav className="mobile-menu__nav" role="navigation">
          <ul className="mobile-menu__list">
            {navLinks.map((link, index) => (
              <li 
                key={link.label}
                className="mobile-menu__item"
                style={{ '--item-index': index }}
              >
                {link.submenu ? (
                  // Item with submenu
                  <div className="mobile-menu__accordion">
                    <button
                      className={`mobile-menu__link mobile-menu__link--has-submenu ${expandedItem === index ? 'mobile-menu__link--expanded' : ''}`}
                      onClick={() => toggleSubmenu(index)}
                      aria-expanded={expandedItem === index}
                      aria-controls={`submenu-${index}`}
                    >
                      <span>{link.label}</span>
                      <svg 
                        className="mobile-menu__arrow"
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor"
                      >
                        <polyline points="6 9 12 15 18 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>

                    <div 
                      id={`submenu-${index}`}
                      className={`mobile-menu__submenu ${expandedItem === index ? 'mobile-menu__submenu--expanded' : ''}`}
                    >
                      {link.submenu.map((subLink, subIndex) => (
                        <a
                          key={subLink.label}
                          href={subLink.href}
                          className={`mobile-menu__submenu-link ${subLink.featured ? 'mobile-menu__submenu-link--featured' : ''}`}
                          onClick={(e) => handleLinkClick(e, subLink.href)}
                          style={{ '--sub-index': subIndex }}
                        >
                          {subLink.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Regular link
                  <a
                    href={link.href}
                    className="mobile-menu__link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    <span>{link.label}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="mobile-menu__cta">
          <MagneticButton
            href={ctaHref}
            variant="primary"
            size="lg"
            fullWidth
            onClick={(e) => handleLinkClick(e, ctaHref)}
          >
            {ctaText}
          </MagneticButton>
        </div>

        {/* Contact Info */}
        <div className="mobile-menu__contact">
          <a href="tel:+441onal234567" className="mobile-menu__contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>+44 (0) 123 456 7890</span>
          </a>
          <a href="mailto:hello@dermaadvanced.co.uk" className="mobile-menu__contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="22,6 12,13 2,6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>hello@dermaadvanced.co.uk</span>
          </a>
        </div>

        {/* Social Links */}
        <div className="mobile-menu__social">
          {socialLinks.map((social, index) => (
            <a
              key={social.name}
              href={social.href}
              className="mobile-menu__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              style={{ '--social-index': index }}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Footer Text */}
        <div className="mobile-menu__footer">
          <p>Where Science Meets Beauty</p>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;