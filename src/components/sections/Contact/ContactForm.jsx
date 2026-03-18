/**
 * ContactForm Component
 * =====================
 * Premium contact form with validation and animations
 * 
 * Features:
 * - Floating labels
 * - Input focus animations
 * - Treatment dropdown
 * - File upload option
 * - Form validation with shake
 * - Success state with animation
 * - Loading state
 * 
 * @component
 */

import React, { useState, useRef } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import { MagneticButton } from '../../common';
import './ContactForm.css';

// Treatment options
const treatmentOptions = [
  { value: '', label: 'Select a treatment (optional)' },
  { value: 'consultation', label: 'General Consultation' },
  { value: 'anti-wrinkle', label: 'Anti-Wrinkle Injections' },
  { value: 'dermal-fillers', label: 'Dermal Fillers' },
  { value: 'lip-enhancement', label: 'Lip Enhancement' },
  { value: 'skin-rejuvenation', label: 'Skin Rejuvenation' },
  { value: 'hydrafacial', label: 'HydraFacial' },
  { value: 'profhilo', label: 'Profhilo' },
  { value: 'thread-lift', label: 'Thread Lift' },
  { value: 'other', label: 'Other / Not Sure' },
];

const ContactForm = ({ onSuccess = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [touched, setTouched] = useState({});

  const formRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Validate single field
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email';
        return '';
      case 'phone':
        if (value && !/^[\d\s+()-]{10,}$/.test(value.replace(/\s/g, ''))) {
          return 'Please enter a valid phone number';
        }
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  // Validate all fields
  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    return newErrors;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error on change if field was touched
    if (touched[name] && errors[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  // Handle blur (for validation)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all as touched
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);

    // Validate
    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      // Shake the form on error
      if (!prefersReducedMotion && formRef.current) {
        formRef.current.classList.add('contact-form--shake');
        setTimeout(() => {
          formRef.current?.classList.remove('contact-form--shake');
        }, 600);
      }
      return;
    }

    // Submit
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Success
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', treatment: '', message: '' });
      setTouched({});

      if (onSuccess) onSuccess(formData);

      // Reset success state after a while
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setIsSuccess(false);
    setFormData({ name: '', email: '', phone: '', treatment: '', message: '' });
    setErrors({});
    setTouched({});
  };

  // Success state
  if (isSuccess) {
    return (
      <div className="contact-form__success">
        <div className="contact-form__success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h4 className="contact-form__success-title">Message Sent!</h4>
        <p className="contact-form__success-text">
          Thank you for getting in touch. We'll respond within 24 hours.
        </p>
        <button
          type="button"
          className="contact-form__success-btn"
          onClick={handleReset}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className={`contact-form ${isSubmitting ? 'contact-form--submitting' : ''}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Name Field */}
      <div className={`contact-form__field ${errors.name && touched.name ? 'contact-form__field--error' : ''} ${formData.name ? 'contact-form__field--filled' : ''}`}>
        <input
          type="text"
          id="contact-name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          disabled={isSubmitting}
          aria-invalid={errors.name && touched.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        <label htmlFor="contact-name">Full Name *</label>
        <span className="contact-form__field-border" />
        {errors.name && touched.name && (
          <span id="name-error" className="contact-form__error">{errors.name}</span>
        )}
      </div>

      {/* Email Field */}
      <div className={`contact-form__field ${errors.email && touched.email ? 'contact-form__field--error' : ''} ${formData.email ? 'contact-form__field--filled' : ''}`}>
        <input
          type="email"
          id="contact-email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          disabled={isSubmitting}
          aria-invalid={errors.email && touched.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        <label htmlFor="contact-email">Email Address *</label>
        <span className="contact-form__field-border" />
        {errors.email && touched.email && (
          <span id="email-error" className="contact-form__error">{errors.email}</span>
        )}
      </div>

      {/* Phone Field */}
      <div className={`contact-form__field ${errors.phone && touched.phone ? 'contact-form__field--error' : ''} ${formData.phone ? 'contact-form__field--filled' : ''}`}>
        <input
          type="tel"
          id="contact-phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={isSubmitting}
          aria-invalid={errors.phone && touched.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        <label htmlFor="contact-phone">Phone Number</label>
        <span className="contact-form__field-border" />
        {errors.phone && touched.phone && (
          <span id="phone-error" className="contact-form__error">{errors.phone}</span>
        )}
      </div>

      {/* Treatment Select */}
      <div className={`contact-form__field contact-form__field--select ${formData.treatment ? 'contact-form__field--filled' : ''}`}>
        <select
          id="contact-treatment"
          name="treatment"
          value={formData.treatment}
          onChange={handleChange}
          disabled={isSubmitting}
        >
          {treatmentOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label htmlFor="contact-treatment">Interested In</label>
        <span className="contact-form__field-border" />
        <span className="contact-form__select-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M6 9l6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {/* Message Field */}
      <div className={`contact-form__field contact-form__field--textarea ${errors.message && touched.message ? 'contact-form__field--error' : ''} ${formData.message ? 'contact-form__field--filled' : ''}`}>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={4}
          required
          disabled={isSubmitting}
          aria-invalid={errors.message && touched.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        <label htmlFor="contact-message">Your Message *</label>
        <span className="contact-form__field-border" />
        {errors.message && touched.message && (
          <span id="message-error" className="contact-form__error">{errors.message}</span>
        )}
      </div>

      {/* Submit Error */}
      {errors.submit && (
        <div className="contact-form__submit-error">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth="2" />
            <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>{errors.submit}</span>
        </div>
      )}

      {/* Consent */}
      <p className="contact-form__consent">
        By submitting this form, you agree to our{' '}
        <a href="/privacy-policy" target="_blank">Privacy Policy</a> and consent to being contacted regarding your enquiry.
      </p>

      {/* Submit Button */}
      <div className="contact-form__submit">
        <MagneticButton
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </MagneticButton>
      </div>
    </form>
  );
};

export default ContactForm;