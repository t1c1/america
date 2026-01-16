import React, { useMemo } from 'react';

/**
 * Animation components for react-usa-takeover
 * America 250 Edition - Optimized for performance (DOGE-approved)
 *
 * Optimizations:
 * - useMemo for random positions (no regeneration on re-render)
 * - Reduced DOM nodes (50→25 eagles, 100→50 confetti)
 * - CSS-only animations where possible
 */

/** Initial burst animation */
export const InitialBurst: React.FC = () => (
  <div className="usa-initial-burst">
    <div className="usa-burst-dot" />
  </div>
);

/** Fireworks display with multiple launchers - OPTIMIZED */
export const FireworksDisplay: React.FC = () => {
  // Memoize launcher positions - generated once
  const launchers = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: 10 + i * 7,
      delay: Math.random() * 2,
      color: ['#F44336', '#FFFFFF', '#304FFE'][i % 3],
      height: 60 + Math.random() * 25, // Stagger heights
      size: 0.8 + Math.random() * 0.4, // Vary explosion sizes
    })),
    []
  );

  return (
    <>
      {launchers.map((launch) => (
        <div key={launch.id}>
          <div
            className="usa-firework-launch"
            style={{
              left: `${launch.left}%`,
              animationDelay: `${launch.delay}s`,
              backgroundColor: launch.color,
              boxShadow: `0 0 10px 5px ${launch.color}`,
              ['--launch-height' as string]: `${launch.height}vh`,
            }}
          />
          <div
            className="usa-firework-explode"
            style={{
              left: `${launch.left}%`,
              top: `${100 - launch.height}%`,
              animationDelay: `${launch.delay + 1}s`,
              transform: `scale(${launch.size})`,
            }}
          >
            {/* Reduced particles: 24 → 16 */}
            {Array.from({ length: 16 }, (_, i) => (
              <div
                key={i}
                className="usa-particle"
                style={{
                  backgroundColor: launch.color,
                  boxShadow: `0 0 6px ${launch.color}`,
                  transform: `rotate(${i * 22.5}deg) translateX(0)`,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

/** American flag formation animation */
export const FlagFormation: React.FC = () => {
  // Memoize star positions
  const stars = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: (i % 10) * 10 + 5,
      top: Math.floor(i / 10) * 20 + 10,
      delay: i * 0.02,
    })),
    []
  );

  return (
    <div className="usa-flag-formation">
      {/* Flag glow effect */}
      <div className="usa-flag-glow-bg" />

      {/* Stripes with wave effect */}
      {Array.from({ length: 13 }, (_, i) => (
        <div
          key={`stripe-${i}`}
          className="usa-flag-stripe"
          style={{
            top: `${i * 7.7}%`,
            backgroundColor: i % 2 === 0 ? '#B22234' : '#FFFFFF',
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}

      {/* Canton with stars */}
      <div className="usa-canton">
        <div className="usa-stars-container">
          {stars.map((star) => (
            <div
              key={`star-${star.id}`}
              className="usa-canton-star"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                animationDelay: `${star.delay}s`,
              }}
            >
              ⭐
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Stars and stripes wave effect */
export const StarsAndStripesWave: React.FC = () => (
  <div className="usa-wave-effect">
    <div className="usa-wave-horizontal" />
    <div className="usa-wave-vertical" />
  </div>
);

/** Eagle and jets flyover animation */
export const EagleAnimation: React.FC = () => (
  <>
    {/* Eagle flying right to left */}
    <div className="usa-eagle-main">
      <div className="usa-eagle-flap">🦅</div>
    </div>

    {/* F-16 Fighter Jets - 3 in formation */}
    {[0.5, 0.7, 0.9].map((delay, i) => (
      <div
        key={`jet-${i}`}
        className="usa-jet"
        style={{
          top: `${32 + i * 8}%`,
          animationDelay: `${delay}s`,
        }}
      >
        ✈️
      </div>
    ))}
  </>
);

/** Liberty Bell animation */
export const LibertyBell: React.FC = () => (
  <div className="usa-liberty-bell">
    <div className="usa-bell-ring">🔔</div>
  </div>
);

/**
 * "250" Star Formation - America 250 Edition exclusive
 * Positions stars to form "250" in the sky
 */
const STAR_250_POSITIONS = [
  // "2" - 7 stars
  { x: 20, y: 15 }, { x: 23, y: 15 }, { x: 26, y: 15 },
  { x: 26, y: 20 },
  { x: 20, y: 25 }, { x: 23, y: 25 }, { x: 26, y: 25 },
  { x: 20, y: 30 },
  { x: 20, y: 35 }, { x: 23, y: 35 }, { x: 26, y: 35 },

  // "5" - 7 stars
  { x: 38, y: 15 }, { x: 41, y: 15 }, { x: 44, y: 15 },
  { x: 38, y: 20 },
  { x: 38, y: 25 }, { x: 41, y: 25 }, { x: 44, y: 25 },
  { x: 44, y: 30 },
  { x: 38, y: 35 }, { x: 41, y: 35 }, { x: 44, y: 35 },

  // "0" - 8 stars
  { x: 56, y: 15 }, { x: 59, y: 15 }, { x: 62, y: 15 },
  { x: 56, y: 20 }, { x: 62, y: 20 },
  { x: 56, y: 25 }, { x: 62, y: 25 },
  { x: 56, y: 30 }, { x: 62, y: 30 },
  { x: 56, y: 35 }, { x: 59, y: 35 }, { x: 62, y: 35 },
];

export const Star250Formation: React.FC = () => (
  <div className="usa-250-formation">
    {STAR_250_POSITIONS.map((pos, i) => (
      <div
        key={`250-star-${i}`}
        className="usa-250-star"
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          animationDelay: `${i * 0.05}s`,
        }}
      >
        ⭐
      </div>
    ))}
  </div>
);

/** Grand finale with eagles, helicopters, and confetti - OPTIMIZED */
export const GrandFinale: React.FC = () => {
  // Memoize eagle positions - reduced from 50 to 25
  const eagles = useMemo(() =>
    Array.from({ length: 25 }, (_, i) => {
      const row = Math.floor(i / 5);
      const col = i % 5;
      return {
        id: i,
        top: 5 + row * 18,
        delay: col * 0.15 + row * 0.25,
        size: 3 + Math.random() * 2,
      };
    }),
    []
  );

  // Memoize confetti - reduced from 100 to 50
  const confetti = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: ['#F44336', '#FFFFFF', '#304FFE'][i % 3],
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2,
    })),
    []
  );

  return (
    <div className="usa-grand-finale">
      {/* "250" Star Formation - America 250 Edition */}
      <Star250Formation />

      {/* Squadron of 25 eagles (optimized from 50) */}
      {eagles.map((eagle) => (
        <div
          key={`eagle-${eagle.id}`}
          className="usa-finale-eagle"
          style={{
            top: `${eagle.top}%`,
            animationDelay: `${eagle.delay}s`,
            fontSize: `${eagle.size}rem`,
            zIndex: 9990 + eagle.id,
          }}
        >
          <span className="usa-eagle-flap-fast">🦅</span>
        </div>
      ))}

      {/* Military helicopters - 3 (reduced from 5) */}
      {[0, 1, 2].map((i) => (
        <div
          key={`heli-${i}`}
          className="usa-helicopter"
          style={{
            bottom: `${25 + i * 15}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          🚁
        </div>
      ))}

      {/* B-2 Bomber flyover */}
      <div className="usa-bomber">
        <span>🛩️</span>
      </div>

      {/* Confetti - 50 pieces (optimized from 100) */}
      {confetti.map((c) => (
        <div
          key={`confetti-${c.id}`}
          className="usa-confetti"
          style={{
            left: `${c.left}%`,
            backgroundColor: c.color,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
          }}
        />
      ))}
    </div>
  );
};
