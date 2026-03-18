/**
 * InstagramFeed Component
 * =======================
 * Instagram-style image grid with hover effects
 * 
 * Features:
 * - Instagram-style grid
 * - Hover: Show likes/comments
 * - Reel indicator for videos
 * - Click to view larger
 * - Follow CTA button
 * - Smooth image loading
 * 
 * @component
 */

import React, { useState } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import { SectionTitle, ScrollReveal, MagneticButton } from '../../common';
import './InstagramFeed.css';

// Mock Instagram posts data
const instagramPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80',
    likes: 234,
    comments: 18,
    isVideo: false,
    alt: 'Luxury skincare treatment in progress',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    likes: 456,
    comments: 32,
    isVideo: false,
    alt: 'Beautiful skin results after treatment',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80',
    likes: 789,
    comments: 45,
    isVideo: true,
    alt: 'Before and after transformation',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&q=80',
    likes: 321,
    comments: 24,
    isVideo: false,
    alt: 'Premium aesthetics clinic interior',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=600&q=80',
    likes: 567,
    comments: 38,
    isVideo: false,
    alt: 'Facial treatment application',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    likes: 890,
    comments: 56,
    isVideo: true,
    alt: 'Lip enhancement procedure',
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    likes: 234,
    comments: 19,
    isVideo: false,
    alt: 'Client enjoying treatment',
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1614859324967-6aea2b5c4011?w=600&q=80',
    likes: 678,
    comments: 42,
    isVideo: false,
    alt: 'Skincare products display',
  },
];

// Format number for display (e.g., 1234 -> 1.2K)
const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

const InstagramFeed = ({
  id = 'instagram',
  className = '',
  username = 'derma_advanced_aesthetics',
  showHeader = true,
  maxPosts = 8,
}) => {
  const [lightboxImage, setLightboxImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // Handle image load
  const handleImageLoad = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Open lightbox
  const openLightbox = (post) => {
    setLightboxImage(post);
    document.body.classList.add('locked');
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.classList.remove('locked');
  };

  // Handle keyboard in lightbox
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeLightbox();
  };

  // Get displayed posts
  const displayedPosts = instagramPosts.slice(0, maxPosts);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`instagram-feed section section--cream ${isVisible ? 'instagram-feed--visible' : ''} ${className}`}
    >
      <div className="container">
        {/* Section Header */}
        {showHeader && (
          <ScrollReveal animation="fadeUp">
            <SectionTitle
              eyebrow="Follow Us"
              title="@{username}"
              subtitle="Stay inspired with the latest treatments, transformations, and behind-the-scenes content."
              align="center"
            />
          </ScrollReveal>
        )}

        {/* Instagram Grid */}
        <ScrollReveal animation="fadeUp" delay={100}>
          <div className="instagram-feed__grid">
            {displayedPosts.map((post, index) => (
              <div
                key={post.id}
                className={`instagram-feed__item ${loadedImages[post.id] ? 'instagram-feed__item--loaded' : ''}`}
                style={{ '--item-index': index }}
                onClick={() => openLightbox(post)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openLightbox(post)}
                aria-label={`View post: ${post.alt}`}
              >
                {/* Image */}
                <div className="instagram-feed__image-wrapper">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="instagram-feed__image"
                    loading="lazy"
                    onLoad={() => handleImageLoad(post.id)}
                  />

                  {/* Video/Reel indicator */}
                  {post.isVideo && (
                    <div className="instagram-feed__reel-badge">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 5v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.11 0-2 .9-2 2zm12 10V9l-4.5 3 4.5 3z"/>
                      </svg>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="instagram-feed__overlay">
                    <div className="instagram-feed__stats">
                      <span className="instagram-feed__stat">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span>{formatNumber(post.likes)}</span>
                      </span>
                      <span className="instagram-feed__stat">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/>
                        </svg>
                        <span>{formatNumber(post.comments)}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Loading skeleton */}
                {!loadedImages[post.id] && (
                  <div className="instagram-feed__skeleton" />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal animation="fadeUp" delay={200}>
          <div className="instagram-feed__cta">
            <MagneticButton
              href={`https://instagram.com/${username}`}
              target="_blank"
              variant="primary"
              size="lg"
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              }
            >
              Follow @{username}
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="instagram-feed__lightbox"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            className="instagram-feed__lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round" />
              <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <div
            className="instagram-feed__lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.image}
              alt={lightboxImage.alt}
              className="instagram-feed__lightbox-image"
            />

            <div className="instagram-feed__lightbox-info">
              <div className="instagram-feed__lightbox-stats">
                <span className="instagram-feed__stat">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                  <span>{formatNumber(lightboxImage.likes)} likes</span>
                </span>
                <span className="instagram-feed__stat">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/>
                  </svg>
                  <span>{formatNumber(lightboxImage.comments)} comments</span>
                </span>
              </div>

              <a
                href={`https://instagram.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-feed__lightbox-link"
              >
                View on Instagram
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="15 3 21 3 21 9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="10" y1="14" x2="21" y2="3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default InstagramFeed;