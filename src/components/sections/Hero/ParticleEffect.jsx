/**
 * ParticleEffect Component
 * ========================
 * Floating gold particles effect
 * 
 * Features:
 * - CSS-based particles (performance optimized)
 * - Random positioning and animation
 * - Responsive particle count
 * - Reduced motion support
 * 
 * @component
 */

import React, { useMemo } from 'react';
import { useWindowSize, usePrefersReducedMotion } from '../../../hooks';

const ParticleEffect = ({
  particleCount = 50,
  minSize = 2,
  maxSize = 6,
  colors = ['var(--primary-gold)', 'var(--primary-gold-light)', 'var(--rose-gold)'],
}) => {
  const { width, isMobile, isTablet } = useWindowSize();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Adjust particle count based on screen size
  const adjustedCount = useMemo(() => {
    if (isMobile) return Math.floor(particleCount * 0.3);
    if (isTablet) return Math.floor(particleCount * 0.5);
    return particleCount;
  }, [particleCount, isMobile, isTablet]);

  // Generate particles with random properties
  const particles = useMemo(() => {
    return Array.from({ length: adjustedCount }, (_, i) => {
      const size = Math.random() * (maxSize - minSize) + minSize;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 20 + 15; // 15-35s
      const delay = Math.random() * -20; // Random start position in animation
      const opacity = Math.random() * 0.5 + 0.2; // 0.2-0.7

      return {
        id: i,
        size,
        color,
        x,
        y,
        duration,
        delay,
        opacity,
        type: Math.random() > 0.7 ? 'star' : 'circle', // 30% stars, 70% circles
      };
    });
  }, [adjustedCount, minSize, maxSize, colors]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="hero__particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`hero__particle hero__particle--${particle.type}`}
          style={{
            '--particle-x': `${particle.x}%`,
            '--particle-y': `${particle.y}%`,
            '--particle-size': `${particle.size}px`,
            '--particle-color': particle.color,
            '--particle-duration': `${particle.duration}s`,
            '--particle-delay': `${particle.delay}s`,
            '--particle-opacity': particle.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default ParticleEffect;

/**
 * GlowOrb Component
 * Larger glowing orb decoration
 */
export const GlowOrb = ({
  size = 200,
  color = 'var(--primary-gold)',
  x = 50,
  y = 50,
  blur = 80,
  opacity = 0.3,
  animate = true,
  duration = 8,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      className={`glow-orb ${animate && !prefersReducedMotion ? 'glow-orb--animated' : ''}`}
      style={{
        '--orb-size': `${size}px`,
        '--orb-color': color,
        '--orb-x': `${x}%`,
        '--orb-y': `${y}%`,
        '--orb-blur': `${blur}px`,
        '--orb-opacity': opacity,
        '--orb-duration': `${duration}s`,
      }}
      aria-hidden="true"
    />
  );
};