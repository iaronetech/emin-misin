import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { RewardPack } from '../domain/rewardPacks';
import { RewardArt } from './RewardArt';

interface ScenicPanelProps {
  pack: RewardPack;
  color: string;
  children: React.ReactNode;
}

/** The text column sets the height so larger type never covers the illustration. */
export function ScenicPanel({ pack, color, children }: ScenicPanelProps) {
  return (
    <View style={[styles.panel, { backgroundColor: color }]}>
      <View
        style={styles.art}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <RewardArt pack={pack} />
        <View style={StyleSheet.absoluteFill}>
          <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <Path d="M0 0 H20 C6 36 25 67 10 100 H0 Z" fill={color} opacity={0.3} />
            <Path d="M0 0 H16 C2 36 21 67 6 100 H0 Z" fill={color} />
          </Svg>
        </View>
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 110,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  art: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '65%',
    overflow: 'hidden',
  },
  content: {
    width: '38%',
    paddingLeft: 14,
    paddingVertical: 12,
    gap: 3,
  },
});
