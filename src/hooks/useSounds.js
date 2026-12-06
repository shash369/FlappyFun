import { useAudioPlayer } from 'expo-audio';
import { sounds } from '../assets';

export default function useSounds() {
  const click = useAudioPlayer(sounds.click);
  const dead = useAudioPlayer(sounds.dead);
  const five = useAudioPlayer(sounds.five);
  const ten = useAudioPlayer(sounds.ten);
  const players = { click, dead, five, ten };

  const play = (key) => {
    const p = players[key];
    if (!p) return;
    try {
      p.seekTo(0);
      p.play();
    } catch (e) {}
  };

  const stop = (key) => {
    try {
      players[key]?.pause();
    } catch (e) {}
  };

  return { play, stop };
}
