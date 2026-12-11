import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ImageBackground, StyleSheet, useWindowDimensions } from 'react-native';

import { Score, StartCard, GameOverCard } from '../components/Overlay';

import {
  GRAVITY, JUMP_VELOCITY, PIPE_SPEED, BIRD_SIZE, BIRD_X, MILESTONE_RULES,
} from '../constants';
import { images } from '../assets';
import useSounds from '../hooks/useSounds';
import { generatePipe, randomSpacing } from '../utils/pipes';
import { hitsPipe, hitsGround } from '../utils/collision';
import Bird from '../components/Bird';
import Pipe from '../components/Pipe';
import Ground from '../components/Ground';
// import { Score, Message } from '../components/Overlay';

const freshGame = (H) => ({
  y: H / 2 - BIRD_SIZE,
  vy: 0,
  pipes: [],
  score: 0,
  nextSpacing: 0,
  last: 0,
});

export default function GameScreen() {
  const { width: W, height: H } = useWindowDimensions();
  const sounds = useSounds();

  const game = useRef(freshGame(H));
  const statusRef = useRef('ready'); // ready | playing | over
  const overAt = useRef(0);
  const raf = useRef(null);

  const [status, setStatusState] = useState('ready');
  const [, setTick] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const setStatus = (s) => {
    statusRef.current = s;
    setStatusState(s);
  };

  const endGame = () => {
    if (statusRef.current === 'over') return; // game-over sound plays only once
    sounds.stop('click');
    sounds.stop('five');
    sounds.stop('ten');
    sounds.play('dead');
    overAt.current = Date.now();
    setBest((b) => Math.max(b, game.current.score));
    setStatus('over');
  };

  const step = (t) => {
    if (statusRef.current !== 'playing') return;
    const g = game.current;
    const dt = g.last ? Math.min((t - g.last) / 1000, 0.032) : 0.016;
    g.last = t;

    // bird physics
    g.vy += GRAVITY * dt;
    g.y += g.vy * dt;
    if (g.y < 0) { g.y = 0; g.vy = 0; }

    // move + clean up pipes
    g.pipes.forEach((p) => { p.x -= PIPE_SPEED * dt; });
    g.pipes = g.pipes.filter((p) => p.x + p.width > 0);

    // spawn with random spacing
    const lastPipe = g.pipes[g.pipes.length - 1];
    if (!lastPipe || W - lastPipe.x >= g.nextSpacing) {
      g.pipes.push(generatePipe(W, H, lastPipe ? lastPipe.gapY : null));
      g.nextSpacing = randomSpacing();
    }

    // score + collisions
    for (const p of g.pipes) {
      if (!p.scored && p.x + p.width < BIRD_X) {
        p.scored = true;
        g.score += 1;
        setScore(g.score);
        // const key = MILESTONES[g.score];
        // if (key) sounds.play(key);

        const rule = MILESTONE_RULES.find((r) => g.score % r.every === 0);
        if (rule) sounds.play(rule.sound);
      }
      if (hitsPipe(g.y, p, H)) { endGame(); break; }
    }
    if (statusRef.current === 'playing' && hitsGround(g.y, H)) endGame();

    setTick((n) => n + 1);
    raf.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (status === 'playing') {
      game.current.last = 0;
      raf.current = requestAnimationFrame(step);
    }
    return () => raf.current && cancelAnimationFrame(raf.current);
  }, [status]);

  const onTap = () => {
    const s = statusRef.current;
    if (s === 'over') {
      if (Date.now() - overAt.current < 600) return; // avoid accidental instant restart
      game.current = freshGame(H);
      setScore(0);
      setStatus('ready');
      return;
    }
    if (s === 'ready') setStatus('playing');
    game.current.vy = JUMP_VELOCITY;
    sounds.play('click'); // sound on every tap
  };

  const g = game.current;

  return (
    <Pressable style={styles.fill} onPressIn={onTap}>
      <ImageBackground source={images.background} style={styles.fill} resizeMode="cover">
        {g.pipes.map((p) => (
          <Pipe key={p.id} pipe={p} screenHeight={H} />
        ))}
        <Ground />
        <Bird y={g.y} velocity={g.vy} />
        <Score score={score} />

        {/* {status === 'ready' && (
          <Message title="How long can you survive?" subtitle="Tap to start" />
        )}
        {status === 'over' && (
          <Message
            title="Game Over"
            subtitle={`Score: ${score}   Best: ${best}`}
            small="Tap to try again"
          />
        )} */}
        {status === 'ready' && <StartCard />}
        {status === 'over' && <GameOverCard score={score} best={best} />}
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1, backgroundColor: '#70c5ce' } });
