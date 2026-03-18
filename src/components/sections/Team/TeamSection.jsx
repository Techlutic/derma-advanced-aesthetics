/**
 * TeamSection Component - PREMIUM VERSION
 * ========================================
 * Meet the experts team showcase with advanced animations
 * 
 * Premium Features:
 * - 3D card tilt on hover
 * - Magnetic effect on social links
 * - Parallax image reveal
 * - Staggered entrance animations
 * - Floating particles in background
 * - Gradient border animations
 * - Glossy overlay effects
 * - Smooth slide-up details
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
  useTiltEffect,
  useMagneticEffect,
  useParallax,
} from '../../../hooks';
import { SectionTitle, ScrollReveal, MagneticButton } from '../../common';
import TeamMember from './TeamMember';
import './TeamSection.css';

// Team data (keep exactly as provided)
const teamData = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    role: 'Medical Director & Lead Practitioner',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    qualifications: ['MBBS', 'MRCGP', 'Level 7 Aesthetics'],
    specializations: ['Advanced Facial Rejuvenation', 'Non-Surgical Rhinoplasty', 'Skin Quality'],
    experience: '12+ Years',
    bio: 'Dr. Sarah is our founding Medical Director with over 12 years of experience in aesthetic medicine. Her passion for natural-looking results and patient safety has established our clinic as a leader in the industry.',
    social: {
      instagram: '@dr.sarah.aesthetics',
      linkedin: 'dr-sarah-mitchell',
    },
    featured: true,
  },
  {
    id: 2,
    name: 'Emma Thompson',
    role: 'Senior Aesthetic Practitioner',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    qualifications: ['RGN', 'INP', 'Level 7 Aesthetics'],
    specializations: ['Lip Augmentation', 'Dermal Fillers', 'Skin Boosters'],
    experience: '8+ Years',
    bio: 'Emma brings artistic precision to every treatment. Specializing in lip augmentation and facial harmonization, she is renowned for creating beautifully balanced results.',
    social: {
      instagram: '@emma.aesthetics',
    },
    featured: true,
  },
  {
    id: 3,
    name: 'Dr. James Chen',
    role: 'Aesthetic Physician',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
    qualifications: ['MBBS', 'BSc', 'Dip Aesthetics'],
    specializations: ['Male Aesthetics', 'Jawline Contouring', 'Hair Restoration'],
    experience: '6+ Years',
    bio: 'Dr. James specializes in male aesthetics and facial masculinization. His understanding of male facial anatomy ensures natural, refined results for our male clients.',
    social: {
      instagram: '@dr.james.aesthetics',
      linkedin: 'dr-james-chen',
    },
    featured: false,
  },
  {
    id: 4,
    name: 'Sophie Williams',
    role: 'Skin Specialist',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    qualifications: ['BTEC Level 4', 'VTCT Level 3', 'HydraFacial Certified'],
    specializations: ['HydraFacial', 'Chemical Peels', 'Microneedling'],
    experience: '5+ Years',
    bio: 'Sophie is our dedicated skin health expert. With advanced training in various skin treatments, she creates personalized skincare journeys for transformative results.',
    social: {
      instagram: '@sophie.skin',
    },
    featured: false,
  },
];

const TeamSection = ({
  id = 'team',
  className = '',
  showAll = true,
  maxItems = null,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeMember, setActiveMember] = useState(null);
  const sectionRef = useRef(null);
  const particlesRef = useRef(null);

  // Scroll animation
  const { ref: scrollRef, isVisible } = useScrollAnimation({ 
    threshold: 0.1,
    triggerOnce: true 
  });

  // Parallax effect for background
  const { ref: parallaxRef, style: parallaxStyle } = useParallax(0.3);

  // Filter team members
  const displayedTeam = maxItems 
    ? teamData.slice(0, maxItems)
    : teamData;

  // Create floating particles
  useEffect(() => {
    if (prefersReducedMotion || !particlesRef.current) return;

    const particles = particlesRef.current;
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'team-section__particle';
      
      // Random positioning
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particle.style.animationDuration = `${10 + Math.random() * 15}s`;
      
      // Random size
      const size = 2 + Math.random() * 4;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Random opacity
      particle.style.opacity = 0.1 + Math.random() * 0.2;
      
      particles.appendChild(particle);
    }

    return () => {
      if (particlesRef.current) {
        particlesRef.current.innerHTML = '';
      }
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={scrollRef}
      id={id}
      className={`team-section section section--pearl ${isVisible ? 'team-section--visible' : ''} ${className}`}
    >
      {/* Parallax Background */}
      <div ref={parallaxRef} className="team-section__parallax-bg" style={parallaxStyle}>
        <div className="team-section__gradient-sphere team-section__gradient-sphere--1" />
        <div className="team-section__gradient-sphere team-section__gradient-sphere--2" />
        <div className="team-section__gradient-sphere team-section__gradient-sphere--3" />
      </div>

      {/* Floating Particles */}
      <div ref={particlesRef} className="team-section__particles" aria-hidden="true" />

      <div className="container">
        {/* Section Header with Enhanced Animation */}
        <ScrollReveal animation="fadeUp" duration={1000}>
          <div className="team-section__header">
            <span className="team-section__eyebrow">Our Experts</span>
            <SectionTitle
              title="Meet the Team"
              subtitle="Our highly qualified practitioners combine medical expertise with artistic vision to deliver exceptional results."
              align="center"
              animated={!prefersReducedMotion}
            />
          </div>
        </ScrollReveal>

        {/* Team Grid with 3D Tilt Cards */}
        <div className="team-section__grid">
          {displayedTeam.map((member, index) => (
            <ScrollReveal
              key={member.id}
              animation="fadeUp"
              delay={prefersReducedMotion ? 0 : 200 + index * 150}
              duration={800}
              className={`team-section__grid-item ${member.featured ? 'team-section__grid-item--featured' : ''}`}
            >
              <TeamCard 
                member={member} 
                index={index}
                isActive={activeMember === member.id}
                onHover={() => setActiveMember(member.id)}
                onLeave={() => setActiveMember(null)}
                prefersReducedMotion={prefersReducedMotion}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <ScrollReveal animation="fadeUp" delay={600} duration={800}>
          <div className="team-section__cta-wrapper">
            <div className="team-section__cta-glow" />
            <div className="team-section__cta-content">
              <p className="team-section__cta-text">
                <span className="team-section__cta-text-line">Ready to start your</span>
                <span className="team-section__cta-text-line team-section__cta-text-line--highlight">
                  transformation journey?
                </span>
              </p>
              <MagneticButton
                href="#booking"
                variant="primary"
                size="lg"
                className="team-section__cta-button"
              >
                Book a Consultation
                <span className="team-section__cta-button-arrow">→</span>
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Decorative Elements */}
      <div className="team-section__decor team-section__decor--1" aria-hidden="true" />
      <div className="team-section__decor team-section__decor--2" aria-hidden="true" />
      <div className="team-section__decor team-section__decor--3" aria-hidden="true" />
    </section>
  );
};

// Enhanced Team Card Component
const TeamCard = ({ member, index, isActive, onHover, onLeave, prefersReducedMotion }) => {
  const cardRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // 3D tilt effect (only if motion is allowed)
  const { ref: tiltRef, style: tiltStyle } = useTiltEffect({
    maxRotation: 8,
    perspective: 1200,
    scale: 1.02,
    disabled: prefersReducedMotion,
  });

  // Magnetic effect for social icons
  const { ref: socialRef, magneticProps } = useMagneticEffect({
    strength: 30,
    disabled: prefersReducedMotion,
  });

  // Image parallax
  const { ref: imageRef, style: imageStyle } = useParallax({
    speed: 0.2,
    disabled: prefersReducedMotion,
  });

  return (
    <div 
      ref={(el) => {
        cardRef.current = el;
        if (tiltRef) tiltRef.current = el;
      }}
      className={`team-card ${member.featured ? 'team-card--featured' : ''} ${isActive ? 'team-card--active' : ''} ${isExpanded ? 'team-card--expanded' : ''}`}
      style={!prefersReducedMotion ? tiltStyle : {}}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Card Glow Effect */}
      <div className="team-card__glow" />

      {/* Card Border Gradient */}
      <div className="team-card__border" />

      {/* Image Container with Parallax */}
      <div className="team-card__image-wrapper">
        <div 
          ref={imageRef}
          className="team-card__image-container"
          style={!prefersReducedMotion ? imageStyle : {}}
        >
          <img 
            src={member.image} 
            alt={member.name}
            className="team-card__image"
            loading="lazy"
          />
          
          {/* Image Overlay Gradient */}
          <div className="team-card__image-overlay" />
          
          {/* Featured Badge */}
          {member.featured && (
            <div className="team-card__featured-badge">
              <span className="team-card__featured-text">Lead Expert</span>
            </div>
          )}

          {/* Experience Badge */}
          <div className="team-card__experience-badge">
            <span className="team-card__experience-number">{member.experience}</span>
            <span className="team-card__experience-label">Experience</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="team-card__content">
        {/* Name & Role */}
        <h3 className="team-card__name">{member.name}</h3>
        <p className="team-card__role">{member.role}</p>

        {/* Bio - Animated reveal */}
        <div className={`team-card__bio ${isExpanded ? 'team-card__bio--expanded' : ''}`}>
          <p className="team-card__bio-text">{member.bio}</p>
        </div>

        {/* Qualifications & Specializations */}
        <div className="team-card__details">
          {/* Qualifications */}
          <div className="team-card__qualifications">
            <h4 className="team-card__details-title">Qualifications</h4>
            <ul className="team-card__qualifications-list">
              {member.qualifications.map((qual, idx) => (
                <li key={idx} className="team-card__qualification-item">
                  <span className="team-card__qualification-dot" />
                  {qual}
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div className="team-card__specializations">
            <h4 className="team-card__details-title">Specializations</h4>
            <ul className="team-card__specializations-list">
              {member.specializations.map((spec, idx) => (
                <li key={idx} className="team-card__specialization-item">
                  <span className="team-card__specialization-icon">✦</span>
                  {spec}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Actions */}
        <div className="team-card__footer">
          <div ref={socialRef} className="team-card__social">
            {member.social.instagram && (
              <a 
                href={`https://instagram.com/${member.social.instagram.replace('@', '')}`}
                className="team-card__social-link"
                target="_blank"
                rel="noopener noreferrer"
                {...magneticProps}
              >
                <span className="team-card__social-icon">📷</span>
                <span className="team-card__social-handle">{member.social.instagram}</span>
              </a>
            )}
            {member.social.linkedin && (
              <a 
                href={`https://linkedin.com/in/${member.social.linkedin}`}
                className="team-card__social-link"
                target="_blank"
                rel="noopener noreferrer"
                {...magneticProps}
              >
                <span className="team-card__social-icon">💼</span>
                <span className="team-card__social-handle">{member.social.linkedin}</span>
              </a>
            )}
          </div>

          <button 
            className="team-card__expand-btn"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
          >
            <span className="team-card__expand-text">
              {isExpanded ? 'Show Less' : 'View Profile'}
            </span>
            <span className={`team-card__expand-icon ${isExpanded ? 'team-card__expand-icon--rotated' : ''}`}>
              ↓
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;