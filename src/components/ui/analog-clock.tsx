import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Line,
  Text as SvgText,
} from 'react-native-svg';
import { useTaskNovaTheme } from '@/contexts/theme-context';

type AnalogClockProps = {
  size?: number;
};

export default function AnalogClock({ size = 150 }: AnalogClockProps) {
  const { colors, theme } = useTaskNovaTheme();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const center = size / 2;
  const radius = size * 0.43;

  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const getPoint = (value: number, length: number) => {
    const angle = (value * 30 - 90) * (Math.PI / 180);

    return {
      x: center + Math.cos(angle) * length,
      y: center + Math.sin(angle) * length,
    };
  };

  const hourPoint = getPoint(hours, radius * 0.48);
  const minutePoint = getPoint(minutes / 5, radius * 0.68);
  const secondPoint = getPoint(seconds / 5, radius * 0.78);

  const timeText = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const dateText = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill={colors.backgroundElement}
          fillOpacity={theme === 'dark' ? 0.55 : 0.7}
          stroke={colors.glassBorder}
          strokeWidth={1.5}
        />

        <Circle
          cx={center}
          cy={center}
          r={radius * 0.91}
          fill="none"
          stroke={colors.glow}
          strokeOpacity={0.35}
          strokeWidth={1}
        />

        {Array.from({ length: 60 }, (_, index) => {
          const angle = (index * 6 - 90) * (Math.PI / 180);
          const isMajor = index % 5 === 0;
          const outer = radius * 0.86;
          const inner = radius * (isMajor ? 0.76 : 0.82);

          return (
            <Line
              key={index}
              x1={center + Math.cos(angle) * inner}
              y1={center + Math.sin(angle) * inner}
              x2={center + Math.cos(angle) * outer}
              y2={center + Math.sin(angle) * outer}
              stroke={isMajor ? colors.primary : colors.textSecondary}
              strokeWidth={isMajor ? 2 : 1}
              strokeLinecap="round"
              opacity={isMajor ? 1 : 0.45}
            />
          );
        })}

        {Array.from({ length: 12 }, (_, index) => {
          const angle = (index * 30 - 90) * (Math.PI / 180);
          const number = index === 0 ? 12 : index;
          const distance = radius * 0.65;

          return (
            <SvgText
              key={number}
              x={center + Math.cos(angle) * distance}
              y={center + Math.sin(angle) * distance + size * 0.025}
              fill={colors.text}
              fontSize={size * 0.075}
              fontWeight="600"
              textAnchor="middle"
            >
              {number}
            </SvgText>
          );
        })}

        <Line
          x1={center}
          y1={center}
          x2={hourPoint.x}
          y2={hourPoint.y}
          stroke={colors.text}
          strokeWidth={size * 0.035}
          strokeLinecap="round"
        />

        <Line
          x1={center}
          y1={center}
          x2={minutePoint.x}
          y2={minutePoint.y}
          stroke={colors.primary}
          strokeWidth={size * 0.022}
          strokeLinecap="round"
        />

        <Line
          x1={center}
          y1={center}
          x2={secondPoint.x}
          y2={secondPoint.y}
          stroke={colors.danger}
          strokeWidth={size * 0.009}
          strokeLinecap="round"
        />

        <Circle
          cx={center}
          cy={center}
          r={size * 0.035}
          fill={colors.primary}
        />

        <Circle
          cx={center}
          cy={center}
          r={size * 0.012}
          fill={colors.backgroundElement}
        />
      </Svg>

      <Text style={[styles.time, { color: colors.text }]}>
        {timeText}
      </Text>

      <Text style={[styles.date, { color: colors.textSecondary }]}>
        {dateText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  time: {
    fontSize: 19,
    fontWeight: '700',
    marginTop: 8,
    letterSpacing: 1,
  },
  date: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 3,
  },
});