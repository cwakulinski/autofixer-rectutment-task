import { View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Stop } from 'react-native-svg';

const iconPaths = {
  wheel: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 11l9 2 9-2m-9 2v8m-2-9a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
  gauge: 'M4.5 18a9 9 0 1 1 15 0Zm7.5-3 3.5-4.5M7 13h.01M12 9h.01M17 13h.01',
  drop: 'M12 3c-2.8 4.1-6 7.7-6 11a6 6 0 0 0 12 0c0-3.3-3.2-6.9-6-11Zm-3 11a3 3 0 0 0 3 3',
  calendar: 'M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 10 2 2 4-4',
  shield: 'M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Zm-3-10 2 2 4-4',
  check: 'm5 12 4 4L19 6',
  chart: 'M4 4v15h16M9 15v-3m4 3V9m4 6V6',
  chevron: 'm9 6 6 6-6 6',
  close: 'm6 6 12 12M18 6 6 18',
};

type IconName = keyof typeof iconPaths;

export function Icon({ name, color, size = 20 }: { name: IconName; color: string; size?: number }) {
  return (
    <View aria-hidden>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d={iconPaths[name]}
          fill="none"
          stroke={color}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

export function CarIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 112">
      <Defs>
        <LinearGradient id="body" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#9CCDE0" />
          <Stop offset="100%" stopColor="#387B9A" />
        </LinearGradient>
        <LinearGradient id="glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#204F68" />
          <Stop offset="100%" stopColor="#548BA5" />
        </LinearGradient>
      </Defs>
      <Path d="M37 99h147M71 106h59" stroke="#BCDAE6" strokeWidth={1} strokeLinecap="round" />
      <Ellipse cx={108} cy={95} rx={83} ry={5} fill="#C0DBE6" />
      <Path
        d="M23 63l29-5 24-17c5-3 10-4 16-4h30c7 0 12 2 17 6l20 15 18 2c7 1 12 6 13 12l1 9-6 6H21l-5-7 3-10z"
        fill="url(#body)"
        stroke="#27586F"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Path d="m60 58 19-14c4-3 8-4 13-4h30c6 0 10 2 14 5l16 13z" fill="url(#glass)" />
      <Path d="M105 41l-2 17m25-16 5 16" stroke="#A8CFE0" strokeWidth={1.5} />
      <Path d="M27 67c39-6 101-6 152-1M59 81h91" fill="none" stroke="#D3EAF2" strokeWidth={1.2} />
      <Path d="M91 67h9m27 0h8M23 73h12m134-5h15" stroke="#F0FBFF" strokeWidth={2} strokeLinecap="round" />
      <Circle cx={50} cy={86} r={13} fill="#203C4D" />
      <Circle cx={163} cy={86} r={13} fill="#203C4D" />
      <Circle cx={50} cy={86} r={7} fill="#D6E8EE" />
      <Circle cx={163} cy={86} r={7} fill="#D6E8EE" />
      <Circle cx={50} cy={86} r={3} fill="#6796AA" />
      <Circle cx={163} cy={86} r={3} fill="#6796AA" />
    </Svg>
  );
}

export function WrenchIllustration() {
  return (
    <View aria-hidden>
      <Svg width={72} height={72} viewBox="0 0 72 72">
        <Circle cx={36} cy={36} r={34} fill="#CDECF7" />
        <Circle cx={36} cy={36} r={25} fill="none" stroke="#EAF8FD" strokeWidth={1.5} />
        <Path
          d="M56 19a12 12 0 0 1-15 17L24 54a5 5 0 0 1-7-7l17-18a12 12 0 0 1 17-15l-7 7 2 5 5 1z"
          fill="#F2FBFF"
          stroke="#096081"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Circle cx={21} cy={50} r={1.8} fill="#096081" />
        <Path d="M15 22h8m-4-4v8m37 20v6m-3-3h6" stroke="#5297B1" strokeWidth={1.5} strokeLinecap="round" />
      </Svg>
    </View>
  );
}
