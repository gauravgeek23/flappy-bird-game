import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export { SCREEN_WIDTH, SCREEN_HEIGHT };

// Physics
export const GRAVITY = 0.5;
export const JUMP_FORCE = -10;

// Pipes
export const PIPE_SPEED = 2.5;          // px per frame at 60fps
export const PIPE_WIDTH = 68;
export const PIPE_GAP = 260;            // vertical gap between top and bottom pipe
export const PIPE_SPAWN_INTERVAL = 1800; // ms between new pipes
export const MIN_PIPE_HEIGHT = 60;      // minimum height of a pipe segment

// Difficulty scaling
export const DIFFICULTY_SPEED_PER_POINT = 0.05; // extra px/frame per point scored
export const MAX_DIFFICULTY_INCREASE = 1.8;     // cap on extra speed

// Bird
export const BIRD_SIZE = 42;
export const BIRD_START_X = Math.round(SCREEN_WIDTH * 0.22);
export const BIRD_START_Y = Math.round(SCREEN_HEIGHT * 0.40);
export const MIN_ROTATION = -25; // degrees (nose-up)
export const MAX_ROTATION = 90;  // degrees (nose-down)

// Ground
export const GROUND_HEIGHT = 80;
