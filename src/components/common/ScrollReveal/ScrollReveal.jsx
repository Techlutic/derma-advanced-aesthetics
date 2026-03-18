/**
 * ScrollReveal Component
 * ======================
 * Wrapper component for scroll-triggered animations
 * 
 * Features:
 * - Multiple animation presets
 * - Stagger support for children
 * - Configurable triggers
 * - Intersection Observer based
 * 
 * @component
 */

import React, { Children, cloneElement, isValidElement } from 'react';
import { useScrollAnimation, usePrefersReducedMotion } from '../../../hooks';
import './ScrollReveal.css';

const ScrollReveal = ({
  children,
  animation = 'fadeUp', // fadeUp, fadeIn, fadeLeft, fadeRight, scaleUp, slideUp, blur
  delay = 0,
  duration = 600,
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
  stagger = 0, // Stagger delay for multiple children
  staggerChildren = false, // Animate children with stagger
  cascade = false, // Cascade animation (each child triggers next)
  disabled = false,
  className = '',
  as = 'div',
  onReveal = null,
  ...props
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const Component = as;

  const { ref, isVisible, hasAnimated } = useScrollAnimation({
    threshold,
    rootMargin,
    triggerOnce,
    disabled: disabled || prefersReducedMotion,
  });

  // Call onReveal callback when visible
  React.useEffect(() => {
    if (isVisible && onReveal) {
      onReveal();
    }
  }, [isVisible, onReveal]);

  // Build container classes
  const containerClasses = [
    'scroll-reveal',
    `scroll-reveal--${animation}`,
    isVisible && 'scroll-reveal--visible',
    hasAnimated && 'scroll-reveal--animated',
    staggerChildren && 'scroll-reveal--stagger',
    prefersReducedMotion && 'scroll-reveal--reduced-motion',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Style variables
  const containerStyle = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-duration': `${duration}ms`,
    '--stagger-delay': `${stagger}ms`,
  };

  // If staggering children, clone and add delays
  if (staggerChildren && isVisible) {
    const staggeredChildren = Children.map(children, (child, index) => {
      if (!isValidElement(child)) return child;

      return cloneElement(child, {
        className: `${child.props.className || ''} scroll-reveal__item`,
        style: {
          ...child.props.style,
          '--item-index': index,
          '--item-delay': `${delay + index * stagger}ms`,
          animationDelay: `${delay + index * stagger}ms`,
          transitionDelay: `${delay + index * stagger}ms`,
        },
      });
    });

    return (
      <Component
        ref={ref}
        className={containerClasses}
        style={containerStyle}
        {...props}
      >
        {staggeredChildren}
      </Component>
    );
  }

  return (
    <Component
      ref={ref}
      className={containerClasses}
      style={containerStyle}
      {...props}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;

/**
 * ScrollRevealGroup - Container for grouped reveals
 */
export const ScrollRevealGroup = ({
  children,
  animation = 'fadeUp',
  stagger = 100,
  delay = 0,
  threshold = 0.1,
  className = '',
  ...props
}) => {
  return (
    <ScrollReveal
      animation={animation}
      delay={delay}
      stagger={stagger}
      threshold={threshold}
      staggerChildren
      className={`scroll-reveal-group ${className}`}
      {...props}
    >
      {children}
    </ScrollReveal>
  );
};

/**
 * RevealOnScroll - Simple reveal wrapper
 */
export const RevealOnScroll = ({
  children,
  animation = 'fadeUp',
  delay = 0,
  ...props
}) => (
  <ScrollReveal animation={animation} delay={delay} {...props}>
    {children}
  </ScrollReveal>
);

/**
 * FadeIn - Convenience component for fade in
 */
export const FadeIn = ({ children, direction = 'up', ...props }) => {
  const animationMap = {
    up: 'fadeUp',
    down: 'fadeDown',
    left: 'fadeLeft',
    right: 'fadeRight',
    none: 'fadeIn',
  };

  return (
    <ScrollReveal animation={animationMap[direction]} {...props}>
      {children}
    </ScrollReveal>
  );
};

/**
 * ParallaxReveal - With parallax effect
 */
export const ParallaxReveal = ({
  children,
  speed = 0.2,
  ...props
}) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0 });

  return (
    <div
      ref={ref}
      className={`parallax-reveal ${isVisible ? 'parallax-reveal--visible' : ''}`}
      style={{ '--parallax-speed': speed }}
      {...props}
    >
      {children}
    </div>
  );
};