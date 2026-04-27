import React from 'react';
import { View } from 'react-native';
import { SCREEN_HEIGHT } from '../constants';

const CAP_HEIGHT = 24;
const CAP_EXTRA = 7; // cap extends this many px beyond pipe body on each side

const PipePair = ({ x, topHeight, gapSize, width }) => {
  const bottomTop = topHeight + gapSize;
  const bottomHeight = SCREEN_HEIGHT - bottomTop;

  return (
    <>
      {/* Top pipe body */}
      <View
        style={{
          position: 'absolute',
          left: x,
          top: 0,
          width,
          height: Math.max(0, topHeight - CAP_HEIGHT),
          backgroundColor: '#4CAF50',
          borderLeftWidth: 3,
          borderRightWidth: 3,
          borderColor: '#2d7d32',
        }}
      />
      {/* Top pipe cap (wider, at the bottom of the top pipe) */}
      <View
        style={{
          position: 'absolute',
          left: x - CAP_EXTRA,
          top: Math.max(0, topHeight - CAP_HEIGHT),
          width: width + CAP_EXTRA * 2,
          height: CAP_HEIGHT,
          backgroundColor: '#43A047',
          borderWidth: 3,
          borderColor: '#2d7d32',
          borderRadius: 4,
        }}
      />
      {/* Bottom pipe cap (wider, at the top of the bottom pipe) */}
      <View
        style={{
          position: 'absolute',
          left: x - CAP_EXTRA,
          top: bottomTop,
          width: width + CAP_EXTRA * 2,
          height: CAP_HEIGHT,
          backgroundColor: '#43A047',
          borderWidth: 3,
          borderColor: '#2d7d32',
          borderRadius: 4,
        }}
      />
      {/* Bottom pipe body */}
      <View
        style={{
          position: 'absolute',
          left: x,
          top: bottomTop + CAP_HEIGHT,
          width,
          height: Math.max(0, bottomHeight - CAP_HEIGHT),
          backgroundColor: '#4CAF50',
          borderLeftWidth: 3,
          borderRightWidth: 3,
          borderColor: '#2d7d32',
        }}
      />
    </>
  );
};

export default PipePair;
