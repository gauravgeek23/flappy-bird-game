import {
  GRAVITY,
  JUMP_FORCE,
  MIN_ROTATION,
  MAX_ROTATION,
} from '../constants';

const Physics = (entities, { touches, dispatch }) => {
  const { globals, bird } = entities;

  if (globals.gameOver) return entities;

  // Tap → jump
  const tapped = touches.find((t) => t.type === 'start');
  if (tapped) {
    bird.velocityY = JUMP_FORCE;
    dispatch({ type: 'flap' });
  }

  // Apply gravity and move bird
  bird.velocityY += GRAVITY;
  bird.y += bird.velocityY;

  // Rotate bird: nose-up when rising, nose-down when falling
  const rawRotation = bird.velocityY * 5;
  bird.rotation = Math.max(MIN_ROTATION, Math.min(MAX_ROTATION, rawRotation));

  return entities;
};

export default Physics;
