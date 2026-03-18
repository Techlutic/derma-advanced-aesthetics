/**
 * HeroBackground Component
 * ========================
 * Multi-layer parallax background with gradient mesh
 * 
 * Features:
 * - Animated gradient mesh
 * - Morphing blob shapes
 * - Video/Image support
 * - Parallax layers
 * - Performance optimized
 * 
 * @component
 */

import React, { useRef, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../../hooks';

const HeroBackground = ({
  videoSrc = null,
  imageSrc = null,
  parallaxValues = { x: 0, y: 0, scale: 1 },
  scrollProgress = 0,
  enableParallax = true,
}) => {
  const videoRef = useRef(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Handle video loading
  useEffect(() => {
    if (videoRef.current && videoSrc) {
      videoRef.current.playbackRate = 0.75; // Slow motion effect
    }
  }, [videoSrc]);

  // Calculate layer transforms
  const getLayerStyle = (intensity = 1) => {
    if (!enableParallax || prefersReducedMotion) {
      return {};
    }

    return {
      transform: `
        translate3d(
          ${parallaxValues.x * intensity}px, 
          ${parallaxValues.y * intensity}px, 
          0
        ) 
        scale(${1 + scrollProgress * 0.05 * intensity})
      `,
    };
  };

  return (
    <div className="hero__background" aria-hidden="true">
      {/* Base gradient layer */}
      <div 
        className="hero__bg-gradient"
        style={getLayerStyle(0.3)}
      />

      {/* Animated mesh gradient */}
      <div className="hero__bg-mesh" style={getLayerStyle(0.5)}>
        <div className="hero__mesh-blob hero__mesh-blob--1" />
        <div className="hero__mesh-blob hero__mesh-blob--2" />
        <div className="hero__mesh-blob hero__mesh-blob--3" />
        <div className="hero__mesh-blob hero__mesh-blob--4" />
      </div>

      {/* Aurora effect */}
      <div className="hero__bg-aurora" style={getLayerStyle(0.4)}>
        <div className="hero__aurora-wave hero__aurora-wave--1" />
        <div className="hero__aurora-wave hero__aurora-wave--2" />
        <div className="hero__aurora-wave hero__aurora-wave--3" />
      </div>

      {/* Video Background (Optional) */}
      {videoSrc && (
        <div className="hero__bg-video-wrapper">
          <video
            ref={videoRef}
            className={`hero__bg-video ${isVideoLoaded ? 'hero__bg-video--loaded' : ''}`}
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={() => setIsVideoLoaded(true)}
            style={getLayerStyle(0.2)}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Image Background (Optional) */}
      {imageSrc && !videoSrc && (
        <div 
          className="hero__bg-image"
          style={{
            backgroundImage: `url(${imageSrc})`,
            ...getLayerStyle(0.2),
          }}
        />
      )}

      {/* Geometric shapes */}
      <div className="hero__bg-shapes" style={getLayerStyle(0.6)}>
        <div className="hero__shape hero__shape--circle-1" />
        <div className="hero__shape hero__shape--circle-2" />
        <div className="hero__shape hero__shape--ring-1" />
        <div className="hero__shape hero__shape--ring-2" />
        <div className="hero__shape hero__shape--line-1" />
        <div className="hero__shape hero__shape--line-2" />
      </div>

      {/* Light rays */}
      <div className="hero__bg-rays" style={getLayerStyle(0.3)}>
        <div className="hero__ray hero__ray--1" />
        <div className="hero__ray hero__ray--2" />
        <div className="hero__ray hero__ray--3" />
      </div>

      {/* Grain texture overlay */}
      <div className="hero__bg-grain" />
    </div>
  );
};

export default HeroBackground;