// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';

// export function Score({ score }) {
//   return (
//     <View pointerEvents="none" style={styles.scoreWrap}>
//       <Text style={styles.score}>{score}</Text>
//     </View>
//   );
// }

// export function Message({ title, subtitle, small }) {
//   return (
//     <View pointerEvents="none" style={styles.msgWrap}>
//       <View style={styles.card}>
//         <Text style={styles.title}>{title}</Text>
//         {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
//         {small ? <Text style={styles.small}>{small}</Text> : null}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   scoreWrap: { position: 'absolute', top: 60, left: 0, right: 0, alignItems: 'center' },
//   score: {
//     fontSize: 64, fontWeight: '900', color: '#fff',
//     textShadowColor: '#000', textShadowRadius: 6, textShadowOffset: { width: 2, height: 2 },
//   },
//   msgWrap: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
//   card: {
//     backgroundColor: 'rgba(0,0,0,0.65)', paddingVertical: 24, paddingHorizontal: 28,
//     borderRadius: 16, alignItems: 'center', maxWidth: '85%',
//   },
//   title: { fontSize: 30, fontWeight: '800', color: '#fff', textAlign: 'center' },
//   sub: { fontSize: 20, color: '#ffd54a', marginTop: 8, textAlign: 'center' },
//   small: { fontSize: 15, color: '#ddd', marginTop: 12, textAlign: 'center' },
// });
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, StyleSheet, useWindowDimensions } from 'react-native';

const COLORS = {
  panel: '#ded895',
  border: '#543847',
  text: '#543847',
  orange: '#f27a2a',
  orangeDark: '#b9531a',
  white: '#ffffff',
  red: '#ff5a3c',
};

// Full-screen layer sized to the real screen so centring can't drift.
// topRatio = 0.5 means "centre of the screen"; smaller moves it up.
function Fill({ children, topRatio }) {
  const { width, height } = useWindowDimensions();
  const centred = topRatio === undefined;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        alignItems: 'center',
        justifyContent: centred ? 'center' : 'flex-start',
        paddingTop: centred ? 0 : height * topRatio,
      }}
    >
      {children}
    </View>
  );
}

function Pulse({ children }) {
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.08, duration: 600,
          easing: Easing.inOut(Easing.quad), useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1, duration: 600,
          easing: Easing.inOut(Easing.quad), useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [scale]);
  return <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>;
}

function Button({ label }) {
  return (
    <Pulse>
      <View style={styles.button}>
        <Text style={styles.buttonText}>{label}</Text>
      </View>
    </Pulse>
  );
}

export function Score({ score }) {
  const { height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[styles.scoreWrap, { top: height * 0.08 }]}>
      <Text style={styles.score}>{score}</Text>
    </View>
  );
}

export function StartCard() {
  return (
    <Fill topRatio={0.42}>
      <View style={styles.panel}>
        <Text style={styles.kicker}>China Man</Text>
        <Text style={styles.startTitle}>How long can you survive?</Text>
        <View style={styles.spacer} />
        <Button label="TAP TO START" />
      </View>
    </Fill>
  );
}

export function GameOverCard({ score, best }) {
  const isNewBest = score > 0 && score >= best;
  return (
    <Fill>
      <Text style={styles.gameOver}>GAME OVER</Text>
      <View style={styles.panel}>
        <View style={styles.row}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>SCORE</Text>
            <Text style={styles.statValue}>{score}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statLabel}>BEST</Text>
            <Text style={styles.statValue}>{best}</Text>
          </View>
        </View>
        {isNewBest ? <Text style={styles.newBest}>NEW BEST!</Text> : null}
        <View style={styles.spacer} />
        <Button label="TAP TO TRY AGAIN" />
      </View>
    </Fill>
  );
}

const styles = StyleSheet.create({
  scoreWrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  score: {
    fontSize: 72,
    fontWeight: '900',
    color: COLORS.white,
    textShadowColor: COLORS.border,
    textShadowOffset: { width: 0, height: 5 },
    textShadowRadius: 0,
  },

  panel: {
    backgroundColor: COLORS.panel,
    borderColor: COLORS.border,
    borderWidth: 4,
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 26,
    alignItems: 'center',
    width: '82%',
    maxWidth: 380,
  },
  kicker: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 4,
    color: COLORS.orangeDark,
    marginBottom: 6,
  },
  startTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
  },
  spacer: { height: 18 },

  gameOver: {
    fontSize: 46,
    fontWeight: '900',
    color: COLORS.red,
    letterSpacing: 2,
    marginBottom: 16,
    textShadowColor: COLORS.border,
    textShadowOffset: { width: 0, height: 5 },
    textShadowRadius: 0,
  },
  row: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
    color: COLORS.orangeDark,
  },
  statValue: { fontSize: 44, fontWeight: '900', color: COLORS.text },
  divider: { width: 3, height: 54, backgroundColor: COLORS.border, opacity: 0.35, borderRadius: 2 },
  newBest: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
    color: COLORS.red,
  },

  button: {
    backgroundColor: COLORS.orange,
    borderColor: COLORS.border,
    borderWidth: 4,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderBottomWidth: 8,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
    color: COLORS.white,
    textAlign: 'center',
  },
});