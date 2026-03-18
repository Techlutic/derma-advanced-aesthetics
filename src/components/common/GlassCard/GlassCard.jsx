/**
 * GlassCard Component
 * ===================
 * Glassmorphism card with blur and transparency
 * 
 * Features:
 * - Backdrop blur effect
 * - Gradient borders
 * - Multiple variants
 * - Hover animations
 * - Dark/light modes
 * 
 * @component
 */

import React from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './GlassCard.css';

const GlassCard = ({
  children,
  className = '',
  variant = 'default', // default, solid, outlined, gradient
  blur = 'md', // sm, md, lg, xl
  padding = 'md', // none, sm, md, lg, xl
  rounded = 'xl', // sm, md, lg, xl, 2xl, full
  hoverable = true,
  animated = true,
  glowOnHover = false,
  borderGradient = false,
  dark = false,
  onClick = null,
  as = 'div',
  ...props
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const Component = as;

  // Build class names
  const cardClasses = [
    'glass-card',
    `glass-card--${variant}`,
    `glass-card--blur-${blur}`,
    `glass-card--padding-${padding}`,
    `glass-card--rounded-${rounded}`,
    hoverable && 'glass-card--hoverable',
    animated && !prefersReducedMotion && 'glass-card--animated',
    glowOnHover && 'glass-card--glow',
    borderGradient && 'glass-card--border-gradient',
    dark && 'glass-card--dark',
    onClick && 'glass-card--clickable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      className={cardClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick(e) : undefined}
      {...props}
    >
      {/* Gradient border overlay */}
      {borderGradient && (
        <div className="glass-card__border" aria-hidden="true" />
      )}

      {/* Shine effect */}
      {animated && !prefersReducedMotion && (
        <div className="glass-card__shine" aria-hidden="true" />
      )}

      {/* Content */}
      <div className="glass-card__content">
        {children}
      </div>

      {/* Glow effect */}
      {glowOnHover && (
        <div className="glass-card__glow" aria-hidden="true" />
      )}
    </Component>
  );
};

export default GlassCard;

/**
 * GlassPanel - Full-width glass panel
 */
export const GlassPanel = ({
  children,
  className = '',
  ...props
}) => (
  <GlassCard
    className={`glass-panel ${className}`}
    padding="lg"
    rounded="2xl"
    {...props}
  >
    {children}
  </GlassCard>
);

/**
 * GlassModal - Modal-style glass container
 */
export const GlassModal = ({
  children,
  className = '',
  ...props
}) => (
  <GlassCard
    className={`glass-modal ${className}`}
    variant="solid"
    padding="xl"
    rounded="2xl"
    borderGradient
    {...props}
  >
    {children}
  </GlassCard>
);

/**
 * GlassBadge - Small glass badge
 */
export const GlassBadge = ({
  children,
  className = '',
  variant = 'default',
  ...props
}) => (
  <GlassCard
    as="span"
    className={`glass-badge glass-badge--${variant} ${className}`}
    padding="sm"
    rounded="full"
    hoverable={false}
    animated={false}
    {...props}
  >
    {children}
  </GlassCard>
);