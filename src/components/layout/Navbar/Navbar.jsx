/**
 * Navbar Component
 * ================
 * Premium navigation bar with advanced features
 * 
 * Features:
 * - Transparent to glass morphism on scroll
 * - Hide on scroll down, show on scroll up
 * - Animated logo
 * - Magnetic hover effects on links
 * - Animated underline on nav items
 * - Scroll progress indicator
 * - Mobile responsive with hamburger menu
 * - CTA button with gradient animation
 * 
 * @component
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useScrollProgress, useWindowSize, usePrefersReducedMotion } from '../../../hooks';
import MagneticButton from '../../common/MagneticButton/MagneticButton';
import MobileMenu from './MobileMenu';
import './Navbar.css';

// Navigation links data
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { 
    label: 'Treatments', 
    href: '#treatments',
    submenu: [
      { label: 'Anti-Wrinkle Injections', href: '#anti-wrinkle' },
      { label: 'Dermal Fillers', href: '#dermal-fillers' },
      { label: 'Lip Enhancement', href: '#lip-enhancement' },
      { label: 'Skin Rejuvenation', href: '#skin-rejuvenation' },
      { label: 'Body Contouring', href: '#body-contouring' },
      { label: 'View All Treatments', href: '#treatments', featured: true },
    ]
  },
  { label: 'Results', href: '#results' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = ({
  logo = 'Derma',
  logoAccent = 'Advanced',
  ctaText = 'Book Now',
  ctaHref = '#booking',
  transparent = true,
  fixed = true,
}) => {
  // State
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  
  // Refs
  const lastScrollY = useRef(0);
  const navbarRef = useRef(null);
  
  // Hooks
  const { progress: scrollProgress } = useScrollProgress();
  const { isMobile, isTablet } = useWindowSize();
  const prefersReducedMotion = usePrefersReducedMotion();
  
  const showMobileMenu = isMobile || isTablet;

  // Handle scroll behavior
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const scrollThreshold = 100;
    const hideThreshold = 300;

    // Check if scrolled past threshold
    setIsScrolled(currentScrollY > scrollThreshold);

    // Hide/show navbar based on scroll direction
    if (currentScrollY > hideThreshold) {
      if (currentScrollY > lastScrollY.current && !isMobileMenuOpen) {
        // Scrolling down - hide navbar
        setIsHidden(true);
      } else {
        // Scrolling up - show navbar
        setIsHidden(false);
      }
    } else {
      setIsHidden(false);
    }

    lastScrollY.current = currentScrollY;
  }, [isMobileMenuOpen]);

  // Setup scroll listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('menu-open');
    } else {
      document.body.style.overflow = '';
      document.body.classList.remove('menu-open');
    }

    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('menu-open');
    };
  }, [isMobileMenuOpen]);

  // Handle submenu
  const handleSubmenuEnter = (index) => {
    if (!showMobileMenu) {
      setActiveSubmenu(index);
    }
  };

  const handleSubmenuLeave = () => {
    setActiveSubmenu(null);
  };

  // Handle smooth scroll to section
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveSubmenu(null);

    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navbarHeight = navbarRef.current?.offsetHeight || 80;
      const targetPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  // Build class names
  const navbarClasses = [
    'navbar',
    fixed && 'navbar--fixed',
    transparent && !isScrolled && 'navbar--transparent',
    isScrolled && 'navbar--scrolled',
    isHidden && 'navbar--hidden',
    isMobileMenuOpen && 'navbar--menu-open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header ref={navbarRef} className={navbarClasses}>
        <nav className="navbar__container container" role="navigation" aria-label="Main navigation">
          {/* Logo */}
          <a 
            href="#home" 
            className="navbar__logo"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label="Derma Advanced Aesthetics - Home"
          >
            <span className="navbar__logo-text">
              <span className="navbar__logo-main">{logo}</span>
              <span className="navbar__logo-accent">{logoAccent}</span>
            </span>
            <span className="navbar__logo-tagline">Aesthetics</span>
          </a>

          {/* Desktop Navigation */}
          {!showMobileMenu && (
            <ul className="navbar__nav" role="menubar">
              {navLinks.map((link, index) => (
                <li 
                  key={link.label}
                  className={`navbar__item ${link.submenu ? 'navbar__item--has-submenu' : ''}`}
                  onMouseEnter={() => handleSubmenuEnter(index)}
                  onMouseLeave={handleSubmenuLeave}
                  role="none"
                >
                  <a
                    href={link.href}
                    className="navbar__link"
                    onClick={(e) => handleNavClick(e, link.href)}
                    role="menuitem"
                    aria-haspopup={link.submenu ? 'true' : undefined}
                    aria-expanded={activeSubmenu === index ? 'true' : undefined}
                  >
                    <span className="navbar__link-text">{link.label}</span>
                    <span className="navbar__link-underline" aria-hidden="true" />
                    {link.submenu && (
                      <svg 
                        className="navbar__link-arrow" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </a>

                  {/* Submenu */}
                  {link.submenu && (
                    <div 
                      className={`navbar__submenu ${activeSubmenu === index ? 'navbar__submenu--active' : ''}`}
                      role="menu"
                      aria-label={`${link.label} submenu`}
                    >
                      <div className="navbar__submenu-inner">
                        {link.submenu.map((subLink) => (
                          <a
                            key={subLink.label}
                            href={subLink.href}
                            className={`navbar__submenu-link ${subLink.featured ? 'navbar__submenu-link--featured' : ''}`}
                            onClick={(e) => handleNavClick(e, subLink.href)}
                            role="menuitem"
                          >
                            {subLink.featured && (
                              <span className="navbar__submenu-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                  <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </span>
                            )}
                            <span>{subLink.label}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* Right Side Actions */}
          <div className="navbar__actions">
            {/* Phone Number - Desktop Only */}
            {!showMobileMenu && (
              <a href="tel:+441onal234567" className="navbar__phone">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Call Us</span>
              </a>
            )}

            {/* CTA Button */}
            {!showMobileMenu && (
              <MagneticButton
                href={ctaHref}
                variant="primary"
                size="sm"
                className="navbar__cta"
                onClick={(e) => handleNavClick(e, ctaHref)}
              >
                {ctaText}
              </MagneticButton>
            )}

            {/* Mobile Menu Toggle */}
            {showMobileMenu && (
              <button
                className={`navbar__toggle ${isMobileMenuOpen ? 'navbar__toggle--active' : ''}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <span className="navbar__toggle-line" />
                <span className="navbar__toggle-line" />
                <span className="navbar__toggle-line" />
              </button>
            )}
          </div>
        </nav>

        {/* Scroll Progress Bar */}
        <div 
          className="navbar__progress"
          style={{ '--scroll-progress': scrollProgress }}
          aria-hidden="true"
        >
          <div className="navbar__progress-bar" />
        </div>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          navLinks={navLinks}
          onNavClick={handleNavClick}
          ctaText={ctaText}
          ctaHref={ctaHref}
        />
      )}
    </>
  );
};

export default Navbar;