import React from 'react';
import { View, StyleSheet } from 'react-native';

const Ground = ({ x, y, width, height }) => (
  <View style={[styles.container, { left: x, top: y, width, height }]}>
    <View style={styles.grass} />
    <View style={styles.dirt} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    overflow: 'hidden',
  },
  grass: {
    height: 14,
    backgroundColor: '#78B83A',
    borderTopWidth: 3,
    borderTopColor: '#5a9e20',
  },
  dirt: {
    flex: 1,
    backgroundColor: '#DEB887',
  },
});

export default Ground;
