import { useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';

// To enable sounds:
// 1. Place .wav files in assets/sounds/ (flap.wav, hit.wav, score.wav)
// 2. Uncomment the corresponding require() lines below
// Free sounds: https://freesound.org  (search "flap", "hit", "ding")
const SOUND_SOURCES = {
  flap: require('../../assets/sounds/flap.mp3'),
  hit: require('../../assets/sounds/hit.mp3'),
  score: null,  // require('../../assets/sounds/score.wav'),
};

export const useSound = () => {
  const soundMap = useRef({});

  useEffect(() => {
    const hasAnySounds = Object.values(SOUND_SOURCES).some(Boolean);
    if (!hasAnySounds) return;

    let mounted = true;
    const load = async () => {
      try {
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
        for (const [key, source] of Object.entries(SOUND_SOURCES)) {
          if (!source) continue;
          const { sound } = await Audio.Sound.createAsync(source, {
            shouldPlay: false,
            volume: 0.8,
          });
          if (mounted) soundMap.current[key] = sound;
        }
      } catch (e) {
        console.log('[useSound] load error:', e.message);
      }
    };
    load();

    return () => {
      mounted = false;
      Object.values(soundMap.current).forEach((s) => s?.unloadAsync?.());
    };
  }, []);

  const play = useCallback(async (name) => {
    const sound = soundMap.current[name];
    if (!sound) return;
    try {
      await sound.setPositionAsync(0);
      await sound.playAsync();
    } catch (_) {}
  }, []);

  return {
    playFlap: () => play('flap'),
    playHit: () => play('hit'),
    playScore: () => play('score'),
  };
};
