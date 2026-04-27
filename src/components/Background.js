import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../constants';

const Cloud = ({ top, left, scale = 1 }) => (
  <View style={[styles.cloudGroup, { top, left, transform: [{ scale }] }]}>
    <View style={[styles.cloudBall, { width: 60, height: 40, left: 10, top: 10 }]} />
    <View style={[styles.cloudBall, { width: 80, height: 50, left: 0, top: 5 }]} />
    <View style={[styles.cloudBall, { width: 60, height: 40, left: 30, top: 5 }]} />
  </View>
);

// Two identical sets of clouds placed side by side so the loop is seamless
const CloudTrackContent = () => (
  <>
    {/* Set 1 */}
    <Cloud top={55}  left={20}                        scale={0.9} />
    <Cloud top={160} left={SCREEN_WIDTH * 0.50}       scale={0.7} />
    <Cloud top={270} left={SCREEN_WIDTH * 0.12}       scale={0.6} />
    <Cloud top={90}  left={SCREEN_WIDTH * 0.70}       scale={0.8} />
    {/* Set 2 — offset by one full screen so it follows set 1 seamlessly */}
    <Cloud top={70}  left={SCREEN_WIDTH + 40}                        scale={0.85} />
    <Cloud top={180} left={SCREEN_WIDTH + SCREEN_WIDTH * 0.55}       scale={0.72} />
    <Cloud top={250} left={SCREEN_WIDTH + SCREEN_WIDTH * 0.18}       scale={0.62} />
    <Cloud top={100} left={SCREEN_WIDTH + SCREEN_WIDTH * 0.68}       scale={0.78} />
  </>
);

const Background = () => {
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollX, {
        toValue: -SCREEN_WIDTH,
        duration: 7000,        // one full scroll cycle in ms — lower = faster clouds
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Static sky gradient */}
      <View style={[StyleSheet.absoluteFill, styles.skyTop]} />
      <View style={[styles.skyBottom, StyleSheet.absoluteFill]} />

      {/* Scrolling cloud track — 2× screen wide for seamless loop */}
      <Animated.View
        style={[styles.cloudTrack, { transform: [{ translateX: scrollX }] }]}
      >
        <CloudTrackContent />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  skyTop: {
    backgroundColor: '#70C5CE',
    top: 0,
    height: SCREEN_HEIGHT * 0.6,
  },
  skyBottom: {
    backgroundColor: '#8FD5DB',
    top: SCREEN_HEIGHT * 0.6,
  },
  cloudTrack: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_WIDTH * 2,
    height: SCREEN_HEIGHT,
  },
  cloudGroup: {
    position: 'absolute',
    width: 100,
    height: 60,
  },
  cloudBall: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 50,
  },
});

export default Background;
