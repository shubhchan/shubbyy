import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioColors = {
  lightBg: '#f8f9fc',
  darkBg: '#13151b',
  lightSurface: '#ffffff',
  lightCard: '#eef2f8',
  darkSurface: '#1c1f28',
  lightMuted: '#edeff6',
  darkMuted: '#252933',
  lightInk: '#171b28',
  darkInk: '#f1f2f7',
  lightSecondary: '#434c60',
  darkSecondary: '#acb3c5',
  lightBorder: '#dce0eb',
  darkBorder: '#343a49',
  lightBorderStrong: '#bfc6d8',
  darkBorderStrong: '#525b70',
  lightAccent: '#b83a06',
  darkAccent: '#ff812c',
  lightAccentMuted: '#fff0e5',
  darkAccentMuted: '#302017',
};

const {
  lightBg,
  darkBg,
  lightSurface,
  lightCard,
  darkSurface,
  lightMuted,
  darkMuted,
  lightInk,
  darkInk,
  lightSecondary,
  darkSecondary,
  lightBorder,
  darkBorder,
  lightBorderStrong,
  darkBorderStrong,
  lightAccent,
  darkAccent,
  lightAccentMuted,
  darkAccentMuted,
} = portfolioColors;

const portfolioTypeface = {
  family: 'JetBrains Mono Variable',
  fallbacks: 'ui-monospace, "Cascadia Code", Consolas, monospace',
};
const cornerRadius = '0';

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  typography: {
    body: portfolioTypeface,
    heading: portfolioTypeface,
  },
  localTokens: {
    '--color-portfolio-active': [lightAccent, darkAccent],
    '--color-project-gutter': ['#24252b', '#0d1017'],
    '--color-project-rose': ['#f5dce9', '#35232f'],
    '--color-project-mint': ['#dcebd6', '#20352d'],
    '--color-project-slate': ['#e0e7ef', '#263243'],
    '--color-project-lilac': ['#e8e1f9', '#2e2845'],
    '--color-project-lemon': ['#f5efc7', '#383523'],
    '--color-project-peach': ['#f4dfd3', '#3c2b24'],
  },
  tokens: {
    '--color-background-body': [lightBg, darkBg],
    '--color-background-surface': [lightSurface, darkSurface],
    '--color-background-card': [lightCard, darkSurface],
    '--color-background-popover': [lightSurface, darkSurface],
    '--color-background-muted': [lightMuted, darkMuted],
    '--color-text-primary': [lightInk, darkInk],
    '--color-text-secondary': [lightSecondary, darkSecondary],
    '--color-text-accent': [lightAccent, darkAccent],
    '--color-accent': [lightAccent, darkAccent],
    '--color-on-accent': [lightSurface, darkBg],
    '--color-icon-accent': [lightAccent, darkAccent],
    '--color-accent-muted': [lightAccentMuted, darkAccentMuted],
    '--color-border': [lightBorder, darkBorder],
    '--color-border-emphasized': [lightBorderStrong, darkBorderStrong],
    '--color-border-control': ['#8a8a86', '#666663'],
    '--radius-inner': '.375rem',
    '--radius-element': cornerRadius,
    '--radius-container': cornerRadius,
    '--radius-page': cornerRadius,
  },
});
