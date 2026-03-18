/**
 * TeamMember Component
 * ====================
 * Individual team member card
 * 
 * Features:
 * - Elegant card design
 * - Hover image zoom
 * - Details overlay on hover
 * - Qualifications list
 * - Social links
 * - Booking link
 * 
 * @component
 */

import React, { useState } from 'react';
import { useTiltEffect, usePrefersReducedMotion } from '../../../hooks';
import './TeamMember.css';

const TeamMember = ({ member, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const {
    name,
    role,
    image,
    qualifications,
    specializations,
    experience,
    bio,
    social,
    featured,
  } = member;

  // Subtle tilt effect
  const {
    ref: tiltRef,
    style: tiltStyle,
  } = useTiltEffect({
    maxTilt: 5,
    perspective: 1200,
    scale: 1.02,
    glare: false,
    disabled: prefersReducedMotion,
  });

  return (
    <article
      ref={tiltRef}
      className={`team-member ${isHovered ? 'team-member--hovered' : ''} ${featured ? 'team-member--featured' : ''}`}
      style={prefersReducedMotion ? {} : tiltStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="team-member__image-wrapper">
        <div className="team-member__image-container">
          <img
            src={image}
            alt={name}
            className={`team-member__image ${imageLoaded ? 'team-member__image--loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
        </div>

        {/* Overlay */}
        <div className="team-member__overlay">
          {/* Quick Info */}
          <div className="team-member__quick-info">
            <div className="team-member__experience">
              <span className="team-member__experience-number">{experience}</span>
              <span className="team-member__experience-label">Experience</span>
            </div>
          </div>

          {/* Bio */}
          <div className="team-member__bio">
            <p>{bio}</p>
          </div>

          {/* Social Links */}
          <div className="team-member__social">
            {social?.instagram && (
              <a
                href={`https://instagram.com/${social.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="team-member__social-link"
                aria-label={`${name}'s Instagram`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            )}
            {social?.linkedin && (
              <a
                href={`https://linkedin.com/in/${social.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="team-member__social-link"
                aria-label={`${name}'s LinkedIn`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            )}
          </div>

          {/* Book Button */}
          <button className="team-member__book-btn">
            Book with {name.split(' ')[0]}
          </button>
        </div>

        {/* Gradient Border */}
        <div className="team-member__border" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="team-member__content">
        <h3 className="team-member__name">{name}</h3>
        <p className="team-member__role">{role}</p>

        {/* Qualifications */}
        <div className="team-member__qualifications">
          {qualifications.map((qual, i) => (
            <span key={i} className="team-member__qualification">
              {qual}
            </span>
          ))}
        </div>

        {/* Specializations */}
        <div className="team-member__specializations">
          <span className="team-member__spec-label">Specializes in:</span>
          <p className="team-member__spec-list">
            {specializations.join(' • ')}
          </p>
        </div>
      </div>
    </article>
  );
};

export default TeamMember;