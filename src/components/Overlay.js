import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function Score({ score }) {
  return (
    <View pointerEvents="none" style={styles.scoreWrap}>
      <Text style={styles.score}>{score}</Text>
    </View>
  );
}

export function Message({ title, subtitle, small }) {
  return (
    <View pointerEvents="none" style={styles.msgWrap}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
        {small ? <Text style={styles.small}>{small}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scoreWrap: { position: 'absolute', top: 60, left: 0, right: 0, alignItems: 'center' },
  score: {
    fontSize: 64, fontWeight: '900', color: '#fff',
    textShadowColor: '#000', textShadowRadius: 6, textShadowOffset: { width: 2, height: 2 },
  },
  msgWrap: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: 'rgba(0,0,0,0.65)', paddingVertical: 24, paddingHorizontal: 28,
    borderRadius: 16, alignItems: 'center', maxWidth: '85%',
  },
  title: { fontSize: 30, fontWeight: '800', color: '#fff', textAlign: 'center' },
  sub: { fontSize: 20, color: '#ffd54a', marginTop: 8, textAlign: 'center' },
  small: { fontSize: 15, color: '#ddd', marginTop: 12, textAlign: 'center' },
});
