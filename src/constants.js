// Tune these to change how the game feels.
export const GRAVITY = 900;        // px/sec^2
export const JUMP_VELOCITY = -350; // px/sec (negative = up)
export const PIPE_SPEED = 200;     // px/sec
export const PIPE_WIDTH = 70;

export const GAP_MIN = 270;        // smallest gap between top/bottom pipe
export const GAP_MAX = 320;        // largest gap
export const SPACING_MIN = 290;    // min horizontal distance between pipes
export const SPACING_MAX = 390;    // max horizontal distance between pipes
export const PIPE_MARGIN = 80;     // min distance of gap from top / ground
export const MAX_GAP_SHIFT = 300;  // max vertical jump of the gap between two pipes(small = easier, large = harder)

export const BIRD_SIZE = 90;
export const BIRD_X = 80;
export const HITBOX_SHRINK = 14;    // makes collisions feel fairer(hitbox is smaller than the bird image to avoid unfair collisions)

export const GROUND_HEIGHT = 90;

// export const MILESTONES = { 5: 'five', 10: 'ten' }; // score -> sound key
export const MILESTONE_RULES = [
  { every: 10, sound: 'ten' },   // 10, 20, 30, 40...
  { every: 5,  sound: 'five' },  // 5, 15, 25, 35...
];
