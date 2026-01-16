import React, { useState } from 'react';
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
import './styles.css';

/**
 * Full-screen patriotic USA takeover component.
 * Displays a choreographed animation sequence.
 */
export const USATakeover: React.FC<USATakeoverProps> = ({
  stage,
  onClose,
  timeRemaining,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(false);

  return (
    <div className="usa-takeover">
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

        {/* Star field */}
        {stage >= 2 && (
          <div className="usa-star-field">
            {Array.from({ length: 100 }, (_, i) => (
              <div
                key={`star-field-${i}`}
                className="usa-twinkle-star"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              >
                ✨
              </div>
            ))}
          </div>
        )}
      </div>

      {/* UI Controls */}
      <div className="usa-controls">
        <div className="usa-timer">
          <span className="usa-timer-text">{timeRemaining}s</span>
        </div>
        <button
          onClick={onClose}
          className="usa-close-btn"
          aria-label="Close takeover"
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
          aria-label="Toggle sound"
        >
          <span style={{ fontSize: '1.5rem' }}>{soundEnabled ? '🔊' : '🔇'}</span>
        </button>
        {soundEnabled && stage >= 2 && (
          <div className="usa-sound-ping" />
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
            />
          ))}
        </div>
      )}

      {stage >= 6 && <GrandFinale />}

      {/* Central message */}
      <div className="usa-message-container">
        <div className="usa-message">
          <h1 className="usa-heading-1">
            {stage < 3 ? 'MADE IN' : stage < 5 ? 'PROUDLY' : 'GOD BLESS'}
          </h1>
          <h2 className="usa-heading-2">
            {stage < 3 ? 'AMERICA' : stage < 5 ? 'AMERICAN' : 'AMERICA'}
          </h2>
          {stage >= 4 && (
            <div className="usa-subtext">
              <p className="usa-tagline">
                🦅 Land of the Free, Home of the Brave 🦅
              </p>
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
