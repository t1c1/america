import React from 'react';

/** Initial burst animation */
export const InitialBurst: React.FC = () => (
  <div className="usa-initial-burst">
    <div className="usa-burst-dot" />
  </div>
);

/** Fireworks display with multiple launchers */
export const FireworksDisplay: React.FC = () => {
  const launchers = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: 10 + i * 7,
    delay: Math.random() * 2,
    color: ['#F44336', '#FFFFFF', '#304FFE'][i % 3],
  }));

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
            }}
          />
          <div
            className="usa-firework-explode"
            style={{
              left: `${launch.left}%`,
              animationDelay: `${launch.delay + 1}s`,
            }}
          >
            {Array.from({ length: 24 }, (_, i) => (
              <div
                key={i}
                className="usa-particle"
                style={{
                  backgroundColor: launch.color,
                  boxShadow: `0 0 6px ${launch.color}`,
                  transform: `rotate(${i * 15}deg) translateX(0)`,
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
export const FlagFormation: React.FC = () => (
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
        {Array.from({ length: 50 }, (_, i) => (
          <div
            key={`star-${i}`}
            className="usa-canton-star"
            style={{
              left: `${(i % 10) * 10 + 5}%`,
              top: `${Math.floor(i / 10) * 20 + 10}%`,
              animationDelay: `${i * 0.02}s`,
            }}
          >
            ⭐
          </div>
        ))}
      </div>
    </div>
  </div>
);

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

    {/* F-16 Fighter Jets */}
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

/** Grand finale with eagles, helicopters, and confetti */
export const GrandFinale: React.FC = () => (
  <div className="usa-grand-finale">
    {/* Squadron of 50 eagles */}
    {Array.from({ length: 50 }, (_, i) => {
      const row = Math.floor(i / 10);
      const col = i % 10;
      const topPosition = 5 + row * 15;
      const delay = col * 0.1 + row * 0.2;
      const size = 4 + Math.random() * 2;

      return (
        <div
          key={`eagle-${i}`}
          className="usa-finale-eagle"
          style={{
            top: `${topPosition}%`,
            animationDelay: `${delay}s`,
            fontSize: `${size}rem`,
            zIndex: 9990 + i,
          }}
        >
          <span className="usa-eagle-flap-fast">🦅</span>
        </div>
      );
    })}

    {/* Military helicopters */}
    {Array.from({ length: 5 }, (_, i) => (
      <div
        key={`heli-${i}`}
        className="usa-helicopter"
        style={{
          bottom: `${20 + i * 10}%`,
          animationDelay: `${i * 0.3}s`,
        }}
      >
        🚁
      </div>
    ))}

    {/* B-2 Bomber flyover */}
    <div className="usa-bomber">
      <span>🛩️</span>
    </div>

    {/* Confetti */}
    {Array.from({ length: 100 }, (_, i) => (
      <div
        key={`confetti-${i}`}
        className="usa-confetti"
        style={{
          left: `${Math.random() * 100}%`,
          backgroundColor: ['#F44336', '#FFFFFF', '#304FFE'][i % 3],
          animationDelay: `${Math.random() * 3}s`,
          animationDuration: `${3 + Math.random() * 2}s`,
        }}
      />
    ))}
  </div>
);
