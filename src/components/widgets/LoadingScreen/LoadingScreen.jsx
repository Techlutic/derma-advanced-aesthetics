/**
 * LoadingScreen Component
 * =======================
 * Premium loading screen for initial page load
 */

import React, { useState, useEffect, useRef } from 'react';
import './LoadingScreen.css';

const STORAGE_KEY = 'derma_has_visited';

const LoadingScreen = ({
  minDuration = 2000,
  firstVisitOnly = false,
  onComplete = null,
  showProgress = true,
  tagline = 'Where Science Meets Beauty',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Use refs to track mounted state and timers
  const isMounted = useRef(true);
  const progressIntervalRef = useRef(null);
  const minTimerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const completeTimerRef = useRef(null);

  // Check if should show (only on mount)
  const shouldShowRef = useRef(() => {
    if (!firstVisitOnly) return true;
    const hasVisited = sessionStorage.getItem(STORAGE_KEY);
    if (hasVisited) return false;
    sessionStorage.setItem(STORAGE_KEY, 'true');
    return true;
  });

  // Cleanup function
  const cleanup = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    if (minTimerRef.current) {
      clearTimeout(minTimerRef.current);
      minTimerRef.current = null;
    }
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (completeTimerRef.current) {
      clearTimeout(completeTimerRef.current);
      completeTimerRef.current = null;
    }
  };

  // Force unlock scroll
  const unlockScroll = () => {
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.height = '';
    document.body.classList.remove('is-loading', 'locked', 'locked-scroll');
  };

  useEffect(() => {
    isMounted.current = true;
    
    // Check if we should show the loading screen
    if (!shouldShowRef.current()) {
      unlockScroll();
      setIsVisible(false);
      if (onComplete) {
        onComplete();
      }
      return;
    }

    // Lock scroll during loading
    document.body.classList.add('is-loading');
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      unlockScroll();
      setIsVisible(false);
      if (onComplete) {
        onComplete();
      }
      return;
    }

    // Progress animation
    progressIntervalRef.current = setInterval(() => {
      if (isMounted.current) {
        setProgress((prev) => {
          const increment = Math.random() * 15;
          return Math.min(prev + increment, 95);
        });
      }
    }, 200);

    // Minimum duration timer
    minTimerRef.current = setTimeout(() => {
      if (!isMounted.current) return;
      
      // Clear progress interval
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      
      // Set progress to 100%
      setProgress(100);

      // Start exit animation
      exitTimerRef.current = setTimeout(() => {
        if (!isMounted.current) return;
        setIsExiting(true);

        // Complete and cleanup
        completeTimerRef.current = setTimeout(() => {
          if (!isMounted.current) return;
          
          unlockScroll();
          setIsVisible(false);
          
          if (onComplete) {
            onComplete();
          }
        }, 600);
      }, 300);
    }, minDuration);

    // Cleanup on unmount
    return () => {
      isMounted.current = false;
      cleanup();
      unlockScroll();
    };
  }, []); // Empty dependency array - only run once on mount

  // Safety: Always unlock scroll on unmount
  useEffect(() => {
    return () => {
      unlockScroll();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`loading-screen ${isExiting ? 'loading-screen--exiting' : ''}`}>
      {/* Background */}
      <div className="loading-screen__bg">
        <div className="loading-screen__gradient" />
        <div className="loading-screen__particles">
          {[...Array(15)].map((_, i) => (
            <span
              key={i}
              className="loading-screen__particle"
              style={{
                '--particle-x': `${Math.random() * 100}%`,
                '--particle-y': `${Math.random() * 100}%`,
                '--particle-delay': `${Math.random() * 2}s`,
                '--particle-duration': `${3 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="loading-screen__content">
        {/* Logo */}
        <div className="loading-screen__logo">
          <div className="loading-screen__logo-mark">
            <span className="loading-screen__logo-letter">D</span>
            <div className="loading-screen__logo-ring" />
          </div>
          <h1 className="loading-screen__logo-text">
            <span>Derma</span>
            <span>Advanced</span>
            <span>Aesthetics</span>
          </h1>
        </div>

        {/* Tagline */}
        <p className="loading-screen__tagline">{tagline}</p>

        {/* Progress */}
        {showProgress && (
          <div className="loading-screen__progress">
            <div className="loading-screen__progress-track">
              <div
                className="loading-screen__progress-bar"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="loading-screen__progress-text">
              {Math.round(progress)}%
            </span>
          </div>
        )}

        {/* Loading dots */}
        <div className="loading-screen__dots">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;