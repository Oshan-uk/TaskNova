import '@/global.css';
import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#29213D',
    background: '#F4F0FF',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EDE5FF',
    textSecondary: '#817794',
    primary: '#7952D6',
    cyan: '#7952D6',
    peach: '#F2E8FF',
    mint: '#E9E0FF',
    lavender: '#E5DAFF',
    border: '#E5DAFF',
    shadowLight: '#FFFFFF',
    shadowDark: '#D5C9ED',
    glass: 'rgba(255,255,255,0.68)',
    glassStrong: 'rgba(255,255,255,0.85)',
    glassBorder: 'rgba(255,255,255,0.8)',
    glassHighlight: 'rgba(255,255,255,0.55)',
    glow: '#B69CFF',
    gradientStart: '#F4F0FF',
    gradientMiddle: '#EDE5FF',
    gradientEnd: '#FFFFFF',
    success: '#55B98A',
    danger: '#E87991',
    warning: '#E5AD58',
  },
  dark: {
    text: '#F9F6FF',
    background: '#1B1730',
    backgroundElement: '#28223F',
    backgroundSelected: '#3A3156',
    textSecondary: '#C0B6D8',
    primary: '#AA91FF',
    cyan: '#C0ACFF',
    peach: '#493452',
    mint: '#304747',
    lavender: '#3A3156',
    border: '#51466D',
    shadowLight: '#44395F',
    shadowDark: '#110D20',
    glass: 'rgba(55,45,82,0.82)',
    glassStrong: 'rgba(65,53,96,0.94)',
    glassBorder: 'rgba(192,172,255,0.24)',
    glassHighlight: 'rgba(220,205,255,0.16)',
    glow: '#AA91FF',
    gradientStart: '#1B1730',
    gradientMiddle: '#28223F',
    gradientEnd: '#352B50',
    success: '#75D6A8',
    danger: '#FF91A5',
    warning: '#F0C47C',
  },
} as const;

export type ThemeMode = 'light' | 'dark' | 'system';
export type ThemeColor = keyof typeof Colors.light;

export const GlassShadows = {
  light: {
    card: {
      shadowColor: '#7952D6',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 18,
      elevation: 6,
    },
    glow: {
      shadowColor: '#9B7BFF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.28,
      shadowRadius: 14,
      elevation: 5,
    },
  },
  dark: {
    card: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 5,
    },
    glow: {
      shadowColor: '#AA91FF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.32,
      shadowRadius: 16,
      elevation: 6,
    },
  },
} as const;

export const NeumorphicShadows = {
  light: {
    raised: {
      shadowColor: '#A3B1C6',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    highlight: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: -3, height: -3 },
      shadowOpacity: 0.5,
      shadowRadius: 6,
      elevation: 0,
    },
    pressed: {
      shadowColor: '#A3B1C6',
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 2,
    },
  },
  dark: {
    raised: {
      shadowColor: '#110D20',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    highlight: {
      shadowColor: '#51466D',
      shadowOffset: { width: -3, height: -3 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 0,
    },
    pressed: {
      shadowColor: '#110D20',
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 2,
    },
  },
} as const;

export const CyanGlow = {
  shadowColor: '#9B7BFF',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.35,
  shadowRadius: 12,
  elevation: 6,
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({
  ios: 50,
  android: 80,
}) ?? 0;

export const MaxContentWidth = 800;