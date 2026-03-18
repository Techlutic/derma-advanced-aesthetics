/**
 * TreatmentQuiz Component
 * =======================
 * Interactive multi-step quiz to find perfect treatment
 * 
 * Features:
 * - Multi-step interactive quiz
 * - Visual answer options with icons
 * - Animated progress bar
 * - Smooth step transitions
 * - Personalized recommendation
 * - Direct booking CTA
 * - Email capture option
 * - Save/share results
 * 
 * @component
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  useScrollAnimation,
  usePrefersReducedMotion,
} from '../../../hooks';
import {
  SectionTitle,
  ScrollReveal,
  MagneticButton,
  GlassCard,
} from '../../common';
import QuizStep from './QuizStep';
import QuizResult from './QuizResult';
import './TreatmentQuiz.css';

// Quiz questions data
const quizQuestions = [
  {
    id: 'concern',
    question: "What's your primary concern?",
    subtitle: 'Select the area you\'d most like to improve',
    type: 'single',
    options: [
      {
        id: 'wrinkles',
        label: 'Fine Lines & Wrinkles',
        description: 'Forehead lines, crow\'s feet, frown lines',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth="2"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" strokeLinecap="round"/>
            <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ),
      },
      {
        id: 'volume',
        label: 'Volume Loss',
        description: 'Hollow cheeks, thin lips, sunken areas',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'skin',
        label: 'Skin Quality',
        description: 'Texture, tone, pigmentation, dullness',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'contouring',
        label: 'Facial Contouring',
        description: 'Jawline, chin, cheekbones definition',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polygon points="12 2 2 7 12 12 22 7 12 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="2 17 12 22 22 17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="2 12 12 17 22 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'body',
        label: 'Body Concerns',
        description: 'Stubborn fat, loose skin, cellulite',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 20V10M12 20V4M6 20v-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'area',
    question: 'Which area would you like to focus on?',
    subtitle: 'Choose the specific area of concern',
    type: 'single',
    dependsOn: 'concern',
    optionsMap: {
      wrinkles: [
        { id: 'forehead', label: 'Forehead Lines', icon: '😊' },
        { id: 'frown', label: 'Frown Lines (11s)', icon: '😤' },
        { id: 'crows-feet', label: "Crow's Feet", icon: '👁️' },
        { id: 'bunny', label: 'Bunny Lines', icon: '🐰' },
        { id: 'multiple-face', label: 'Multiple Areas', icon: '✨' },
      ],
      volume: [
        { id: 'lips', label: 'Lips', icon: '💋' },
        { id: 'cheeks', label: 'Cheeks', icon: '😊' },
        { id: 'under-eyes', label: 'Under Eyes', icon: '👁️' },
        { id: 'temples', label: 'Temples', icon: '🧠' },
        { id: 'hands', label: 'Hands', icon: '🤚' },
      ],
      skin: [
        { id: 'texture', label: 'Texture & Pores', icon: '🔬' },
        { id: 'pigmentation', label: 'Pigmentation', icon: '🎨' },
        { id: 'dullness', label: 'Dullness', icon: '✨' },
        { id: 'acne-scars', label: 'Acne Scars', icon: '🩹' },
        { id: 'overall-skin', label: 'Overall Rejuvenation', icon: '🌟' },
      ],
      contouring: [
        { id: 'jawline', label: 'Jawline', icon: '💎' },
        { id: 'chin', label: 'Chin', icon: '👤' },
        { id: 'cheekbones', label: 'Cheekbones', icon: '✨' },
        { id: 'nose', label: 'Nose', icon: '👃' },
        { id: 'full-face', label: 'Full Face', icon: '😊' },
      ],
      body: [
        { id: 'double-chin', label: 'Double Chin', icon: '👤' },
        { id: 'stomach', label: 'Stomach', icon: '🎯' },
        { id: 'thighs', label: 'Thighs', icon: '🦵' },
        { id: 'arms', label: 'Arms', icon: '💪' },
        { id: 'love-handles', label: 'Love Handles', icon: '🎯' },
      ],
    },
  },
  {
    id: 'approach',
    question: "What's your preferred approach?",
    subtitle: 'Help us understand your comfort level',
    type: 'single',
    options: [
      {
        id: 'subtle',
        label: 'Subtle & Natural',
        description: 'Gradual improvements, no one will know',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10" strokeWidth="2"/>
            <path d="M12 16v-4M12 8h.01" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ),
      },
      {
        id: 'noticeable',
        label: 'Noticeable Change',
        description: 'Visible improvement, still natural',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="22 4 12 14.01 9 11.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'dramatic',
        label: 'Dramatic Transformation',
        description: "Significant change, I'm ready!",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'experience',
    question: 'Have you had aesthetic treatments before?',
    subtitle: 'This helps us tailor our recommendations',
    type: 'single',
    options: [
      {
        id: 'first-time',
        label: "No, this is my first time",
        description: "I'm new to aesthetic treatments",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" strokeWidth="2"/>
            <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ),
      },
      {
        id: 'some',
        label: "Yes, a few treatments",
        description: "I have some experience",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="2"/>
          </svg>
        ),
      },
      {
        id: 'regular',
        label: "Yes, I'm a regular",
        description: "I have treatments regularly",
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeWidth="2" fill="currentColor"/>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'budget',
    question: "What's your budget range?",
    subtitle: 'We have options for every budget',
    type: 'single',
    options: [
      {
        id: 'budget-low',
        label: 'Under £300',
        description: 'Great starter treatments',
        icon: '💷',
      },
      {
        id: 'budget-mid',
        label: '£300 - £600',
        description: 'Most popular range',
        icon: '💷💷',
      },
      {
        id: 'budget-high',
        label: '£600 - £1000',
        description: 'Premium treatments',
        icon: '💷💷💷',
      },
      {
        id: 'budget-premium',
        label: '£1000+',
        description: 'Comprehensive packages',
        icon: '💎',
      },
    ],
  },
];

// Treatment recommendations based on answers
const treatmentRecommendations = {
  'wrinkles-forehead-subtle': {
    treatment: 'Baby Botox',
    description: 'A lighter dose of anti-wrinkle injections for a subtle, natural smoothing of forehead lines.',
    price: 'From £195',
    benefits: ['Natural movement preserved', 'Subtle smoothing', 'Quick treatment'],
  },
  'wrinkles-forehead-noticeable': {
    treatment: 'Anti-Wrinkle Injections',
    description: 'Our signature anti-wrinkle treatment to smooth forehead lines and create a refreshed appearance.',
    price: 'From £250',
    benefits: ['Visible smoothing', '3-4 month results', '20 minute treatment'],
  },
  'volume-lips-subtle': {
    treatment: 'Lip Enhancement - Natural',
    description: 'Subtle lip enhancement using premium hyaluronic acid filler for naturally fuller lips.',
    price: 'From £275',
    benefits: ['Natural result', 'Hydration boost', 'Subtle volume'],
  },
  'volume-lips-noticeable': {
    treatment: 'Lip Enhancement - Full',
    description: 'Create beautifully balanced, fuller lips with our premium filler treatment.',
    price: 'From £350',
    benefits: ['Fuller lips', 'Improved shape', '12-18 month results'],
  },
  'skin-texture-subtle': {
    treatment: 'HydraFacial',
    description: 'Deep cleansing and hydrating treatment for instantly refreshed, glowing skin.',
    price: 'From £125',
    benefits: ['No downtime', 'Instant glow', 'Deep cleansing'],
  },
  'skin-overall-skin-noticeable': {
    treatment: 'Profhilo',
    description: 'Revolutionary bio-remodelling treatment to improve skin quality from within.',
    price: 'From £295',
    benefits: ['Skin tightening', 'Hydration', 'Natural collagen boost'],
  },
  'default': {
    treatment: 'Personalised Consultation',
    description: 'Based on your unique concerns, we recommend a complimentary consultation to create your perfect treatment plan.',
    price: 'Free',
    benefits: ['Expert assessment', 'Bespoke plan', 'No obligation'],
  },
};

const TreatmentQuiz = ({
  id = 'quiz',
  className = '',
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const prefersReducedMotion = usePrefersReducedMotion();

  const totalSteps = quizQuestions.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // Get current question
  const currentQuestion = quizQuestions[currentStep];

  // Get options for current question (handles dependent questions)
  const getCurrentOptions = useCallback(() => {
    if (currentQuestion?.optionsMap) {
      const dependentAnswer = answers[currentQuestion.dependsOn];
      return currentQuestion.optionsMap[dependentAnswer] || [];
    }
    return currentQuestion?.options || [];
  }, [currentQuestion, answers]);

  // Handle answer selection
  const handleAnswer = (optionId) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));

    // Auto-advance after selection
    setTimeout(() => {
      if (currentStep < totalSteps - 1) {
        goToNext();
      } else {
        completeQuiz();
      }
    }, 300);
  };

  // Navigate to next step
  const goToNext = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1));
      setIsAnimating(false);
    }, prefersReducedMotion ? 0 : 300);
  };

  // Navigate to previous step
  const goToPrev = () => {
    if (isAnimating || currentStep === 0) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.max(prev - 1, 0));
      setIsAnimating(false);
    }, prefersReducedMotion ? 0 : 300);
  };

  // Complete the quiz
  const completeQuiz = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsComplete(true);
      setIsAnimating(false);
    }, prefersReducedMotion ? 0 : 300);
  };

  // Reset quiz
  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsComplete(false);
    setEmail('');
    setEmailSubmitted(false);
  };

  // Get recommendation based on answers
  const getRecommendation = useCallback(() => {
    const key = `${answers.concern}-${answers.area}-${answers.approach}`;
    return treatmentRecommendations[key] || treatmentRecommendations.default;
  }, [answers]);

  // Handle email submission
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // In a real app, this would send to an API
      console.log('Email submitted:', email, 'Answers:', answers);
      setEmailSubmitted(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`quiz-section section ${isVisible ? 'quiz-section--visible' : ''} ${className}`}
    >
      <div className="container">
        {/* Section Header */}
        <SectionTitle
          eyebrow="Treatment Finder"
          title="Find Your Perfect Treatment"
          subtitle="Answer a few quick questions and we'll recommend the best treatments tailored to your unique needs and goals."
          align="center"
          size="lg"
          animated={isVisible}
        />

        {/* Quiz Container */}
        <div className="quiz-section__container">
          <GlassCard 
            className="quiz-section__card"
            variant="solid"
            padding="none"
            borderGradient
          >
            {!isComplete ? (
              <>
                {/* Progress Bar */}
                <div className="quiz-section__progress">
                  <div className="quiz-section__progress-bar">
                    <div 
                      className="quiz-section__progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="quiz-section__progress-text">
                    <span>Question {currentStep + 1} of {totalSteps}</span>
                    <span>{Math.round(progress)}% Complete</span>
                  </div>
                </div>

                {/* Quiz Step */}
                <div className={`quiz-section__step ${isAnimating ? 'quiz-section__step--animating' : ''}`}>
                  <QuizStep
                    question={currentQuestion}
                    options={getCurrentOptions()}
                    selectedAnswer={answers[currentQuestion?.id]}
                    onSelect={handleAnswer}
                    stepNumber={currentStep + 1}
                  />
                </div>

                {/* Navigation */}
                <div className="quiz-section__navigation">
                  <button
                    className="quiz-section__nav-btn quiz-section__nav-btn--prev"
                    onClick={goToPrev}
                    disabled={currentStep === 0}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Back
                  </button>

                  <div className="quiz-section__step-dots">
                    {quizQuestions.map((_, index) => (
                      <span
                        key={index}
                        className={`quiz-section__step-dot ${index === currentStep ? 'quiz-section__step-dot--active' : ''} ${index < currentStep ? 'quiz-section__step-dot--completed' : ''}`}
                      />
                    ))}
                  </div>

                  {answers[currentQuestion?.id] && currentStep < totalSteps - 1 && (
                    <button
                      className="quiz-section__nav-btn quiz-section__nav-btn--next"
                      onClick={goToNext}
                    >
                      Next
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  )}

                  {answers[currentQuestion?.id] && currentStep === totalSteps - 1 && (
                    <button
                      className="quiz-section__nav-btn quiz-section__nav-btn--finish"
                      onClick={completeQuiz}
                    >
                      See Results
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <QuizResult
                recommendation={getRecommendation()}
                answers={answers}
                email={email}
                setEmail={setEmail}
                emailSubmitted={emailSubmitted}
                onEmailSubmit={handleEmailSubmit}
                onReset={resetQuiz}
              />
            )}
          </GlassCard>

          {/* Side Info */}
          <div className="quiz-section__info">
            <ScrollReveal animation="fadeLeft" delay={200}>
              <div className="quiz-section__info-card">
                <div className="quiz-section__info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                    <path d="M12 16v-4M12 8h.01" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <h4>Why take this quiz?</h4>
                <ul>
                  <li>Get personalised recommendations</li>
                  <li>Discover treatments you didn't know existed</li>
                  <li>Save time during your consultation</li>
                  <li>Receive a special offer on your first treatment</li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fadeLeft" delay={300}>
              <div className="quiz-section__info-card quiz-section__info-card--testimonial">
                <div className="quiz-section__testimonial-quote">
                  "The quiz helped me find exactly what I needed. I was nervous about my first treatment, but the recommendation was perfect!"
                </div>
                <div className="quiz-section__testimonial-author">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop" alt="Client" />
                  <div>
                    <span className="quiz-section__testimonial-name">Sarah M.</span>
                    <span className="quiz-section__testimonial-treatment">Lip Enhancement</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Background */}
      <div className="quiz-section__bg" aria-hidden="true">
        <div className="quiz-section__bg-shape quiz-section__bg-shape--1" />
        <div className="quiz-section__bg-shape quiz-section__bg-shape--2" />
      </div>
    </section>
  );
};

export default TreatmentQuiz;