import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#3E414B',
    background: '#EAE9E8',
    backgroundElement: '#F1F0EF',
    backgroundSelected: '#DCDDE1',

    
    textSecondary: '#85858D',

    
    primary: '#A9D5F2',
    cyan: '#55CFE0',

    
    peach: '#F6D0C6',
    mint: '#C5E7DC',
    lavender: '#DCD2F1',

    
    border: '#E1E0DF',
    shadowLight: '#FFFFFF',
    shadowDark: '#C5C4C3',

    
    success: '#67BFA0',
    danger: '#E88787',
    warning: '#E8B96B',
  },

  dark: {
    text: '#F1F3F7',
    background: '#171B22',
    backgroundElement: '#222833',
    backgroundSelected: '#303846',

    
    textSecondary: '#A0A8B5',

    
    primary: '#75BDE8',
    cyan: '#42D6E8',

    
    peach: '#493A3B',
    mint: '#29463F',
    lavender: '#39344F',

    
    border: '#303846',
    shadowLight: '#2C3440',
    shadowDark: '#10141A',

    
    success: '#65C7A2',
    danger: '#F08080',
    warning: '#E8B96B',
  },
} as const;



export type ThemeMode = 'light' | 'dark' | 'system';

export type ThemeColor = keyof typeof Colors.light;



export const NeumorphicShadows = {
  light: {
    raised: {
      shadowColor: '#A3B1C6',
      shadowOffset: { width: 7, height: 7 },
      shadowOpacity: 0.65,
      shadowRadius: 12,
      elevation: 7,
    },
    highlight: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: -7, height: -7 },
      shadowOpacity: 0.95,
      shadowRadius: 12,
      elevation: 0,
    },
    pressed: {
      shadowColor: '#A3B1C6',
      shadowOffset: { width: 3, height: 3 },
      shadowOpacity: 0.45,
      shadowRadius: 5,
      elevation: 2,
    },
  },
  dark: {
    raised: {
      shadowColor: '#080B10',
      shadowOffset: { width: 7, height: 7 },
      shadowOpacity: 0.8,
      shadowRadius: 12,
      elevation: 7,
    },
    highlight: {
      shadowColor: '#35404F',
      shadowOffset: { width: -5, height: -5 },
      shadowOpacity: 0.7,
      shadowRadius: 10,
      elevation: 0,
    },
    pressed: {
      shadowColor: '#080B10',
      shadowOffset: { width: 3, height: 3 },
      shadowOpacity: 0.6,
      shadowRadius: 5,
      elevation: 2,
    },
  },
} as const;

export const CyanGlow = {
  shadowColor: '#42D6E8',
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 0.5,
  shadowRadius: 12,
  elevation: 8,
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