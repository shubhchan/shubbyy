import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioColors = {
  ink: '#0a0908',
  slate: '#22333b',
  sand: '#eae0d5',
  tan: '#c6ac8f',
  walnut: '#5e503f',
};

const { ink, slate, sand, tan, walnut } = portfolioColors;

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  localTokens: {
    '--color-portfolio-active': ['#b13900', '#ff8a38'],
    '--color-portfolio-highlight': ['#e95300', '#ff8a38'],
  },
  tokens: {
    '--color-background-body': [sand, ink],
    '--color-background-surface': ['#f5efe8', slate],
    '--color-background-card': ['#f5efe8', slate],
    '--color-background-popover': ['#f5efe8', slate],
    '--color-background-muted': ['#e0d1c0', '#19252b'],
    '--color-text-primary': [ink, sand],
    '--color-text-secondary': [walnut, '#d1bfae'],
    '--color-text-accent': [walnut, tan],
    '--color-accent': [walnut, tan],
    '--color-on-accent': [sand, ink],
    '--color-icon-accent': [walnut, tan],
    '--color-accent-muted': [tan, '#3a3330'],
    '--color-border': ['#c8b7a6', '#49606a'],
    '--color-border-emphasized': [tan, '#69808a'],
    '--color-border-control': [walnut, tan],
    '--radius-inner': '.2rem',
    '--radius-element': '.3rem',
    '--radius-container': '.45rem',
    '--radius-page': '.55rem',
  },
});
