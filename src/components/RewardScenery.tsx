import { Circle, Defs, G, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

export type SceneProps = { id: string };

export function Vertical({ id, colors }: SceneProps & { colors: string[] }) {
  return (
    <LinearGradient id={id} x1="0%" x2="0%" y1="0%" y2="100%">
      {colors.map((color, i) => (
        <Stop key={i} offset={i / (colors.length - 1)} stopColor={color} />
      ))}
    </LinearGradient>
  );
}

export function Sun({ id, x, y, radius }: SceneProps & { x: number; y: number; radius: number }) {
  return (
    <>
      <Defs>
        <RadialGradient id={id + 'halo'}>
          <Stop offset="0%" stopColor="#FFF4AF" stopOpacity={0.95} />
          <Stop offset="100%" stopColor="#FFE8A6" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx={x} cy={y} r={radius * 3.5} fill={`url(#${id}halo)`} />
      <Circle cx={x} cy={y} r={radius} fill="#FFFBD5" />
    </>
  );
}

export function Birds({ transform, fill }: { transform: string; fill: string }) {
  return (
    <Path transform={transform} fill={fill}
      d="M0 7 Q6 5 10 9 Q13 3 21 3 Q14 5 11 12 Q7 8 0 7 M21 0 Q25 -1 28 1 Q31 -3 36 -2 Q31 -1 28 4 Q25 1 21 0 M29 14 Q33 13 36 16 Q38 12 44 12 Q39 13 36 18 Q33 15 29 14" />
  );
}

export function Glints({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`} fill="#FFFAC7">
      <Path opacity={0.7} d="M-28 0H28L-12 2H-23ZM-18 4H15L3 6H-20ZM-7 9H27L14 11H-12ZM-31 14H11L-24 16ZM-7 18H19L8 20H-15ZM-28 24H12L-13 26ZM-3 30H30L8 32H-7ZM-39 37H-2L-24 39ZM-12 44H15L8 46H-18ZM14 50H39L26 52ZM-30 59H3L-13 61Z" />
      <Path d="M18 10L19 15L24 16L19 17L18 22L17 17L12 16L17 15ZM-18 26L-17 31L-13 32L-17 33L-18 38L-19 33L-23 32L-19 31ZM7 48L8 51L11 52L8 53L7 56L6 53L3 52L6 51Z" />
    </G>
  );
}
