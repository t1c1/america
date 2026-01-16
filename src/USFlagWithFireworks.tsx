import React, { useState, useEffect, useCallback } from 'react';
import { USATakeover } from './USATakeover';
import type { USFlagWithFireworksProps } from './types';

/**
 * A clickable US flag that triggers a full-screen patriotic takeover animation.
 * America 250 Edition - Celebrating 1776-2026
 *
 * @example
 * ```tsx
 * <USFlagWithFireworks />
 * ```
 */
export const USFlagWithFireworks: React.FC<USFlagWithFireworksProps> = ({
  className = '',
  duration = 13000,
  onOpen,
  onClose: onCloseProp,
  onComplete,
  showAnniversary = true,
  quote,
  reducedMotion = false,
}) => {
  const [showTakeover, setShowTakeover] = useState(false);
  const [stage, setStage] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(Math.floor(duration / 1000));

  const handleFlagClick = useCallback(() => {
    setShowTakeover(true);
    setStage(0);
    setTimeRemaining(Math.floor(duration / 1000));
    onOpen?.();
  }, [duration, onOpen]);

  const handleClose = useCallback(() => {
    setShowTakeover(false);
    setStage(0);
    onCloseProp?.();
  }, [onCloseProp]);

  useEffect(() => {
    if (!showTakeover) return;

    // Fire onComplete just before auto-close
    const completeTimer = setTimeout(() => {
      onComplete?.();
    }, duration - 500);

    // Auto-close after duration
    const closeTimer = setTimeout(handleClose, duration);

    // Update countdown
    const countdownInterval = setInterval(() => {
      setTimeRemaining(prev => (prev <= 0 ? 0 : prev - 1));
    }, 1000);

    // Stage progression (scaled to duration)
    const scale = duration / 13000;
    const stageTimers = [
      setTimeout(() => setStage(1), 500 * scale),
      setTimeout(() => setStage(2), 2000 * scale),
      setTimeout(() => setStage(3), 4000 * scale),
      setTimeout(() => setStage(4), 6000 * scale),
      setTimeout(() => setStage(5), 8000 * scale),
      setTimeout(() => setStage(6), 10000 * scale),
    ];

    return () => {
      clearTimeout(completeTimer);
      clearTimeout(closeTimer);
      clearInterval(countdownInterval);
      stageTimers.forEach(timer => clearTimeout(timer));
    };
  }, [showTakeover, duration, handleClose, onComplete]);

  // Keyboard support - ESC to close
  useEffect(() => {
    if (!showTakeover) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showTakeover, handleClose]);

  return (
    <>
      <button
        onClick={handleFlagClick}
        className={`usa-flag-trigger ${className}`}
        style={{
          marginLeft: '0.5rem',
          display: 'inline-block',
          cursor: 'pointer',
          verticalAlign: 'middle',
          transition: 'transform 0.2s',
          background: 'none',
          border: 'none',
          padding: 0,
          fontSize: 'inherit',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        title="Click for a patriotic surprise! 🇺🇸 America 250"
        aria-label="Trigger patriotic America 250 celebration"
      >
        <span style={{ fontSize: '1.125rem' }}>🇺🇸</span>
      </button>

      {showTakeover && (
        <USATakeover
          stage={stage}
          onClose={handleClose}
          timeRemaining={timeRemaining}
          showAnniversary={showAnniversary}
          quote={quote}
          reducedMotion={reducedMotion}
        />
      )}
    </>
  );
};

export default USFlagWithFireworks;
