import {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  PIPE_SPEED,
  PIPE_WIDTH,
  PIPE_GAP,
  PIPE_SPAWN_INTERVAL,
  GROUND_HEIGHT,
  MIN_PIPE_HEIGHT,
  DIFFICULTY_SPEED_PER_POINT,
  MAX_DIFFICULTY_INCREASE,
} from '../constants';
import PipePair from '../components/Pipe';

const PipeSystem = (entities, { dispatch, time }) => {
  const { globals, bird } = entities;

  if (globals.gameOver) return entities;

  // Speed increases gradually with score, capped at a maximum
  const speedBonus = Math.min(globals.score * DIFFICULTY_SPEED_PER_POINT, MAX_DIFFICULTY_INCREASE);
  const currentSpeed = PIPE_SPEED + speedBonus;

  // Move existing pipes and handle scoring
  const pipeKeys = Object.keys(entities).filter((k) => k.startsWith('pipe_'));

  for (const key of pipeKeys) {
    const pipe = entities[key];
    pipe.x -= currentSpeed;

    // Score: bird's center has cleared the pipe's right edge
    if (!pipe.scored && pipe.x + pipe.width < bird.x) {
      pipe.scored = true;
      globals.score += 1;
      dispatch({ type: 'score' });
    }

    // Remove pipes that have scrolled off screen
    if (pipe.x + pipe.width + 20 < 0) {
      delete entities[key];
    }
  }

  // Spawn new pipe when interval elapses
  globals.timeSinceLastPipe += time.delta;
  if (globals.timeSinceLastPipe >= PIPE_SPAWN_INTERVAL) {
    globals.timeSinceLastPipe = 0;

    const maxTop = SCREEN_HEIGHT - GROUND_HEIGHT - PIPE_GAP - MIN_PIPE_HEIGHT;
    const topHeight = Math.floor(
      Math.random() * (maxTop - MIN_PIPE_HEIGHT) + MIN_PIPE_HEIGHT
    );

    entities[`pipe_${Date.now()}`] = {
      x: SCREEN_WIDTH + PIPE_WIDTH,
      topHeight,
      gapSize: PIPE_GAP,
      width: PIPE_WIDTH,
      scored: false,
      renderer: PipePair,
    };
  }

  return entities;
};

export default PipeSystem;
