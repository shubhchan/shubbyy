import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioColors = {
  lightBg: '#f8f9fc',
  darkBg: '#13151b',
  lightSurface: '#ffffff',
  darkSurface: '#1c1f28',
  lightMuted: '#edeff6',
  darkMuted: '#252933',
  lightInk: '#171b28',
  darkInk: '#f1f2f7',
  lightSecondary: '#51596d',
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
    '--radius-element': '.5rem',
    '--radius-container': '.75rem',
    '--radius-page': '1rem',
  },
});
