/**
 * ServicesSection Component
 * =========================
 * Premium services showcase with 3D cards and filtering
 * 
 * Features:
 * - Bento grid layout (various card sizes)
 * - 3D tilt cards on hover
 * - Glassmorphism card style
 * - Animated gradient borders
 * - Filter tabs with sliding indicator
 * - Staggered grid animation
 * - Service preview on hover
 * - "Popular" badge on trending services
 * 
 * @component
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import {
  SectionTitle,
  ScrollReveal,
  MagneticButton,
} from '../../common';
import ServiceCard from './ServiceCard';
import './ServicesSection.css';

// Services data
const servicesData = [
  {
    id: 'anti-wrinkle',
    title: 'Anti-Wrinkle Injections',
    shortTitle: 'Anti-Wrinkle',
    description: 'Smooth fine lines and wrinkles with our premium botulinum toxin treatments. Achieve a refreshed, youthful appearance with natural-looking results.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80',
    category: 'injectables',
    price: 'From £195',
    duration: '30 mins',
    popular: true,
    featured: true,
    benefits: ['Reduce forehead lines', 'Smooth crow\'s feet', 'Lift brows naturally'],
  },
  {
    id: 'dermal-fillers',
    title: 'Dermal Fillers',
    shortTitle: 'Fillers',
    description: 'Restore volume and enhance facial contours with hyaluronic acid fillers. From subtle enhancement to transformative results.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    category: 'injectables',
    price: 'From £295',
    duration: '45 mins',
    popular: true,
    benefits: ['Cheek enhancement', 'Jawline definition', 'Nasolabial fold correction'],
  },
  {
    id: 'lip-enhancement',
    title: 'Lip Enhancement',
    shortTitle: 'Lips',
    description: 'Achieve beautifully balanced lips with our bespoke lip filler treatments. From subtle definition to fuller, more voluminous lips.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    category: 'injectables',
    price: 'From £275',
    duration: '30 mins',
    popular: true,
    benefits: ['Natural volume', 'Improved symmetry', 'Defined borders'],
  },
  {
    id: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    shortTitle: 'Rejuvenation',
    description: 'Transform your skin with our advanced rejuvenation treatments. Microneedling, chemical peels, and more for radiant, youthful skin.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80',
    category: 'skin',
    price: 'From £150',
    duration: '60 mins',
    featured: true,
    benefits: ['Improved texture', 'Reduced pigmentation', 'Collagen stimulation'],
  },
  {
    id: 'hydrafacial',
    title: 'HydraFacial',
    shortTitle: 'HydraFacial',
    description: 'The ultimate skin health treatment. Cleanse, extract, and hydrate with patented technology for instant, visible results.',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&q=80',
    category: 'skin',
    price: 'From £125',
    duration: '45 mins',
    benefits: ['Deep cleansing', 'Instant glow', 'No downtime'],
  },
  {
    id: 'profhilo',
    title: 'Profhilo',
    shortTitle: 'Profhilo',
    description: 'Bio-remodelling treatment that stimulates collagen and elastin production for improved skin quality and firmness.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    category: 'skin',
    price: 'From £295',
    duration: '30 mins',
    popular: true,
    benefits: ['Skin tightening', 'Hydration boost', 'Natural results'],
  },
  {
    id: 'thread-lift',
    title: 'Thread Lift',
    shortTitle: 'Threads',
    description: 'Non-surgical face lift using dissolvable threads. Lift sagging skin and restore youthful contours without surgery.',
    image: 'https://images.unsplash.com/photo-1614859324967-6aea2b5c4011?w=600&q=80',
    category: 'advanced',
    price: 'From £495',
    duration: '60 mins',
    benefits: ['Instant lift', 'Collagen boost', 'Long-lasting results'],
  },
  {
    id: 'body-contouring',
    title: 'Body Contouring',
    shortTitle: 'Body',
    description: 'Sculpt and define your body with our advanced fat-dissolving and contouring treatments. Target stubborn areas effectively.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    category: 'body',
    price: 'From £350',
    duration: '45 mins',
    featured: true,
    benefits: ['Fat reduction', 'Skin tightening', 'Improved contours'],
  },
];

// Filter categories
const categories = [
  { id: 'all', label: 'All Treatments' },
  { id: 'injectables', label: 'Injectables' },
  { id: 'skin', label: 'Skin Treatments' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'body', label: 'Body' },
];

const ServicesSection = ({
  id = 'treatments',
  className = '',
  showFilters = true,
  maxItems = null,
  layout = 'bento', // 'bento' | 'grid'
}) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const [isAnimating, setIsAnimating] = useState(false);
  
  const filterRefs = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // Update filter indicator position
  useEffect(() => {
    const activeIndex = categories.findIndex(cat => cat.id === activeFilter);
    const activeButton = filterRefs.current[activeIndex];

    if (activeButton) {
      setIndicatorStyle({
        width: activeButton.offsetWidth,
        transform: `translateX(${activeButton.offsetLeft}px)`,
      });
    }
  }, [activeFilter]);

  // Filter services
  const filteredServices = servicesData.filter(service => {
    if (activeFilter === 'all') return true;
    return service.category === activeFilter;
  });

  // Limit items if maxItems is set
  const displayedServices = maxItems 
    ? filteredServices.slice(0, maxItems) 
    : filteredServices;

  // Handle filter change
  const handleFilterChange = (categoryId) => {
    if (categoryId === activeFilter) return;
    
    setIsAnimating(true);
    setActiveFilter(categoryId);

    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Get card size class based on layout and index
  const getCardSizeClass = (index, service) => {
    if (layout !== 'bento') return '';

    // Featured items get large cards
    if (service.featured && index < 2) {
      return 'service-card--large';
    }

    // Create varied layout pattern
    const pattern = index % 6;
    if (pattern === 0 || pattern === 3) return 'service-card--large';
    return '';
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`services-section section section--cream ${isVisible ? 'services-section--visible' : ''} ${className}`}
    >
      <div className="container">
        {/* Section Header */}
        <SectionTitle
          eyebrow="Our Treatments"
          title="Discover Your Perfect Treatment"
          subtitle="Explore our comprehensive range of premium aesthetic treatments, each designed to enhance your natural beauty with precision and care."
          align="center"
          size="lg"
          animated={isVisible}
        />

        {/* Filter Tabs */}
        {showFilters && (
          <div className="services-section__filters">
            <div className="services-section__filter-container">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  ref={el => filterRefs.current[index] = el}
                  className={`services-section__filter ${activeFilter === category.id ? 'services-section__filter--active' : ''}`}
                  onClick={() => handleFilterChange(category.id)}
                  aria-pressed={activeFilter === category.id}
                >
                  {category.label}
                </button>
              ))}
              
              {/* Sliding indicator */}
              <div 
                className="services-section__filter-indicator"
                style={indicatorStyle}
                aria-hidden="true"
              />
            </div>
          </div>
        )}

        {/* Services Grid */}
        <div 
          className={`services-section__grid services-section__grid--${layout} ${isAnimating ? 'services-section__grid--animating' : ''}`}
        >
          {displayedServices.map((service, index) => (
            <ScrollReveal
              key={service.id}
              animation="fadeUp"
              delay={prefersReducedMotion ? 0 : 100 + index * 50}
              className={`services-section__item ${getCardSizeClass(index, service)}`}
            >
              <ServiceCard
                service={service}
                index={index}
                layout={layout}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        {maxItems && filteredServices.length > maxItems && (
          <div className="services-section__cta">
            <MagneticButton
              href="#all-treatments"
              variant="outline"
              size="lg"
            >
              View All Treatments
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </MagneticButton>
          </div>
        )}
      </div>

      {/* Background Elements */}
      <div className="services-section__bg" aria-hidden="true">
        <div className="services-section__bg-gradient" />
      </div>
    </section>
  );
};

export default ServicesSection;