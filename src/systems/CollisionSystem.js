import { SCREEN_HEIGHT, GROUND_HEIGHT } from '../constants';

// Shrink the hitbox slightly from the visual size for fairer gameplay
const HITBOX_PADDING = 5;

const CollisionSystem = (entities, { dispatch }) => {
  const { globals, bird } = entities;

  if (globals.gameOver) return entities;

  const halfW = bird.width / 2 - HITBOX_PADDING;
  const halfH = bird.height / 2 - HITBOX_PADDING;

  const bLeft = bird.x - halfW;
  const bRight = bird.x + halfW;
  const bTop = bird.y - halfH;
  const bBottom = bird.y + halfH;

  // Ground collision
  if (bBottom >= SCREEN_HEIGHT - GROUND_HEIGHT) {
    globals.gameOver = true;
    dispatch({ type: 'game-over' });
    return entities;
  }

  // Ceiling collision
  if (bTop <= 0) {
    globals.gameOver = true;
    dispatch({ type: 'game-over' });
    return entities;
  }

  // Pipe collisions (AABB)
  const pipeKeys = Object.keys(entities).filter((k) => k.startsWith('pipe_'));
  for (const key of pipeKeys) {
    const pipe = entities[key];
    const pLeft = pipe.x;
    const pRight = pipe.x + pipe.width;
    const gapTop = pipe.topHeight;
    const gapBottom = pipe.topHeight + pipe.gapSize;

    // Only check if bird is horizontally within the pipe column
    if (bRight > pLeft && bLeft < pRight) {
      if (bTop < gapTop || bBottom > gapBottom) {
        globals.gameOver = true;
        dispatch({ type: 'game-over' });
        return entities;
      }
    }
  }

  return entities;
};

export default CollisionSystem;
