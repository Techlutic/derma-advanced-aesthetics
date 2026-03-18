/**
 * App Component - MINIMAL DEBUG VERSION
 */

import React, { useState, useEffect } from 'react';

// Layout
import Layout from './components/layout/Layout';

// Sections
import {
  Hero,
  AboutSection,
  ServicesSection,
  BeforeAfterShowcase,
  WhyChooseUs,
  TreatmentQuiz,
  GallerySection,
} from './components/sections';

// Widgets
import {
  StickyBookingBar,
  ChatWidget,
  WhatsAppButton,
  CookieConsent,
} from './components/widgets';

// Styles
import './App.css';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Simple loading - just wait 2 seconds then show content
  useEffect(() => {
    // Force scroll enabled
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Ensure scroll is enabled
      document.body.style.overflow = 'auto';
      document.body.style.position = 'static';
      document.documentElement.style.overflow = 'auto';
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="app">
      {/* Simple Loading Screen */}
      {isLoading && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: '#0A0A1A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          color: '#D4A574',
          fontSize: '24px',
          fontFamily: 'Georgia, serif'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>D</div>
            <div>Loading...</div>
          </div>
        </div>
      )}

      {/* Main Content - Always render, just hide during loading */}
      <div style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.5s' }}>
        <Layout
          showNavbar={true}
          showFooter={true}
          showCustomCursor={false}
          navbarTransparent={true}
          navbarFixed={true}
        >
          <Hero />
          <AboutSection id="about" />
          <ServicesSection id="treatments" />
          <WhyChooseUs id="why-us" />
          <BeforeAfterShowcase id="results" />
          <TreatmentQuiz id="quiz" />
          <GallerySection id="gallery" />
        </Layout>
      </div>

      {/* Widgets */}
      {!isLoading && (
        <>
          <StickyBookingBar showAfterScroll={600} />
          <WhatsAppButton position="bottom-left" />
          <ChatWidget position="bottom-right" />
          <CookieConsent />
        </>
      )}
    </div>
  );
};

export default App;