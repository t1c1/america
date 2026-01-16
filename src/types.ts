export interface USFlagWithFireworksProps {
  /** Additional CSS classes for the flag trigger */
  className?: string;
  /** Total animation duration in milliseconds (default: 13000) */
  duration?: number;
  /** Callback when takeover opens */
  onOpen?: () => void;
  /** Callback when takeover closes */
  onClose?: () => void;
}

export interface USATakeoverProps {
  /** Current animation stage (0-6) */
  stage: number;
  /** Handler to close the takeover */
  onClose: () => void;
  /** Time remaining in seconds */
  timeRemaining: number;
}
