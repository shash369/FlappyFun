import { BIRD_X, BIRD_SIZE, HITBOX_SHRINK, GROUND_HEIGHT } from '../constants';

function overlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

export function birdRect(birdY) {
  return {
    x: BIRD_X + HITBOX_SHRINK,
    y: birdY + HITBOX_SHRINK,
    w: BIRD_SIZE - HITBOX_SHRINK * 2,
    h: BIRD_SIZE - HITBOX_SHRINK * 2,
  };
}

export function hitsPipe(birdY, pipe, screenHeight) {
  const bird = birdRect(birdY);
  const top = { x: pipe.x, y: 0, w: pipe.width, h: pipe.gapY };
  const bottomY = pipe.gapY + pipe.gapHeight;
  const bottom = {
    x: pipe.x,
    y: bottomY,
    w: pipe.width,
    h: screenHeight - GROUND_HEIGHT - bottomY,
  };
  return overlap(bird, top) || overlap(bird, bottom);
}

export function hitsGround(birdY, screenHeight) {
  return birdY + BIRD_SIZE >= screenHeight - GROUND_HEIGHT;
}
