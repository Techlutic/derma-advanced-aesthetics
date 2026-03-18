/**
 * SectionTitle Component
 * ======================
 * Animated section title with decorative elements
 * 
 * Features:
 * - Multiple style variants
 * - Animated decorative line
 * - Eyebrow/tagline support
 * - Subtitle support
 * - Split text animation
 * - Alignment options
 * 
 * @component
 */

import React from 'react';
import { useScrollAnimation, usePrefersReducedMotion } from '../../../hooks';
import AnimatedText from '../AnimatedText/AnimatedText';
import './SectionTitle.css';

const SectionTitle = ({
  title,
  subtitle = null,
  eyebrow = null,
  align = 'center', // left, center, right
  variant = 'default', // default, elegant, minimal, bold, decorated
  size = 'lg', // sm, md, lg, xl
  titleAs = 'h2',
  subtitleAs = 'p',
  showLine = true,
  linePosition = 'bottom', // top, bottom, both
  animated = true,
  animationType = 'fadeUp', // fadeUp, slideUp, splitChars, splitWords
  stagger = 30,
  delay = 0,
  className = '',
  dark = false,
  ...props
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.2,
    triggerOnce: true,
    disabled: !animated || prefersReducedMotion,
  });

  // Build class names
  const containerClasses = [
    'section-title',
    `section-title--${align}`,
    `section-title--${variant}`,
    `section-title--${size}`,
    animated && isVisible && 'section-title--visible',
    showLine && `section-title--line-${linePosition}`,
    dark && 'section-title--dark',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Title component
  const TitleTag = titleAs;
  const SubtitleTag = subtitleAs;

  // Determine animation split
  const shouldSplit = animationType === 'splitChars' || animationType === 'splitWords';
  const splitBy = animationType === 'splitChars' ? 'chars' : 
                  animationType === 'splitWords' ? 'words' : 'none';

  return (
    <div ref={ref} className={containerClasses} {...props}>
      {/* Top decorative line */}
      {showLine && (linePosition === 'top' || linePosition === 'both') && (
        <div className="section-title__line section-title__line--top">
          <span className="section-title__line-inner" />
        </div>
      )}

      {/* Eyebrow/Tagline */}
      {eyebrow && (
        <div className="section-title__eyebrow">
          {animated && !prefersReducedMotion ? (
            <AnimatedText
              animation="fadeUp"
              delay={delay}
              duration={500}
              threshold={0}
            >
              {eyebrow}
            </AnimatedText>
          ) : (
            <span>{eyebrow}</span>
          )}
        </div>
      )}

      {/* Main Title */}
      <TitleTag className="section-title__heading">
        {animated && !prefersReducedMotion ? (
          shouldSplit ? (
            <AnimatedText
              animation="slideUp"
              splitBy={splitBy}
              stagger={stagger}
              delay={delay + (eyebrow ? 100 : 0)}
              duration={600}
              threshold={0}
            >
              {title}
            </AnimatedText>
          ) : (
            <AnimatedText
              animation={animationType}
              delay={delay + (eyebrow ? 100 : 0)}
              duration={600}
              threshold={0}
            >
              {title}
            </AnimatedText>
          )
        ) : (
          <span className="section-title__text">{title}</span>
        )}
      </TitleTag>

      {/* Subtitle */}
      {subtitle && (
        <SubtitleTag className="section-title__subtitle">
          {animated && !prefersReducedMotion ? (
            <AnimatedText
              animation="fadeUp"
              delay={delay + (eyebrow ? 200 : 100)}
              duration={600}
              threshold={0}
            >
              {subtitle}
            </AnimatedText>
          ) : (
            <span>{subtitle}</span>
          )}
        </SubtitleTag>
      )}

      {/* Bottom decorative line */}
      {showLine && (linePosition === 'bottom' || linePosition === 'both') && (
        <div className="section-title__line section-title__line--bottom">
          <span className="section-title__line-inner" />
        </div>
      )}

      {/* Decorative elements for specific variants */}
      {variant === 'decorated' && (
        <>
          <div className="section-title__decoration section-title__decoration--left" />
          <div className="section-title__decoration section-title__decoration--right" />
        </>
      )}
    </div>
  );
};

export default SectionTitle;

/**
 * PageTitle - Large hero-style title
 */
export const PageTitle = ({
  title,
  subtitle,
  ...props
}) => (
  <SectionTitle
    title={title}
    subtitle={subtitle}
    size="xl"
    variant="bold"
    titleAs="h1"
    animationType="splitWords"
    {...props}
  />
);

/**
 * ArticleTitle - For blog/article headers
 */
export const ArticleTitle = ({
  title,
  meta,
  ...props
}) => (
  <SectionTitle
    title={title}
    eyebrow={meta}
    size="lg"
    variant="elegant"
    align="left"
    showLine={false}
    {...props}
  />
);