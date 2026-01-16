/**
 * Type definitions for react-usa-takeover
 * America 250 Edition (1776-2026)
 */

export interface USFlagWithFireworksProps {
  /** Additional CSS classes for the flag trigger */
  className?: string;
  /** Total animation duration in milliseconds (default: 13000) */
  duration?: number;
  /** Callback when takeover opens */
  onOpen?: () => void;
  /** Callback when takeover closes */
  onClose?: () => void;
  /** Callback when animation completes (before auto-close) */
  onComplete?: () => void;
  /** Show the 1776-2026 anniversary badge (default: true) */
  showAnniversary?: boolean;
  /** Custom quote to display, or uses random patriotic quote if not set */
  quote?: string;
  /** Force reduced motion mode regardless of system preference */
  reducedMotion?: boolean;
}

export interface USATakeoverProps {
  /** Current animation stage (0-6) */
  stage: number;
  /** Handler to close the takeover */
  onClose: () => void;
  /** Time remaining in seconds */
  timeRemaining: number;
  /** Show the 1776-2026 anniversary badge */
  showAnniversary?: boolean;
  /** Custom quote to display */
  quote?: string;
  /** Reduced motion mode */
  reducedMotion?: boolean;
}

export interface AnimationProps {
  /** Reduced motion mode - simplifies or disables animations */
  reducedMotion?: boolean;
}
