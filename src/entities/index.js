import {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  BIRD_START_X,
  BIRD_START_Y,
  BIRD_SIZE,
  GROUND_HEIGHT,
  PIPE_SPAWN_INTERVAL,
} from '../constants';

import Bird from '../components/Bird';
import Ground from '../components/Ground';
import Background from '../components/Background';

export const createInitialEntities = () => ({
  globals: {
    pipeCount: 0,
    // Start timer partway through so the first pipe appears sooner
    timeSinceLastPipe: PIPE_SPAWN_INTERVAL * 0.55,
    gameOver: false,
    score: 0,
  },
  background: {
    renderer: Background,
  },
  bird: {
    x: BIRD_START_X,
    y: BIRD_START_Y,
    velocityY: 0,
    width: BIRD_SIZE,
    height: BIRD_SIZE,
    rotation: 0,
    renderer: Bird,
  },
  ground: {
    x: 0,
    y: SCREEN_HEIGHT - GROUND_HEIGHT,
    width: SCREEN_WIDTH,
    height: GROUND_HEIGHT,
    renderer: Ground,
  },
});
