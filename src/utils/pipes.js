import {
  GAP_MIN, GAP_MAX, SPACING_MIN, SPACING_MAX,
  PIPE_MARGIN, PIPE_WIDTH, GROUND_HEIGHT, MAX_GAP_SHIFT,
} from '../constants';

let nextId = 1;

export function randomSpacing() {
  return SPACING_MIN + Math.random() * (SPACING_MAX - SPACING_MIN);
}

// One object = one pair of pipes (top + bottom) with a gap in between.
export function generatePipe(screenWidth, screenHeight, prevGapY = null) {
  const gapHeight = GAP_MIN + Math.random() * (GAP_MAX - GAP_MIN);
  const minGapY = PIPE_MARGIN;
  const maxGapY = screenHeight - GROUND_HEIGHT - gapHeight - PIPE_MARGIN;
  let gapY = minGapY + Math.random() * Math.max(maxGapY - minGapY, 1);

  // keep the gap reachable: don't jump too far up/down from the previous pipe
  if (prevGapY !== null) {
    gapY = Math.max(prevGapY - MAX_GAP_SHIFT, Math.min(prevGapY + MAX_GAP_SHIFT, gapY));
    gapY = Math.max(minGapY, Math.min(maxGapY, gapY));
  }

  return {
    id: nextId++,
    x: screenWidth,
    width: PIPE_WIDTH,
    gapY,
    gapHeight,
    scored: false,
  };
}
