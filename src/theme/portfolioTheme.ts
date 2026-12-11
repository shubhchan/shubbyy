import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioColors = {
  lightBg: '#f6f6f5',
  darkBg: '#121212',
  lightSurface: '#ffffff',
  darkSurface: '#1b1b1b',
  lightMuted: '#ededeb',
  darkMuted: '#222222',
  lightInk: '#141413',
  darkInk: '#f2f2f0',
  lightSecondary: '#5c5c59',
  darkSecondary: '#9a9a95',
  lightBorder: '#e3e3e0',
  darkBorder: '#2b2b29',
  lightBorderStrong: '#ccccca',
  darkBorderStrong: '#444441',
  lightAccent: '#c2410c',
  darkAccent: '#ff8a3d',
  lightAccentMuted: '#fdf0e8',
  darkAccentMuted: '#2d1f16',
};

const {
  lightBg,
  darkBg,
  lightSurface,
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

const sansFallbacks =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  typography: {
    body: {
      family: 'Inter Variable',
      fallbacks: sansFallbacks,
    },
    heading: {
      family: 'Hanken Grotesk Variable',
      fallbacks: sansFallbacks,
    },
  },
  localTokens: {
    '--color-portfolio-active': [lightAccent, darkAccent],
  },
  tokens: {
    '--color-background-body': [lightBg, darkBg],
    '--color-background-surface': [lightSurface, darkSurface],
    '--color-background-card': [lightSurface, darkSurface],
    '--color-background-popover': [lightSurface, '#1e1e1e'],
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
    '--radius-element': '.5rem',
    '--radius-container': '.75rem',
    '--radius-page': '1rem',
  },
});
