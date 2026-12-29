import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { doorOpenness } from '../domain/logic';
import { FONTS } from '../theme/tokens';

interface ClosingDoorProps {
  checkedCount: number;
  totalCount: number;
  accessibilityLabel: string;
  /** Called once the door has visibly shut after the last check. */
  onLocked: () => void;
}

const HINGE = 10;
const LATCH = 50;
const TOP = 10;
const BOTTOM = 72;

/** The brand's open door: closes a little with every check, locks only when all are done. */
export function ClosingDoor({
  checkedCount,
  totalCount,
  accessibilityLabel,
  onLocked,
}: ClosingDoorProps) {
  const target = doorOpenness(checkedCount, totalCount);
  const [open, setOpen] = useState(target);
  const [anim] = useState(() => new Animated.Value(target));
  const previousTarget = useRef(target);
  const reduceMotion = useRef(false);
  const onLockedRef = useRef(onLocked);
  useEffect(() => { onLockedRef.current = onLocked; }, [onLocked]);

  useEffect(() => {
    const id = anim.addListener(({ value }) => setOpen(value));
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (value) => {
      reduceMotion.current = value;
    });
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      reduceMotion.current = value;
    });
    return () => {
      anim.removeListener(id);
      sub?.remove();
    };
  }, [anim]);

  useEffect(() => {
    if (previousTarget.current === target) return;
    previousTarget.current = target;
    const animation = Animated.timing(anim, {
      toValue: target,
      duration: reduceMotion.current ? 0 : target === 0 ? 420 : 300,
      easing: target === 0 ? Easing.in(Easing.quad) : Easing.out(Easing.quad),
      useNativeDriver: false,
    });
    animation.start(({ finished }) => {
      if (finished && target === 0) onLockedRef.current();
    });
    return () => animation.stop();
  }, [anim, target]);

  const locked = target === 0 && open < 0.01;
  const edge = LATCH - (LATCH - HINGE) * 0.68 * open;
  const lean = 7 * open;
  const at = (ratio: number) => HINGE + (edge - HINGE) * ratio;
  const a11y =
    Platform.OS === 'web'
      ? { role: 'img' as const, 'aria-label': accessibilityLabel }
      : { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel };

  return (
    <View {...a11y} style={styles.wrap}>
      <Svg width={60} height={80} viewBox="0 0 60 80">
        {/* Doorway: the remaining light is what is still unchecked */}
        <Rect x={HINGE} y={TOP} width={LATCH - HINGE} height={BOTTOM - TOP} fill="#FDE9B5" />
        <Path
          d={`M${HINGE - 3} ${BOTTOM} V${TOP - 3} H${LATCH + 3} V${BOTTOM}`}
          stroke={locked ? '#A7F3D0' : '#7CC4B8'}
          strokeWidth={4}
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d={`M${HINGE} ${TOP} L${edge} ${TOP - lean} V${BOTTOM + lean} L${HINGE} ${BOTTOM} Z`}
          fill={locked ? '#FFFFFF' : '#E4F3EF'}
        />
        {locked ? (
          <Path
            d="M21 42 L28 49 L40 33"
            stroke="#0D4F48"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        ) : (
          <Circle cx={at(0.82)} cy={43} r={2.4} fill="#0D4F48" />
        )}
      </Svg>
      <Text style={styles.label}>
        {checkedCount}/{totalCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 2 },
  label: {
    color: '#FFFFFF',
    fontFamily: FONTS.bold,
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
});
