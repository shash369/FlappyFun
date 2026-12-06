import React from 'react';
import { View, Image } from 'react-native';
import { GROUND_HEIGHT } from '../constants';
import { images } from '../assets';

// Each half is a clipped container holding one tall pipe image,
// so any gap height works with the same single image.
export default function Pipe({ pipe, screenHeight }) {
  const bottomY = pipe.gapY + pipe.gapHeight;
  const bottomH = screenHeight - GROUND_HEIGHT - bottomY;
  const img = { width: pipe.width, height: screenHeight, resizeMode: 'stretch' };

  return (
    <>
      {/* Top pipe: image rotated 180deg, anchored to the gap edge */}
      <View
        style={{
          position: 'absolute', left: pipe.x, top: 0,
          width: pipe.width, height: pipe.gapY,
          overflow: 'hidden', justifyContent: 'flex-end',
        }}
      >
        <Image source={images.pipe} style={[img, { transform: [{ rotate: '180deg' }] }]} />
      </View>

      {/* Bottom pipe: normal image, anchored to the gap edge */}
      <View
        style={{
          position: 'absolute', left: pipe.x, top: bottomY,
          width: pipe.width, height: bottomH,
          overflow: 'hidden', justifyContent: 'flex-start',
        }}
      >
        <Image source={images.pipe} style={img} />
      </View>
    </>
  );
}
