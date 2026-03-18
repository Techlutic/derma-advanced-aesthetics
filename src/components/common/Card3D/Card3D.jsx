/**
 * Card3D Component
 * ================
 * Premium 3D tilt card with perspective effects
 * 
 * Features:
 * - Mouse-tracking 3D tilt
 * - Glare/shine effect
 * - Depth layers
 * - Hover scale
 * - Multiple variants
 * 
 * @component
 */

import React, { useRef, useState, useCallback } from 'react';
import { useTiltEffect, usePrefersReducedMotion } from '../../../hooks';
import './Card3D.css';

const Card3D = ({
  children,
  className = '',
  variant = 'default', // default, elevated, flat, glass
  maxTilt = 15,
  perspective = 1000,
  scale = 1.02,
  speed = 400,
  glare = true,
  maxGlare = 0.3,
  disabled = false,
  onClick = null,
  href = null,
  as = 'div',
  ...props
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDisabled = disabled || prefersReducedMotion;

  // 3D Tilt effect
  const {
    ref,
    style: tiltStyle,
    glareStyle,
    isHovered,
  } = useTiltEffect({
    maxTilt,
    perspective,
    scale,
    speed,
    glare,
    maxGlare,
    disabled: isDisabled,
  });

  // Determine the component to render
  const Component = href ? 'a' : as;

  // Build class names
  const cardClasses = [
    'card-3d',
    `card-3d--${variant}`,
    isHovered && 'card-3d--hovered',
    isDisabled && 'card-3d--disabled',
    onClick && 'card-3d--clickable',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      ref={ref}
      className={cardClasses}
      style={isDisabled ? {} : tiltStyle}
      onClick={onClick}
      href={href}
      {...props}
    >
      {/* Card content */}
      <div className="card-3d__content">
        {children}
      </div>

      {/* Glare effect overlay */}
      {glare && !isDisabled && (
        <div
          className="card-3d__glare"
          style={glareStyle}
          aria-hidden="true"
        />
      )}

      {/* Reflection/shine line */}
      <div className="card-3d__shine" aria-hidden="true" />

      {/* Border glow effect */}
      <div className="card-3d__border-glow" aria-hidden="true" />
    </Component>
  );
};

export default Card3D;

/**
 * Card3DImage - Card with 3D parallax image
 */
export const Card3DImage = ({
  image,
  imageAlt = '',
  title,
  subtitle,
  children,
  className = '',
  ...props
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Card3D className={`card-3d-image ${className}`} {...props}>
      <div className="card-3d-image__media">
        <img
          src={image}
          alt={imageAlt}
          className={`card-3d-image__img ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          style={{
            transform: 'translateZ(20px)',
          }}
        />
      </div>
      {(title || subtitle || children) && (
        <div className="card-3d-image__body">
          {title && <h3 className="card-3d-image__title">{title}</h3>}
          {subtitle && <p className="card-3d-image__subtitle">{subtitle}</p>}
          {children}
        </div>
      )}
    </Card3D>
  );
};

/**
 * Card3DFeature - Feature card with icon
 */
export const Card3DFeature = ({
  icon,
  title,
  description,
  className = '',
  ...props
}) => (
  <Card3D className={`card-3d-feature ${className}`} variant="glass" {...props}>
    {icon && (
      <div className="card-3d-feature__icon" style={{ transform: 'translateZ(30px)' }}>
        {icon}
      </div>
    )}
    {title && (
      <h4 className="card-3d-feature__title" style={{ transform: 'translateZ(20px)' }}>
        {title}
      </h4>
    )}
    {description && (
      <p className="card-3d-feature__description" style={{ transform: 'translateZ(10px)' }}>
        {description}
      </p>
    )}
  </Card3D>
);