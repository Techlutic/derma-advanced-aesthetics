/**
 * Layout Component
 * ================
 * Main layout wrapper for the entire application
 * 
 * Features:
 * - Navbar integration
 * - Footer integration
 * - Custom cursor support
 * - Smooth scroll setup
 * - Page transitions (optional)
 * 
 * @component
 */

import React, { useEffect } from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import CustomCursor from '../common/CustomCursor/CustomCursor';
import { usePrefersReducedMotion } from '../../hooks';

const Layout = ({
  children,
  showNavbar = true,
  showFooter = true,
  showCustomCursor = true,
  navbarTransparent = true,
  navbarFixed = true,
  className = '',
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Setup smooth scrolling behavior
  useEffect(() => {
    // Add smooth scroll class to html element
    if (!prefersReducedMotion) {
      document.documentElement.classList.add('smooth-scroll');
    }

    // Set scroll padding for fixed navbar
    document.documentElement.style.scrollPaddingTop = '90px';

    return () => {
      document.documentElement.classList.remove('smooth-scroll');
      document.documentElement.style.scrollPaddingTop = '';
    };
  }, [prefersReducedMotion]);

  // Handle scroll restoration
  useEffect(() => {
    // Scroll to top on page load
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Check for hash in URL and scroll to section
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          const navbarHeight = 90;
          const elementPosition = element.offsetTop - navbarHeight;
          window.scrollTo({
            top: elementPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
      }, 100);
    }
  }, [prefersReducedMotion]);

  return (
    <div className={`layout ${className}`}>
      {/* Custom Cursor - Desktop only */}
      {showCustomCursor && <CustomCursor />}

      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Navigation */}
      {showNavbar && (
        <Navbar 
          transparent={navbarTransparent}
          fixed={navbarFixed}
        />
      )}

      {/* Main Content */}
      <main id="main-content" className="main-content" role="main">
        {children}
      </main>

      {/* Footer */}
      {showFooter && <Footer />}
    </div>
  );
};

export default Layout;

/**
 * MinimalLayout - Layout without navbar/footer (for landing pages, etc.)
 */
export const MinimalLayout = ({ children, className = '' }) => (
  <Layout
    showNavbar={false}
    showFooter={false}
    showCustomCursor={true}
    className={`layout--minimal ${className}`}
  >
    {children}
  </Layout>
);

/**
 * FullLayout - Standard full layout
 */
export const FullLayout = ({ children, className = '' }) => (
  <Layout
    showNavbar={true}
    showFooter={true}
    showCustomCursor={true}
    navbarTransparent={true}
    className={`layout--full ${className}`}
  >
    {children}
  </Layout>
);