import React from 'react';
import { Image } from 'react-native';
import { GROUND_HEIGHT } from '../constants';
import { images } from '../assets';

export default function Ground() {
  return (
    <Image
      source={images.ground}
      style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        height: GROUND_HEIGHT, width: '100%', resizeMode: 'stretch',
      }}
    />
  );
}
