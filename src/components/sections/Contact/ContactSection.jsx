/**
 * ContactSection Component
 * ========================
 * Premium contact section with form and information
 * 
 * Features:
 * - Split layout (Form | Info)
 * - Contact cards with hover effects
 * - Opening hours with current status
 * - Map integration
 * - WhatsApp quick contact
 * - Social links
 * 
 * @component
 */

import React, { useState, useMemo } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import { SectionTitle, ScrollReveal, MagneticButton } from '../../common';
import ContactForm from './ContactForm';
import './ContactSection.css';

// Contact information
const contactInfo = {
  phone: '+44 123 456 7890',
  email: 'hello@dermaadvancedaesthetics.co.uk',
  whatsapp: '+44 7123 456789',
  address: {
    line1: 'Derma Advanced Aesthetics',
    line2: '123 Harley Street',
    city: 'London',
    postcode: 'W1G 6AZ',
    country: 'United Kingdom',
  },
  social: {
    instagram: 'derma_advanced_aesthetics',
    facebook: 'dermaadvancedaesthetics',
    tiktok: 'dermaadvanced',
  },
};

// Opening hours
const openingHours = [
  { day: 'Monday', hours: '9:00 AM - 7:00 PM', isOpen: true },
  { day: 'Tuesday', hours: '9:00 AM - 7:00 PM', isOpen: true },
  { day: 'Wednesday', hours: '9:00 AM - 7:00 PM', isOpen: true },
  { day: 'Thursday', hours: '9:00 AM - 8:00 PM', isOpen: true },
  { day: 'Friday', hours: '9:00 AM - 6:00 PM', isOpen: true },
  { day: 'Saturday', hours: '10:00 AM - 4:00 PM', isOpen: true },
  { day: 'Sunday', hours: 'Closed', isOpen: false },
];

const ContactSection = ({
  id = 'contact',
  className = '',
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // Get current open status
  const currentStatus = useMemo(() => {
    const now = new Date();
    const dayIndex = now.getDay();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    // Adjust index (JS: Sunday = 0, our array: Monday = 0)
    const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1;
    const todayHours = openingHours[adjustedIndex];

    if (!todayHours.isOpen) {
      return { isOpen: false, message: 'Closed today' };
    }

    // Parse hours (simplified - in production use proper time parsing)
    const [openTime, closeTime] = todayHours.hours.split(' - ');
    const [openHour] = openTime.split(':').map(Number);
    const closeHourMatch = closeTime.match(/(\d+)/);
    const closeHour = closeHourMatch ? parseInt(closeHourMatch[1]) + (closeTime.includes('PM') && closeHourMatch[1] !== '12' ? 12 : 0) : 17;

    const currentTimeInMinutes = currentHour * 60 + currentMinute;
    const openTimeInMinutes = (openTime.includes('PM') && openHour !== 12 ? openHour + 12 : openHour) * 60;
    const closeTimeInMinutes = closeHour * 60;

    if (currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes) {
      const minutesUntilClose = closeTimeInMinutes - currentTimeInMinutes;
      if (minutesUntilClose <= 60) {
        return { isOpen: true, message: `Closing soon (${Math.round(minutesUntilClose)} mins)`, closingSoon: true };
      }
      return { isOpen: true, message: `Open until ${closeTime}` };
    }

    return { isOpen: false, message: 'Currently closed' };
  }, []);

  // Get today's day name
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`contact-section section section--dark ${isVisible ? 'contact-section--visible' : ''} ${className}`}
    >
      {/* Background Effects */}
      <div className="contact-section__bg" aria-hidden="true">
        <div className="contact-section__gradient-orb contact-section__gradient-orb--1" />
        <div className="contact-section__gradient-orb contact-section__gradient-orb--2" />
        <div className="contact-section__mesh" />
      </div>

      <div className="container">
        {/* Section Header */}
        <ScrollReveal animation="fadeUp">
          <SectionTitle
            eyebrow="Get in Touch"
            title="Let's Start Your Journey"
            subtitle="Ready to enhance your natural beauty? Contact us to book your consultation or ask any questions."
            align="center"
            dark
          />
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="contact-section__grid">
          {/* Form Column */}
          <ScrollReveal animation="fadeUp" delay={100} className="contact-section__form-column">
            <div className="contact-section__form-wrapper">
              <div className="contact-section__form-header">
                <h3>Send us a message</h3>
                <p>Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>
              <ContactForm />
            </div>
          </ScrollReveal>

          {/* Info Column */}
          <div className="contact-section__info-column">
            {/* Contact Cards */}
            <ScrollReveal animation="fadeUp" delay={200}>
              <div className="contact-section__info-cards">
                {/* Phone */}
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="contact-section__info-card">
                  <div className="contact-section__info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="contact-section__info-content">
                    <span className="contact-section__info-label">Call Us</span>
                    <span className="contact-section__info-value">{contactInfo.phone}</span>
                  </div>
                  <div className="contact-section__info-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>

                {/* Email */}
                <a href={`mailto:${contactInfo.email}`} className="contact-section__info-card">
                  <div className="contact-section__info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <polyline points="22,6 12,13 2,6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="contact-section__info-content">
                    <span className="contact-section__info-label">Email Us</span>
                    <span className="contact-section__info-value contact-section__info-value--small">{contactInfo.email}</span>
                  </div>
                  <div className="contact-section__info-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>

                {/* WhatsApp */}
                <a 
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/\s/g, '').replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-section__info-card contact-section__info-card--whatsapp"
                >
                  <div className="contact-section__info-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div className="contact-section__info-content">
                    <span className="contact-section__info-label">WhatsApp</span>
                    <span className="contact-section__info-value">Quick Message</span>
                  </div>
                  <div className="contact-section__info-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              </div>
            </ScrollReveal>

            {/* Address */}
            <ScrollReveal animation="fadeUp" delay={300}>
              <div className="contact-section__address">
                <div className="contact-section__address-header">
                  <div className="contact-section__address-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="12" cy="10" r="3" strokeWidth="2" />
                    </svg>
                  </div>
                  <h4>Visit Our Clinic</h4>
                </div>
                <address className="contact-section__address-text">
                  {contactInfo.address.line1}<br />
                  {contactInfo.address.line2}<br />
                  {contactInfo.address.city}, {contactInfo.address.postcode}<br />
                  {contactInfo.address.country}
                </address>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${contactInfo.address.line2}, ${contactInfo.address.city}, ${contactInfo.address.postcode}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-section__directions-btn"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polygon points="3 11 22 2 13 21 11 13 3 11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Get Directions
                </a>
              </div>
            </ScrollReveal>

            {/* Opening Hours */}
            <ScrollReveal animation="fadeUp" delay={400}>
              <div className="contact-section__hours">
                <div className="contact-section__hours-header">
                  <div className="contact-section__hours-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="2" />
                      <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4>Opening Hours</h4>
                    <div className={`contact-section__status ${currentStatus.isOpen ? 'contact-section__status--open' : ''} ${currentStatus.closingSoon ? 'contact-section__status--closing' : ''}`}>
                      <span className="contact-section__status-dot" />
                      <span>{currentStatus.message}</span>
                    </div>
                  </div>
                </div>
                <ul className="contact-section__hours-list">
                  {openingHours.map((item) => (
                    <li 
                      key={item.day}
                      className={`contact-section__hours-item ${item.day === today ? 'contact-section__hours-item--today' : ''} ${!item.isOpen ? 'contact-section__hours-item--closed' : ''}`}
                    >
                      <span className="contact-section__hours-day">{item.day}</span>
                      <span className="contact-section__hours-time">{item.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Social Links */}
            <ScrollReveal animation="fadeUp" delay={500}>
              <div className="contact-section__social">
                <h4>Follow Us</h4>
                <div className="contact-section__social-links">
                  <a
                    href={`https://instagram.com/${contactInfo.social.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-section__social-link"
                    aria-label="Follow us on Instagram"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a
                    href={`https://facebook.com/${contactInfo.social.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-section__social-link"
                    aria-label="Follow us on Facebook"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a
                    href={`https://tiktok.com/@${contactInfo.social.tiktok}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-section__social-link"
                    aria-label="Follow us on TikTok"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Map Section */}
        <ScrollReveal animation="fadeUp" delay={300}>
          <div className="contact-section__map">
            <div className="contact-section__map-container">
              {/* Replace with actual map embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.8693235619766!2d-0.14893!3d51.52175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ad554f9a713%3A0x4a5c61e0b5e7b3a1!2sHarley%20St%2C%20London!5e0!3m2!1sen!2suk!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
              />
            </div>
            <div className="contact-section__map-overlay">
              <div className="contact-section__map-card">
                <h4>{contactInfo.address.line1}</h4>
                <p>{contactInfo.address.line2}, {contactInfo.address.city}</p>
                <MagneticButton
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${contactInfo.address.line2}, ${contactInfo.address.city}, ${contactInfo.address.postcode}`)}`}
                  target="_blank"
                  variant="primary"
                  size="sm"
                >
                  Open in Maps
                </MagneticButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;