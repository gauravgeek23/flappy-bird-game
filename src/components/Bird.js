import React from 'react';
import { View, StyleSheet } from 'react-native';

const Bird = ({ x, y, width, height, rotation }) => (
  <View
    style={[
      styles.container,
      {
        left: x - width / 2,
        top: y - height / 2,
        width,
        height: height + 14, // extra space for legs below body
        transform: [{ rotate: `${rotation}deg` }],
      },
    ]}
  >
    {/* Body */}
    <View style={styles.body} />
    {/* Wing */}
    <View style={styles.wing} />
    {/* Eye white */}
    <View style={styles.eyeWhite}>
      <View style={styles.pupil} />
    </View>
    {/* Beak */}
    <View style={styles.beak} />
    {/* Legs */}
    <View style={styles.legLeft}>
      <View style={styles.foot} />
    </View>
    <View style={styles.legRight}>
      <View style={styles.foot} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
  },
  body: {
    position: 'absolute',
    width: '100%',
    height: '75%',
    top: 0,
    backgroundColor: '#2196F3',
    borderRadius: 50,
    borderWidth: 2.5,
    borderColor: '#0D47A1',
  },
  wing: {
    position: 'absolute',
    top: '22%',
    left: '12%',
    width: '42%',
    height: '26%',
    backgroundColor: '#1565C0',
    borderRadius: 20,
    transform: [{ rotate: '-8deg' }],
  },
  eyeWhite: {
    position: 'absolute',
    top: '10%',
    right: '14%',
    width: '32%',
    height: '32%',
    backgroundColor: '#ffffff',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#aaa',
  },
  pupil: {
    width: '55%',
    height: '55%',
    backgroundColor: '#111',
    borderRadius: 50,
  },
  beak: {
    position: 'absolute',
    top: '30%',
    right: '-20%',
    width: '28%',
    height: '22%',
    backgroundColor: '#FF8C00',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#cc6e00',
  },
  legLeft: {
    position: 'absolute',
    bottom: 0,
    left: '30%',
    width: 5,
    height: 10,
    backgroundColor: '#FF8C00',
    borderRadius: 2,
  },
  legRight: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    width: 5,
    height: 10,
    backgroundColor: '#FF8C00',
    borderRadius: 2,
  },
  foot: {
    position: 'absolute',
    bottom: 0,
    left: -3,
    width: 11,
    height: 4,
    backgroundColor: '#FF8C00',
    borderRadius: 2,
  },
});

export default Bird;
