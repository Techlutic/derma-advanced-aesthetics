/**
 * AnimatedText Component
 * ======================
 * Premium text animations with multiple effects
 * 
 * Features:
 * - Split text (by characters, words, lines)
 * - Reveal animations (fade, slide, rotate)
 * - Typewriter effect
 * - Gradient text animation
 * - Scroll-triggered activation
 * - Staggered animations
 * 
 * @component
 */

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useScrollAnimation, usePrefersReducedMotion } from '../../../hooks';
import './AnimatedText.css';

const AnimatedText = ({
  children,
  as: Component = 'div',
  animation = 'fadeUp', // fadeUp, fadeIn, slideUp, slideLeft, slideRight, rotateIn, typewriter, wave, gradient
  splitBy = 'none', // none, chars, words, lines
  stagger = 50, // Delay between each element in ms
  duration = 600,
  delay = 0,
  threshold = 0.2,
  triggerOnce = true,
  className = '',
  hover = false, // Animate on hover instead of scroll
  replay = false, // Allow replaying animation
  onAnimationComplete = null,
  ...props
}) => {
  const [isComplete, setIsComplete] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const textRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Scroll animation
  const { ref: scrollRef, isVisible, reset } = useScrollAnimation({
    threshold,
    triggerOnce: triggerOnce && !replay,
    disabled: hover || prefersReducedMotion,
  });

  // Combine refs
  const setRefs = (node) => {
    textRef.current = node;
    scrollRef.current = node;
  };

  // Determine if animation should play
  const shouldAnimate = hover ? isHovered : isVisible;

  // Split text into elements
  const splitContent = useMemo(() => {
    if (splitBy === 'none' || typeof children !== 'string') {
      return null;
    }

    let elements = [];
    const text = children;

    switch (splitBy) {
      case 'chars':
        elements = text.split('').map((char, i) => ({
          content: char === ' ' ? '\u00A0' : char,
          key: `char-${i}`,
          index: i,
        }));
        break;

      case 'words':
        elements = text.split(' ').map((word, i) => ({
          content: word,
          key: `word-${i}`,
          index: i,
        }));
        break;

      case 'lines':
        elements = text.split('\n').map((line, i) => ({
          content: line,
          key: `line-${i}`,
          index: i,
        }));
        break;

      default:
        elements = [];
    }

    return elements;
  }, [children, splitBy]);

  // Handle animation complete
  useEffect(() => {
    if (shouldAnimate && !isComplete && splitContent) {
      const totalDuration = delay + duration + stagger * splitContent.length;
      const timer = setTimeout(() => {
        setIsComplete(true);
        if (onAnimationComplete) {
          onAnimationComplete();
        }
      }, totalDuration);

      return () => clearTimeout(timer);
    }
  }, [shouldAnimate, isComplete, splitContent, delay, duration, stagger, onAnimationComplete]);

  // Handle replay
  const handleReplay = () => {
    if (replay) {
      setIsComplete(false);
      reset();
    }
  };

  // Build class names
  const containerClasses = [
    'animated-text',
    `animated-text--${animation}`,
    splitBy !== 'none' && `animated-text--split-${splitBy}`,
    shouldAnimate && 'animated-text--animate',
    isComplete && 'animated-text--complete',
    prefersReducedMotion && 'animated-text--reduced-motion',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Style variables
  const containerStyle = {
    '--animation-duration': `${duration}ms`,
    '--animation-delay': `${delay}ms`,
    '--stagger-delay': `${stagger}ms`,
  };

  // Render for reduced motion or no split
  if (prefersReducedMotion || (splitBy === 'none' && animation !== 'typewriter')) {
    return (
      <Component
        ref={setRefs}
        className={containerClasses}
        style={containerStyle}
        onMouseEnter={hover ? () => setIsHovered(true) : undefined}
        onMouseLeave={hover ? () => setIsHovered(false) : undefined}
        onClick={replay ? handleReplay : undefined}
        {...props}
      >
        <span className="animated-text__content">{children}</span>
      </Component>
    );
  }

  // Typewriter animation
  if (animation === 'typewriter') {
    return (
      <Component
        ref={setRefs}
        className={containerClasses}
        style={containerStyle}
        {...props}
      >
        <span className="animated-text__typewriter">
          {typeof children === 'string' && shouldAnimate && (
            <TypewriterText
              text={children}
              duration={duration}
              delay={delay}
              onComplete={() => {
                setIsComplete(true);
                if (onAnimationComplete) onAnimationComplete();
              }}
            />
          )}
          <span className="animated-text__cursor" aria-hidden="true" />
        </span>
      </Component>
    );
  }

  // Split text animation
  if (splitContent && splitContent.length > 0) {
    return (
      <Component
        ref={setRefs}
        className={containerClasses}
        style={containerStyle}
        onMouseEnter={hover ? () => setIsHovered(true) : undefined}
        onMouseLeave={hover ? () => setIsHovered(false) : undefined}
        onClick={replay ? handleReplay : undefined}
        aria-label={typeof children === 'string' ? children : undefined}
        {...props}
      >
        {splitContent.map((element) => (
          <span
            key={element.key}
            className={`animated-text__element animated-text__element--${splitBy.slice(0, -1)}`}
            style={{
              '--index': element.index,
              '--element-delay': `${delay + element.index * stagger}ms`,
            }}
            aria-hidden="true"
          >
            <span className="animated-text__inner">
              {element.content}
            </span>
          </span>
        ))}
        {splitBy === 'words' && <span className="sr-only">{children}</span>}
      </Component>
    );
  }

  // Default render
  return (
    <Component
      ref={setRefs}
      className={containerClasses}
      style={containerStyle}
      {...props}
    >
      <span className="animated-text__content">{children}</span>
    </Component>
  );
};

/**
 * TypewriterText - Internal component for typewriter effect
 */
const TypewriterText = ({ text, duration, delay, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex === 0) {
      const initialDelay = setTimeout(() => {
        setCurrentIndex(1);
      }, delay);
      return () => clearTimeout(initialDelay);
    }

    if (currentIndex <= text.length) {
      const charDelay = duration / text.length;
      const timer = setTimeout(() => {
        setDisplayedText(text.slice(0, currentIndex));
        setCurrentIndex((prev) => prev + 1);
      }, charDelay);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, duration, delay, onComplete]);

  return <span>{displayedText}</span>;
};

export default AnimatedText;

/**
 * SplitText - Convenience component for split text
 */
export const SplitText = ({
  children,
  splitBy = 'chars',
  animation = 'fadeUp',
  ...props
}) => (
  <AnimatedText splitBy={splitBy} animation={animation} {...props}>
    {children}
  </AnimatedText>
);

/**
 * TypewriterText - Convenience component for typewriter
 */
export const Typewriter = ({
  children,
  duration = 2000,
  ...props
}) => (
  <AnimatedText animation="typewriter" duration={duration} {...props}>
    {children}
  </AnimatedText>
);

/**
 * GradientText - Animated gradient text
 */
export const GradientText = ({
  children,
  className = '',
  animated = true,
  ...props
}) => (
  <AnimatedText
    animation="gradient"
    className={`animated-text--gradient ${className}`}
    {...props}
  >
    {children}
  </AnimatedText>
);

/**
 * RevealText - Text that reveals on scroll
 */
export const RevealText = ({
  children,
  direction = 'up', // up, down, left, right
  ...props
}) => {
  const animationMap = {
    up: 'slideUp',
    down: 'slideDown',
    left: 'slideLeft',
    right: 'slideRight',
  };

  return (
    <AnimatedText animation={animationMap[direction]} {...props}>
      {children}
    </AnimatedText>
  );
};