/**
 * GlowOrb Component
 * =================
 * Animated glowing orb for decorative effects
 * 
 * Features:
 * - Customizable size and color
 * - Pulse animation
 * - Blur glow effect
 * - Position control
 * 
 * @component
 */

import React from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './GlowOrb.css';

const GlowOrb = ({
  size = 300,
  color = 'gold', // 'gold', 'rose', 'teal', 'pink'
  intensity = 'medium', // 'low', 'medium', 'high'
  animation = 'pulse', // 'pulse', 'float', 'morph', 'none'
  position = { top: '50%', left: '50%' },
  blur = 60,
  opacity = 0.3,
  className = '',
  style = {},
  ...props
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Color mapping
  const colorMap = {
    gold: 'var(--primary-gold)',
    rose: 'var(--rose-gold)',
    teal: 'var(--accent-teal)',
    pink: 'var(--accent-pink)',
    lavender: 'var(--accent-lavender)',
  };

  // Intensity mapping
  const intensityMap = {
    low: 0.15,
    medium: 0.3,
    high: 0.5,
  };

  const orbColor = colorMap[color] || color;
  const orbOpacity = intensityMap[intensity] || opacity;

  // Build class names
  const orbClasses = [
    'glow-orb',
    !prefersReducedMotion && animation !== 'none' && `glow-orb--${animation}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Build styles
  const orbStyles = {
    '--orb-size': `${size}px`,
    '--orb-color': orbColor,
    '--orb-blur': `${blur}px`,
    '--orb-opacity': orbOpacity,
    top: position.top,
    left: position.left,
    ...style,
  };

  return (
    <div
      className={orbClasses}
      style={orbStyles}
      aria-hidden="true"
      {...props}
    >
      <div className="glow-orb__inner" />
      <div className="glow-orb__glow" />
    </div>
  );
};

/**
 * GlowOrbGroup - Multiple orbs with preset positions
 */
export const GlowOrbGroup = ({ 
  variant = 'hero', // 'hero', 'section', 'card'
  className = '' 
}) => {
  const presets = {
    hero: [
      { size: 400, color: 'gold', position: { top: '20%', left: '10%' }, animation: 'float' },
      { size: 300, color: 'rose', position: { top: '60%', left: '80%' }, animation: 'pulse' },
      { size: 250, color: 'teal', position: { top: '80%', left: '20%' }, animation: 'morph' },
    ],
    section: [
      { size: 300, color: 'gold', position: { top: '10%', left: '5%' }, animation: 'pulse' },
      { size: 200, color: 'rose', position: { top: '70%', left: '90%' }, animation: 'float' },
    ],
    card: [
      { size: 150, color: 'gold', position: { top: '0%', left: '0%' }, animation: 'pulse', intensity: 'low' },
    ],
  };

  const orbs = presets[variant] || presets.section;

  return (
    <div className={`glow-orb-group glow-orb-group--${variant} ${className}`}>
      {orbs.map((orb, index) => (
        <GlowOrb key={index} {...orb} />
      ))}
    </div>
  );
};

export default GlowOrb;