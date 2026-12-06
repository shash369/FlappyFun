import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { setAudioModeAsync } from 'expo-audio';
import GameScreen from './src/screens/GameScreen';

export default function App() {
  useEffect(() => {
    // lets the funny voices play even if the iPhone is on silent
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);

  return (
    <>
      <StatusBar hidden />
      <GameScreen />
    </>
  );
}
