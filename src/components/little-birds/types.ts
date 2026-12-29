export type BirdState =
  | 'IDLE'
  | 'FLYING'
  | 'FOLLOWING'
  | 'HOVERING'
  | 'LANDING'
  | 'PERCHED'
  | 'INTERACTING'
  | 'CELEBRATING'
  | 'ARRANGING'
  | 'RESTING';

export type BirdId = 'a' | 'b';

export type Facing = 'left' | 'right';

export interface BirdMotionPose {
  /** Viewport X (px) of the bird's feet / perch center */
  x: number;
  /** Viewport Y (px) of the bird's feet / perch center */
  y: number;
  facing: Facing;
  /** Transition duration in ms (0 when locked to a scrolling anchor) */
  durationMs: number;
  /** CSS easing string */
  easing: string;
  /** Scale multiplier (slightly smaller on mobile/tablet) */
  scale: number;
  /** Body tilt in degrees (subtle flight pitch or landing flare) */
  tiltDeg: number;
  /** Opacity (allows brief peek-behind-section surprise) */
  opacity: number;
  state: BirdState;
}

export type HelperClusterId = 'skills' | 'projects';

export interface HelperItemSpec {
  id: string;
  kind: 'star' | 'diamond' | 'paper' | 'spark' | 'dot';
  color: string;
  /** Predefined scattered offset from final home position (px) */
  scatterX: number;
  scatterY: number;
  scatterRot: number;
  size: number;
}
