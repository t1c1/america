import React, { useState, useEffect, useMemo } from 'react';
import type { USATakeoverProps } from './types';
import {
  InitialBurst,
  FireworksDisplay,
  FlagFormation,
  StarsAndStripesWave,
  EagleAnimation,
  LibertyBell,
  GrandFinale,
} from './animations';
import { PATRIOTIC_QUOTES, getRandomQuote } from './quotes';
import './styles.css';

/**
 * Full-screen patriotic USA takeover component.
 * America 250 Edition - Celebrating 1776-2026
 *
 * Features:
 * - 6-stage choreographed animation sequence
 * - 1776-2026 anniversary badge
 * - Rotating patriotic quotes
 * - WCAG 2.1 AA accessible
 * - Reduced motion support
 */
export const USATakeover: React.FC<USATakeoverProps> = ({
  stage,
  onClose,
  timeRemaining,
  showAnniversary = true,
  quote: customQuote,
  reducedMotion = false,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  // Memoize star field positions
  const starField = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
    })),
    []
  );

  // Rotate quotes every 3 seconds during stages 4-6
  useEffect(() => {
    if (stage < 4 || customQuote) return;

    const interval = setInterval(() => {
      setCurrentQuoteIndex(prev => (prev + 1) % PATRIOTIC_QUOTES.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [stage, customQuote]);

  const currentQuote = customQuote
    ? { text: customQuote, author: '' }
    : PATRIOTIC_QUOTES[currentQuoteIndex];

  // Get stage-appropriate messages - America 250 Edition
  const getHeading1 = () => {
    if (stage < 3) return 'MADE IN';
    if (stage < 5) return '250 YEARS';
    return 'GOD BLESS';
  };

  const getHeading2 = () => {
    if (stage < 3) return 'AMERICA';
    if (stage < 5) return 'STRONG';
    return 'AMERICA';
  };

  return (
    <div
      className={`usa-takeover ${reducedMotion ? 'usa-reduced-motion' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="America 250 patriotic celebration - press Escape to close"
    >
      {/* Multi-layer background */}
      <div className="usa-takeover-bg">
        {/* Base gradient */}
        <div className="usa-takeover-gradient" />

        {/* Animated stripes overlay */}
        <div className="usa-takeover-stripes">
          {Array.from({ length: 13 }, (_, i) => (
            <div
              key={`bg-stripe-${i}`}
              className="usa-stripe"
              style={{
                top: `${i * 7.7}%`,
                backgroundColor: i % 2 === 0 ? '#FF0000' : '#FFFFFF',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>

        {/* Star field - optimized with memoization */}
        {stage >= 2 && (
          <div className="usa-star-field">
            {starField.map((star) => (
              <div
                key={`star-field-${star.id}`}
                className="usa-twinkle-star"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  animationDelay: `${star.delay}s`,
                }}
              >
                ✨
              </div>
            ))}
          </div>
        )}
      </div>

      {/* America 250 Anniversary Badge */}
      {showAnniversary && stage >= 2 && (
        <div className="usa-250-badge" aria-label="America 250 - 1776 to 2026">
          <div className="usa-250-badge-inner">
            <span className="usa-250-years">★ 1776 — 2026 ★</span>
            <span className="usa-250-number">250</span>
            <span className="usa-250-label">YEARS OF FREEDOM</span>
          </div>
        </div>
      )}

      {/* UI Controls */}
      <div className="usa-controls">
        <div className="usa-timer">
          <span className="usa-timer-text">{timeRemaining}s</span>
        </div>
        <button
          onClick={onClose}
          className="usa-close-btn"
          aria-label="Close celebration (or press Escape)"
        >
          <svg className="usa-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Sound toggle */}
      <div className="usa-sound-control">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="usa-sound-btn"
          aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          aria-pressed={soundEnabled}
        >
          <span style={{ fontSize: '1.5rem' }}>{soundEnabled ? '🔊' : '🔇'}</span>
        </button>
        {soundEnabled && stage >= 2 && (
          <div className="usa-sound-ping" aria-hidden="true" />
        )}
      </div>

      {/* Animation Stages */}
      {stage >= 0 && (
        <>
          <InitialBurst />
          <div className="usa-shockwave-container">
            <div className="usa-shockwave" />
          </div>
        </>
      )}

      {stage >= 1 && <FireworksDisplay />}

      {stage >= 2 && (
        <div className="usa-flag-container">
          <div className="usa-flag-glow">
            <FlagFormation />
          </div>
        </div>
      )}

      {stage >= 3 && <StarsAndStripesWave />}
      {stage >= 4 && <EagleAnimation />}

      {stage >= 5 && (
        <div className="usa-bell-container">
          <LibertyBell />
          {Array.from({ length: 3 }, (_, i) => (
            <div
              key={`sound-wave-${i}`}
              className="usa-sound-wave"
              style={{ animationDelay: `${i * 0.3}s` }}
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      {stage >= 6 && <GrandFinale />}

      {/* Central message */}
      <div className="usa-message-container">
        <div className="usa-message">
          <h1 className="usa-heading-1">
            {getHeading1()}
          </h1>
          <h2 className="usa-heading-2">
            {getHeading2()}
          </h2>
          {stage >= 4 && (
            <div className="usa-subtext">
              <p className="usa-tagline">
                🦅 Land of the Free, Home of the Brave 🦅
              </p>
              {stage >= 5 && currentQuote && (
                <p className="usa-quote">
                  "{currentQuote.text}"
                  {currentQuote.author && (
                    <span className="usa-quote-author"> — {currentQuote.author}</span>
                  )}
                </p>
              )}
              {stage >= 6 && (
                <p className="usa-united">
                  ⭐ UNITED WE STAND ⭐
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default USATakeover;
