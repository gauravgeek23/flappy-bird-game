import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GameEngine } from 'react-native-game-engine';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { createInitialEntities } from './src/entities';
import Physics from './src/systems/Physics';
import PipeSystem from './src/systems/PipeSystem';
import CollisionSystem from './src/systems/CollisionSystem';
import StartScreen from './src/screens/StartScreen';
import GameOverScreen from './src/screens/GameOverScreen';
import ScoreDisplay from './src/components/ScoreDisplay';
import { useSound } from './src/hooks/useSound';

const SYSTEMS = [Physics, PipeSystem, CollisionSystem];

export default function App() {
  const [phase, setPhase] = useState('start'); // 'start' | 'playing' | 'gameover'
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  // gameKey increments on each restart, forcing GameEngine to remount with fresh entities
  const [gameKey, setGameKey] = useState(0);

  const gameEngineRef = useRef(null);
  // Store score in a ref so event handlers always see the latest value
  const scoreRef = useRef(0);

  const { playFlap, playHit, playScore } = useSound();

  useEffect(() => {
    AsyncStorage.getItem('bestScore').then((val) => {
      if (val !== null) setBestScore(parseInt(val, 10));
    });
  }, []);

  const startGame = useCallback(() => {
    scoreRef.current = 0;
    setScore(0);
    setGameKey((k) => k + 1);
    setPhase('playing');
  }, []);

  // Entities are recreated whenever gameKey changes (i.e. on each new game)
  const entities = useMemo(() => createInitialEntities(), [gameKey]);

  const handleEvent = useCallback(
    async (event) => {
      if (event.type === 'game-over') {
        playHit();
        setPhase('gameover');
        const finalScore = scoreRef.current;
        setBestScore((prev) => {
          const newBest = Math.max(prev, finalScore);
          if (newBest > prev) {
            AsyncStorage.setItem('bestScore', String(newBest));
          }
          return newBest;
        });
      } else if (event.type === 'score') {
        playScore();
        scoreRef.current += 1;
        setScore(scoreRef.current);
      } else if (event.type === 'flap') {
        playFlap();
      }
    },
    [playFlap, playHit, playScore]
  );

  return (
    <View style={styles.root}>
      <StatusBar style="light" hidden />

      {/* Start screen (replaces everything) */}
      {phase === 'start' && (
        <StartScreen onStart={startGame} bestScore={bestScore} />
      )}

      {/* Game canvas — stays mounted during playing + gameover so the frozen frame
          shows behind the game-over card. Remounts (via key) on each new game. */}
      {phase !== 'start' && (
        <>
          <GameEngine
            key={gameKey}
            ref={gameEngineRef}
            style={StyleSheet.absoluteFill}
            systems={SYSTEMS}
            entities={entities}
            onEvent={handleEvent}
            running={phase === 'playing'}
          />

          {phase === 'playing' && <ScoreDisplay score={score} />}

          {phase === 'gameover' && (
            <GameOverScreen
              score={score}
              bestScore={Math.max(score, bestScore)}
              onRestart={startGame}
            />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
});
