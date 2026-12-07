/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';


export const BrandColors = {
  petrol: '#19343B',
  teal: '#6D9990',
  ivory: '#F5F3EC',
  charcoal: '#252F30',
  sage: '#DFE9E2',
  white: '#FFFFFF',
  muted: '#78817D',
  border: '#E3E4DC',
  errorBackground: '#F9E9E7',
  errorText: '#963F38',
} as const;

export const Colors = {
  light: {
    text: BrandColors.charcoal,
    background: BrandColors.ivory,
    backgroundElement: BrandColors.white,
    backgroundSelected: BrandColors.sage,
    textSecondary: BrandColors.muted,
  },
  dark: {
    text: '#FFFFFF',
    background: '#19343B',
    backgroundElement: '#25434A',
    backgroundSelected: '#35565C',
    textSecondary: '#C4D1CD',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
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

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
