import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  Animated,
  Dimensions,
} from 'react-native';

const { width: W, height: H } = Dimensions.get('window');

const StartScreen = ({ onStart, bestScore }) => {
  const birdY = useRef(new Animated.Value(0)).current;
  const tapOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Gentle bird hover animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(birdY, { toValue: -12, duration: 600, useNativeDriver: true }),
        Animated.timing(birdY, { toValue: 0, duration: 600, useNativeDriver: true }),
      ])
    ).start();

    // "Tap to Start" pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(tapOpacity, { toValue: 0.3, duration: 700, useNativeDriver: true }),
        Animated.timing(tapOpacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <TouchableWithoutFeedback onPress={onStart}>
      <View style={styles.container}>
        {/* Sky */}
        <View style={styles.sky} />

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>FLAPPY</Text>
          <Text style={styles.titleSub}>BIRD</Text>
        </View>

        {/* Animated demo bird */}
        <Animated.View
          style={[styles.demoBird, { transform: [{ translateY: birdY }] }]}
        >
          <View style={styles.birdBody} />
          <View style={styles.birdEye} />
          <View style={styles.birdBeak} />
        </Animated.View>

        {/* Tap prompt */}
        <Animated.Text style={[styles.tapText, { opacity: tapOpacity }]}>
          TAP TO START
        </Animated.Text>

        {/* Best score */}
        {bestScore > 0 && (
          <View style={styles.bestContainer}>
            <Text style={styles.bestLabel}>BEST</Text>
            <Text style={styles.bestScore}>{bestScore}</Text>
          </View>
        )}

        {/* Ground strip */}
        <View style={styles.ground}>
          <View style={styles.grass} />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#70C5CE',
    alignItems: 'center',
  },
  sky: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#70C5CE',
  },
  titleContainer: {
    marginTop: H * 0.14,
    alignItems: 'center',
  },
  title: {
    fontSize: 58,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 6,
    textShadowColor: '#3a7a82',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  titleSub: {
    fontSize: 42,
    fontWeight: '900',
    color: '#F5C518',
    letterSpacing: 10,
    textShadowColor: '#9a7800',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 0,
    marginTop: -8,
  },
  demoBird: {
    width: 60,
    height: 60,
    marginTop: H * 0.06,
  },
  birdBody: {
    position: 'absolute',
    width: 60,
    height: 60,
    backgroundColor: '#3CB371',
    borderRadius: 30,
    borderWidth: 3,
    borderColor: '#256D45',
  },
  birdEye: {
    position: 'absolute',
    top: 10,
    right: 8,
    width: 18,
    height: 18,
    backgroundColor: '#fff',
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#aaa',
  },
  birdBeak: {
    position: 'absolute',
    top: 22,
    right: -12,
    width: 18,
    height: 14,
    backgroundColor: '#FF8C00',
    borderRadius: 4,
  },
  tapText: {
    marginTop: H * 0.1,
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 3,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  bestContainer: {
    marginTop: 28,
    backgroundColor: 'rgba(0,0,0,0.18)',
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
  },
  bestLabel: {
    fontSize: 13,
    color: '#ffffffbb',
    fontWeight: '700',
    letterSpacing: 2,
  },
  bestScore: {
    fontSize: 36,
    fontWeight: '900',
    color: '#fff',
  },
  ground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#DEB887',
    overflow: 'hidden',
  },
  grass: {
    height: 14,
    backgroundColor: '#78B83A',
    borderTopWidth: 3,
    borderTopColor: '#5a9e20',
  },
});

export default StartScreen;
