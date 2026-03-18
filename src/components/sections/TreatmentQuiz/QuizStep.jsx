/**
 * QuizStep Component
 * ==================
 * Individual quiz step with animated options
 * 
 * @component
 */

import React from 'react';
import { usePrefersReducedMotion } from '../../../hooks';
import './QuizStep.css';

const QuizStep = ({
  question,
  options,
  selectedAnswer,
  onSelect,
  stepNumber,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (!question) return null;

  return (
    <div className="quiz-step">
      {/* Question */}
      <div className="quiz-step__header">
        <h3 className="quiz-step__question">{question.question}</h3>
        {question.subtitle && (
          <p className="quiz-step__subtitle">{question.subtitle}</p>
        )}
      </div>

      {/* Options */}
      <div className={`quiz-step__options quiz-step__options--${options.length <= 3 ? 'few' : 'many'}`}>
        {options.map((option, index) => (
          <button
            key={option.id}
            className={`quiz-step__option ${selectedAnswer === option.id ? 'quiz-step__option--selected' : ''}`}
            onClick={() => onSelect(option.id)}
            style={{ 
              '--option-index': index,
              animationDelay: prefersReducedMotion ? '0ms' : `${index * 50}ms` 
            }}
          >
            {/* Icon */}
            <div className="quiz-step__option-icon">
              {typeof option.icon === 'string' ? (
                <span className="quiz-step__option-emoji">{option.icon}</span>
              ) : (
                option.icon
              )}
            </div>

            {/* Content */}
            <div className="quiz-step__option-content">
              <span className="quiz-step__option-label">{option.label}</span>
              {option.description && (
                <span className="quiz-step__option-description">{option.description}</span>
              )}
            </div>

            {/* Selected Indicator */}
            <div className="quiz-step__option-check">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 6L9 17l-5-5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizStep;