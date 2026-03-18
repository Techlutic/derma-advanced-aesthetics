/**
 * GallerySection Component
 * ========================
 * Premium bento grid gallery with lightbox
 * 
 * Features:
 * - Bento grid masonry layout
 * - Filter with smooth shuffle animation
 * - Image hover zoom + overlay
 * - Video thumbnails with play icon
 * - Lightbox with keyboard navigation
 * - Image captions on hover
 * - Load more functionality
 * - Before/after pairs
 * 
 * @component
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import {
  SectionTitle,
  ScrollReveal,
  MagneticButton,
} from '../../common';
import Lightbox from './Lightbox';
import './GallerySection.css';

// Gallery data
const galleryData = [
  {
    id: 'gal-1',
    type: 'image',
    category: 'lips',
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    title: 'Lip Enhancement',
    description: 'Natural volume boost',
    treatment: 'Juvederm Volift',
    size: 'large',
  },
  {
    id: 'gal-2',
    type: 'image',
    category: 'skin',
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80',
    title: 'Glowing Skin',
    description: 'Profhilo treatment results',
    treatment: 'Profhilo',
    size: 'medium',
  },
  {
    id: 'gal-3',
    type: 'image',
    category: 'face',
    src: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80',
    title: 'Cheek Enhancement',
    description: 'Restored volume',
    treatment: 'Dermal Fillers',
    size: 'medium',
  },
  {
    id: 'gal-4',
    type: 'video',
    category: 'clinic',
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80',
    title: 'Clinic Tour',
    description: 'Take a virtual tour',
    size: 'large',
  },
  {
    id: 'gal-5',
    type: 'image',
    category: 'anti-wrinkle',
    src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80',
    title: 'Forehead Smoothing',
    description: 'Anti-wrinkle treatment',
    treatment: 'Botox',
    size: 'small',
  },
  {
    id: 'gal-6',
    type: 'image',
    category: 'skin',
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80',
    title: 'Radiant Complexion',
    description: 'HydraFacial glow',
    treatment: 'HydraFacial',
    size: 'small',
  },
  {
    id: 'gal-7',
    type: 'beforeAfter',
    category: 'lips',
    beforeSrc: 'https://images.unsplash.com/photo-1588528402605-6e7dc9770b9c?w=400&q=80',
    afterSrc: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
    title: 'Lip Transformation',
    description: 'Before & After',
    treatment: 'Lip Fillers',
    size: 'medium',
  },
  {
    id: 'gal-8',
    type: 'image',
    category: 'face',
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80',
    title: 'Jawline Definition',
    description: 'Sculpted contours',
    treatment: 'Jawline Filler',
    size: 'small',
  },
  {
    id: 'gal-9',
    type: 'image',
    category: 'clinic',
    src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80',
    title: 'Treatment Room',
    description: 'Luxury environment',
    size: 'medium',
  },
  {
    id: 'gal-10',
    type: 'image',
    category: 'anti-wrinkle',
    src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    title: 'Natural Results',
    description: 'Subtle enhancement',
    treatment: 'Baby Botox',
    size: 'small',
  },
  {
    id: 'gal-11',
    type: 'image',
    category: 'skin',
    src: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=400&q=80',
    title: 'Skin Perfection',
    description: 'Clear, even tone',
    treatment: 'Chemical Peel',
    size: 'large',
  },
  {
    id: 'gal-12',
    type: 'image',
    category: 'face',
    src: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=400&q=80',
    title: 'Full Face Rejuvenation',
    description: 'Comprehensive treatment',
    treatment: 'Combination Therapy',
    size: 'medium',
  },
];

// Filter categories
const categories = [
  { id: 'all', label: 'All' },
  { id: 'lips', label: 'Lips' },
  { id: 'face', label: 'Face' },
  { id: 'skin', label: 'Skin' },
  { id: 'anti-wrinkle', label: 'Anti-Wrinkle' },
  { id: 'clinic', label: 'Our Clinic' },
];

const GallerySection = ({
  id = 'gallery',
  className = '',
  initialItemsCount = 9,
  loadMoreCount = 6,
}) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(initialItemsCount);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const prefersReducedMotion = usePrefersReducedMotion();

  // Filter items
  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return galleryData;
    return galleryData.filter(item => item.category === activeFilter);
  }, [activeFilter]);

  // Visible items (for load more)
  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  // Check if there are more items to load
  const hasMore = visibleCount < filteredItems.length;

  // Handle filter change
  const handleFilterChange = (categoryId) => {
    if (categoryId === activeFilter) return;

    setIsAnimating(true);
    
    setTimeout(() => {
      setActiveFilter(categoryId);
      setVisibleCount(initialItemsCount);
      setIsAnimating(false);
    }, prefersReducedMotion ? 0 : 300);
  };

  // Handle load more
  const handleLoadMore = () => {
    setVisibleCount(prev => prev + loadMoreCount);
  };

  // Open lightbox
  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  // Close lightbox
  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  // Get size class for bento layout
  const getSizeClass = (size, index) => {
    if (size === 'large') return 'gallery-item--large';
    if (size === 'medium') return 'gallery-item--medium';
    return 'gallery-item--small';
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`gallery-section section ${isVisible ? 'gallery-section--visible' : ''} ${className}`}
    >
      <div className="container">
        {/* Section Header */}
        <SectionTitle
          eyebrow="Our Gallery"
          title="See Our Work"
          subtitle="Browse through our portfolio of transformations, treatment results, and a glimpse into our premium clinic environment."
          align="center"
          size="lg"
          animated={isVisible}
        />

        {/* Filter Tabs */}
        <div className="gallery-section__filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`gallery-section__filter ${activeFilter === category.id ? 'gallery-section__filter--active' : ''}`}
              onClick={() => handleFilterChange(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className={`gallery-section__grid ${isAnimating ? 'gallery-section__grid--animating' : ''}`}>
          {visibleItems.map((item, index) => (
            <GalleryItem
              key={item.id}
              item={item}
              index={index}
              sizeClass={getSizeClass(item.size, index)}
              onClick={() => openLightbox(index)}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="gallery-section__load-more">
            <MagneticButton
              variant="outline"
              size="lg"
              onClick={handleLoadMore}
            >
              Load More
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </MagneticButton>
          </div>
        )}

        {/* Item count */}
        <p className="gallery-section__count">
          Showing {visibleItems.length} of {filteredItems.length} items
        </p>
      </div>

      {/* Lightbox */}
      <Lightbox
        items={visibleItems}
        isOpen={lightboxOpen}
        initialIndex={lightboxIndex}
        onClose={closeLightbox}
      />

      {/* Background */}
      <div className="gallery-section__bg" aria-hidden="true">
        <div className="gallery-section__bg-pattern" />
      </div>
    </section>
  );
};

/**
 * GalleryItem Component
 */
const GalleryItem = ({ item, index, sizeClass, onClick, prefersReducedMotion }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <ScrollReveal
      animation="fadeUp"
      delay={prefersReducedMotion ? 0 : 50 * (index % 6)}
      className={`gallery-item ${sizeClass}`}
    >
      <div
        className="gallery-item__inner"
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
        data-cursor="view"
        data-cursor-text={item.type === 'video' ? 'Play' : 'View'}
      >
        {/* Image */}
        <div className="gallery-item__image-wrapper">
          <img
            src={item.thumbnail}
            alt={item.title}
            className={`gallery-item__image ${imageLoaded ? 'gallery-item__image--loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
        </div>

        {/* Overlay */}
        <div className="gallery-item__overlay">
          {/* Video Play Icon */}
          {item.type === 'video' && (
            <div className="gallery-item__play">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </div>
          )}

          {/* Before/After Badge */}
          {item.type === 'beforeAfter' && (
            <div className="gallery-item__badge">Before & After</div>
          )}

          {/* Content */}
          <div className="gallery-item__content">
            <h4 className="gallery-item__title">{item.title}</h4>
            <p className="gallery-item__description">{item.description}</p>
            {item.treatment && (
              <span className="gallery-item__treatment">{item.treatment}</span>
            )}
          </div>

          {/* Expand Icon */}
          <div className="gallery-item__expand">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

export default GallerySection;