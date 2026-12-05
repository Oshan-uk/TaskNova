import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { useTaskNovaTheme } from '@/contexts/theme-context';

type AnalogClockProps = {
  size?: number;
};

const C = 100;

const HOUR_HAND = 'M96 114 L97 100 L96.5 62 L100 50 L103.5 62 L103 100 L104 114 Q100 117 96 114 Z';
const MINUTE_HAND = 'M97 118 L98 100 L98.2 36 L100 24 L101.8 36 L102 100 L103 118 Q100 120 97 118 Z';
const SECOND_HAND = 'M99.1 126 L99.65 20 L100.35 20 L100.9 126 Z';

export default function AnalogClock({ size = 220 }: AnalogClockProps) {
  const { colors, theme } = useTaskNovaTheme();
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;

  const rotate = (angle: number) => `rotate(${angle} ${C} ${C})`;
  const shadow = (angle: number, offset: number) =>
    `translate(${offset} ${offset * 1.5}) ${rotate(angle)}`;

  const timeText = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const dateText = time.toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
          <LinearGradient id="bezel" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#ffffff" />
            <Stop offset="0.25" stopColor="#b9bec6" />
            <Stop offset="0.5" stopColor="#f1f3f5" />
            <Stop offset="0.75" stopColor="#7d838d" />
            <Stop offset="1" stopColor="#d5d9de" />
          </LinearGradient>
          <LinearGradient id="innerBezel" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#5f656e" />
            <Stop offset="0.5" stopColor="#c9cdd3" />
            <Stop offset="1" stopColor="#ffffff" />
          </LinearGradient>
          <RadialGradient id="face" cx="100" cy="85" r="105" gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor="#f6efff" />
            <Stop offset="0.7" stopColor="#e6d6fa" />
            <Stop offset="1" stopColor="#cbb2ec" />
          </RadialGradient>
          <RadialGradient id="cap" cx="98" cy="97" r="9" gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor="#ffffff" />
            <Stop offset="0.5" stopColor="#b9bec6" />
            <Stop offset="1" stopColor="#4d525a" />
          </RadialGradient>
          <LinearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
            <Stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </LinearGradient>
        </Defs>

        <Circle cx={C} cy={C} r={98} fill="url(#bezel)" />
        <Circle cx={C} cy={C} r={97.5} fill="none" stroke="#6b7079" strokeWidth={1} />
        <Circle cx={C} cy={C} r={90} fill="url(#innerBezel)" />
        <Circle cx={C} cy={C} r={86} fill="url(#face)" />
        <Circle cx={C} cy={C} r={86} fill="none" stroke="#000000" strokeOpacity={0.18} strokeWidth={1.5} />

        {Array.from({ length: 60 }, (_, i) => {
          const isHour = i % 5 === 0;

          return (
            <Line
              key={i}
              x1={C}
              y1={18}
              x2={C}
              y2={isHour ? 27 : 22}
              stroke="#1c1e22"
              strokeWidth={isHour ? 2.6 : 0.8}
              transform={rotate(i * 6)}
            />
          );
        })}

        {Array.from({ length: 12 }, (_, i) => {
          const number = i + 1;
          const angle = (number * 30 - 90) * (Math.PI / 180);

          return (
            <SvgText
              key={number}
              x={C + Math.cos(angle) * 61}
              y={C + Math.sin(angle) * 61 + 5.5}
              fill="#1c1e22"
              fontSize={16}
              fontWeight="700"
              textAnchor="middle"
            >
              {number}
            </SvgText>
          );
        })}

        <Path d={HOUR_HAND} fill="#000000" fillOpacity={0.2} transform={shadow(hours * 30, 1.5)} />
        <Path d={HOUR_HAND} fill="#1c1e22" transform={rotate(hours * 30)} />

        <Path d={MINUTE_HAND} fill="#000000" fillOpacity={0.18} transform={shadow(minutes * 6, 2.5)} />
        <Path d={MINUTE_HAND} fill="#2b2e34" transform={rotate(minutes * 6)} />

        <Path d={SECOND_HAND} fill="#000000" fillOpacity={0.15} transform={shadow(seconds * 6, 3.5)} />
        <G transform={rotate(seconds * 6)}>
          <Path d={SECOND_HAND} fill="#c8102e" />
          <Circle cx={C} cy={118} r={3.5} fill="#c8102e" />
        </G>

        <Circle cx={C} cy={C} r={6.5} fill="url(#cap)" />
        <Circle cx={C} cy={C} r={2} fill="#c8102e" />

        <Ellipse cx={C} cy={58} rx={66} ry={40} fill="url(#glass)" opacity={0.45} />
      </Svg>

      <View
        style={[
          styles.digital,
          {
            backgroundColor: colors.background,
            boxShadow: theme === 'dark'
              ? '1px 1px 14px rgba(1,1,1,0.55)'
              : '1px 1px 14px rgba(120,135,160,0.40)',
          },
        ]}
      >
        <Text style={[styles.time, { color: colors.text }]}>{timeText}</Text>
        <Text style={[styles.date, { color: colors.textSecondary }]}>{dateText}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  digital: {
    marginTop: 22,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 22,
    alignItems: 'center',
    shadowColor: '#321064',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  time: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 1.5,
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(50, 16, 100, 0.45)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  date: {
    fontSize: 13,
    marginTop: 4,
  },
});