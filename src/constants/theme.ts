import '@/global.css';
import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#21183D',
    background: '#F8F6FF',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EEE8FF',
    textSecondary: '#81769F',
    primary: '#5B35E8',
    cyan: '#7657F5',
    peach: '#F4EAFF',
    mint: '#EAE5FF',
    lavender: '#E5DCFF',
    border: '#E8E1F8',
    shadowLight: '#FFFFFF',
    shadowDark: '#D8CFF0',
    glass: 'rgba(255,255,255,0.72)',
    glassStrong: 'rgba(255,255,255,0.91)',
    glassBorder: 'rgba(255,255,255,0.88)',
    glassHighlight: 'rgba(255,255,255,0.65)',
    glow: '#A58BFF',
    gradientStart: '#F8F6FF',
    gradientMiddle: '#EEE8FF',
    gradientEnd: '#FFFFFF',
    success: '#43B985',
    danger: '#E76F91',
    warning: '#E6A94F',
  },
  dark: {
    text: '#F9F6FF',
    background: '#17122B',
    backgroundElement: '#241C40',
    backgroundSelected: '#382A61',
    textSecondary: '#C2B6E0',
    primary: '#A58BFF',
    cyan: '#BDAAFF',
    peach: '#493452',
    mint: '#304747',
    lavender: '#382A61',
    border: '#514276',
    shadowLight: '#443568',
    shadowDark: '#0D091A',
    glass: 'rgba(49,38,79,0.84)',
    glassStrong: 'rgba(60,46,96,0.94)',
    glassBorder: 'rgba(184,163,255,0.25)',
    glassHighlight: 'rgba(220,205,255,0.16)',
    glow: '#A58BFF',
    gradientStart: '#17122B',
    gradientMiddle: '#241C40',
    gradientEnd: '#352653',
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
      shadowColor: '#5B35E8',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 18,
      elevation: 6,
    },
    glow: {
      shadowColor: '#7657F5',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 15,
      elevation: 5,
    },
  },
  dark: {
    card: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.3,
      shadowRadius: 16,
      elevation: 5,
    },
    glow: {
      shadowColor: '#A58BFF',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.35,
      shadowRadius: 16,
      elevation: 6,
    },
  },
} as const;

export const NeumorphicShadows = {
  light: {
    raised: {
      shadowColor: '#B7ACD1',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    highlight: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: -3, height: -3 },
      shadowOpacity: 0.6,
      shadowRadius: 6,
      elevation: 0,
    },
    pressed: {
      shadowColor: '#B7ACD1',
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 2,
    },
  },
  dark: {
    raised: {
      shadowColor: '#0D091A',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    highlight: {
      shadowColor: '#514276',
      shadowOffset: { width: -3, height: -3 },
      shadowOpacity: 0.3,
      shadowRadius: 6,
      elevation: 0,
    },
    pressed: {
      shadowColor: '#0D091A',
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 2,
    },
  },
} as const;

export const CyanGlow = {
  shadowColor: '#7657F5',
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