import React from 'react';
import { Image } from 'react-native';
import { BIRD_X, BIRD_SIZE } from '../constants';
import { images } from '../assets';

export default function Bird({ y, velocity }) {
  const angle = Math.max(-25, Math.min(70, velocity / 8));
  return (
    <Image
      source={images.character}
      style={{
        position: 'absolute',
        left: BIRD_X,
        top: y,
        width: BIRD_SIZE,
        height: BIRD_SIZE,
        resizeMode: 'contain',
        transform: [{ rotate: `${angle}deg` }],
      }}
    />
  );
}
