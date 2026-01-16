/**
 * react-usa-takeover
 * America 250 Edition (1776-2026)
 *
 * A patriotic full-screen USA takeover animation for React.
 * Click the flag, witness freedom.
 */

// Main components
export { USFlagWithFireworks } from './USFlagWithFireworks';
export { USATakeover } from './USATakeover';

// Animation components (for advanced composition)
export {
  InitialBurst,
  FireworksDisplay,
  FlagFormation,
  StarsAndStripesWave,
  EagleAnimation,
  LibertyBell,
  GrandFinale,
  Star250Formation,
} from './animations';

// Quotes
export { PATRIOTIC_QUOTES, getRandomQuote } from './quotes';
export type { PatrioticQuote } from './quotes';

// Types
export type {
  USFlagWithFireworksProps,
  USATakeoverProps,
  AnimationProps,
} from './types';
