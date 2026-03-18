/**
 * MagneticButton Component
 * ========================
 * Premium button with magnetic hover effect and animations
 * 
 * Features:
 * - Magnetic pull effect on hover
 * - Ripple click effect
 * - Gradient border animation
 * - Multiple variants (primary, secondary, outline, ghost)
 * - Multiple sizes
 * - Icon support
 * - Loading state
 * 
 * @component
 */

import React, { useRef, useState, useCallback } from 'react';
import { useMagneticEffect, usePrefersReducedMotion } from '../../../hooks';
import './MagneticButton.css';

const MagneticButton = ({
  children,
  variant = 'primary', // primary, secondary, outline, ghost, gradient
  size = 'md', // sm, md, lg, xl
  fullWidth = false,
  disabled = false,
  loading = false,
  icon = null,
  iconPosition = 'left', // left, right
  href = null,
  target = null,
  rel = null,
  type = 'button',
  onClick = null,
  className = '',
  magneticStrength = 0.3,
  magneticDistance = 100,
  showRipple = true,
  cursorText = null,
  ariaLabel = null,
  ...props
}) => {
  const [ripples, setRipples] = useState([]);
  const buttonRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Magnetic effect
  const {
    ref: magneticRef,
    style: magneticStyle,
    innerStyle,
    isHovered,
  } = useMagneticEffect({
    strength: magneticStrength,
    distance: magneticDistance,
    disabled: disabled || prefersReducedMotion,
  });

  // Combine refs
  const setRefs = useCallback(
    (node) => {
      buttonRef.current = node;
      magneticRef.current = node;
    },
    [magneticRef]
  );

  // Handle ripple effect
  const handleRipple = useCallback(
    (e) => {
      if (!showRipple || prefersReducedMotion || disabled) return;

      const button = buttonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = {
        id: Date.now(),
        x,
        y,
        size: Math.max(rect.width, rect.height) * 2,
      };

      setRipples((prev) => [...prev, ripple]);

      // Remove ripple after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 600);
    },
    [showRipple, prefersReducedMotion, disabled]
  );

  // Handle click
  const handleClick = useCallback(
    (e) => {
      handleRipple(e);
      if (onClick && !disabled && !loading) {
        onClick(e);
      }
    },
    [handleRipple, onClick, disabled, loading]
  );

  // Determine element type
  const Component = href ? 'a' : 'button';

  // Build class names
  const buttonClasses = [
    'magnetic-button',
    `magnetic-button--${variant}`,
    `magnetic-button--${size}`,
    fullWidth && 'magnetic-button--full-width',
    disabled && 'magnetic-button--disabled',
    loading && 'magnetic-button--loading',
    isHovered && 'magnetic-button--hovered',
    icon && !children && 'magnetic-button--icon-only',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Props for the component
  const componentProps = {
    ref: setRefs,
    className: buttonClasses,
    style: prefersReducedMotion ? {} : magneticStyle,
    onClick: handleClick,
    disabled: disabled || loading,
    'aria-label': ariaLabel,
    'aria-disabled': disabled || loading,
    'data-cursor-text': cursorText,
    ...(href && {
      href,
      target,
      rel: target === '_blank' ? rel || 'noopener noreferrer' : rel,
    }),
    ...(!href && { type }),
    ...props,
  };

  return (
    <Component {...componentProps}>
      {/* Gradient border overlay */}
      {(variant === 'gradient' || variant === 'outline') && (
        <span className="magnetic-button__border" aria-hidden="true" />
      )}

      {/* Shimmer effect */}
      <span className="magnetic-button__shimmer" aria-hidden="true" />

      {/* Inner content with inverse movement */}
      <span
        className="magnetic-button__inner"
        style={prefersReducedMotion ? {} : innerStyle}
      >
        {/* Loading spinner */}
        {loading && (
          <span className="magnetic-button__spinner" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="magnetic-button__spinner-svg">
              <circle
                cx="12"
                cy="12"
                r="10"
                fill="none"
                strokeWidth="2"
                stroke="currentColor"
              />
            </svg>
          </span>
        )}

        {/* Icon left */}
        {icon && iconPosition === 'left' && !loading && (
          <span className="magnetic-button__icon magnetic-button__icon--left">
            {icon}
          </span>
        )}

        {/* Text content */}
        {children && (
          <span className="magnetic-button__text">{children}</span>
        )}

        {/* Icon right */}
        {icon && iconPosition === 'right' && !loading && (
          <span className="magnetic-button__icon magnetic-button__icon--right">
            {icon}
          </span>
        )}
      </span>

      {/* Ripple effects */}
      {showRipple && ripples.length > 0 && (
        <span className="magnetic-button__ripples" aria-hidden="true">
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="magnetic-button__ripple"
              style={{
                left: ripple.x,
                top: ripple.y,
                width: ripple.size,
                height: ripple.size,
              }}
            />
          ))}
        </span>
      )}
    </Component>
  );
};

export default MagneticButton;

/**
 * IconButton - Simplified icon-only button
 */
export const IconButton = ({
  icon,
  variant = 'ghost',
  size = 'md',
  ariaLabel,
  ...props
}) => (
  <MagneticButton
    icon={icon}
    variant={variant}
    size={size}
    ariaLabel={ariaLabel}
    {...props}
  />
);

/**
 * ButtonGroup - Container for grouped buttons
 */
export const ButtonGroup = ({ children, className = '', ...props }) => (
  <div className={`button-group ${className}`} role="group" {...props}>
    {children}
  </div>
);