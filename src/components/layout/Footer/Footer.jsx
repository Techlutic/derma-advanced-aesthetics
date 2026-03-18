/**
 * Footer Component
 * ================
 * Premium site footer with all essential information
 * 
 * Features:
 * - Multi-column layout
 * - Newsletter subscription
 * - Social links with hover animations
 * - Quick links with arrow animations
 * - Contact information
 * - Back to top button
 * - Awards/certifications
 * - Copyright with auto year
 * 
 * @component
 */

import React, { useState, useCallback } from 'react';
import { useScrollAnimation, usePrefersReducedMotion } from '../../../hooks';
import MagneticButton from '../../common/MagneticButton/MagneticButton';
import AnimatedText from '../../common/AnimatedText/AnimatedText';
import './Footer.css';

// Footer data
const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Team', href: '#team' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const treatmentLinks = [
  { label: 'Anti-Wrinkle Injections', href: '#anti-wrinkle' },
  { label: 'Dermal Fillers', href: '#fillers' },
  { label: 'Lip Enhancement', href: '#lip-enhancement' },
  { label: 'Skin Rejuvenation', href: '#skin-rejuvenation' },
  { label: 'Thread Lifts', href: '#thread-lifts' },
  { label: 'Skin Boosters', href: '#skin-boosters' },
];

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
  { 
    name: 'LinkedIn', 
    href: 'https://linkedin.com/company/derma-advanced-aesthetics',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="9" width="4" height="12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="4" cy="4" r="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
];

const contactInfo = {
  address: '123 Harley Street, London, W1G 7JU',
  phone: '+44 (0) 123 456 7890',
  email: 'hello@dermaadvanced.co.uk',
  hours: [
    { days: 'Mon - Fri', time: '9:00 AM - 7:00 PM' },
    { days: 'Saturday', time: '10:00 AM - 5:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { ref: footerRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const prefersReducedMotion = usePrefersReducedMotion();

  // Handle newsletter submission
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email || isLoading) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubscribed(true);
    setEmail('');

    // Reset after 5 seconds
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  // Handle smooth scroll
  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navbarHeight = 80;
      const targetPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [prefersReducedMotion]);

  // Scroll to top
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [prefersReducedMotion]);

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      ref={footerRef}
      className={`footer ${isVisible ? 'footer--visible' : ''}`}
    >
      {/* Main Footer Content */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand Column */}
            <div className="footer__brand">
              <a href="#home" className="footer__logo" onClick={(e) => handleNavClick(e, '#home')}>
                <span className="footer__logo-text">
                  <span className="footer__logo-main">Derma</span>
                  <span className="footer__logo-accent">Advanced</span>
                </span>
                <span className="footer__logo-tagline">Aesthetics</span>
              </a>
              
              <p className="footer__description">
                Where science meets beauty. Premium aesthetic treatments delivered by 
                expert practitioners in a luxurious, welcoming environment.
              </p>

              {/* Social Links */}
              <div className="footer__social">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="footer__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    style={{ '--social-index': index }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              {/* Awards/Certifications */}
              <div className="footer__certifications">
                <div className="footer__cert">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>CQC Registered</span>
                </div>
                <div className="footer__cert">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="22 4 12 14.01 9 11.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Award Winning</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer__column">
              <h4 className="footer__heading">Quick Links</h4>
              <ul className="footer__links">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="footer__link"
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      <span className="footer__link-arrow">→</span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Treatments */}
            <div className="footer__column">
              <h4 className="footer__heading">Treatments</h4>
              <ul className="footer__links">
                {treatmentLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="footer__link"
                      onClick={(e) => handleNavClick(e, link.href)}
                    >
                      <span className="footer__link-arrow">→</span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="footer__column footer__column--contact">
              <h4 className="footer__heading">Contact Us</h4>
              
              {/* Contact Info */}
              <div className="footer__contact">
                <a href={`https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`} 
                   className="footer__contact-item"
                   target="_blank"
                   rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="10" r="3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>{contactInfo.address}</span>
                </a>
                
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>{contactInfo.phone}</span>
                </a>
                
                <a href={`mailto:${contactInfo.email}`} className="footer__contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="22,6 12,13 2,6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>{contactInfo.email}</span>
                </a>
              </div>

              {/* Opening Hours */}
              <div className="footer__hours">
                <h5 className="footer__hours-title">Opening Hours</h5>
                {contactInfo.hours.map((item) => (
                  <div key={item.days} className="footer__hours-row">
                    <span>{item.days}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>

              {/* Newsletter */}
              <div className="footer__newsletter">
                <h5 className="footer__newsletter-title">Stay Updated</h5>
                <p className="footer__newsletter-text">
                  Subscribe for exclusive offers and beauty tips.
                </p>
                
                <form onSubmit={handleNewsletterSubmit} className="footer__newsletter-form">
                  {isSubscribed ? (
                    <div className="footer__newsletter-success">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2"/>
                        <polyline points="22 4 12 14.01 9 11.01" strokeWidth="2"/>
                      </svg>
                      <span>Thank you for subscribing!</span>
                    </div>
                  ) : (
                    <>
                      <div className="footer__newsletter-input-wrapper">
                        <input
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="footer__newsletter-input"
                          required
                          aria-label="Email address"
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="footer__newsletter-btn"
                        disabled={isLoading}
                        aria-label="Subscribe"
                      >
                        {isLoading ? (
                          <span className="footer__newsletter-spinner" />
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <line x1="22" y1="2" x2="11" y2="13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <polygon points="22 2 15 22 11 13 2 9 22 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-content">
            <p className="footer__copyright">
              © {currentYear} Derma Advanced Aesthetics. All rights reserved.
            </p>
            
            <div className="footer__legal">
              <a href="/privacy-policy" className="footer__legal-link">Privacy Policy</a>
              <span className="footer__legal-divider">|</span>
              <a href="/terms" className="footer__legal-link">Terms & Conditions</a>
              <span className="footer__legal-divider">|</span>
              <a href="/cookies" className="footer__legal-link">Cookie Policy</a>
            </div>

            <button 
              className="footer__back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="19" x2="12" y2="5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="5 12 12 5 19 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;