import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioColors = {
  ink: '#23291d',
  darkSurface: '#32382a',
  cream: '#fefae0',
  paleOlive: '#e9edc9',
  sage: '#ccd5ae',
  paleTan: '#faedcd',
  tan: '#d4a373',
  olive: '#4c593b',
};

const { ink, darkSurface, cream, paleOlive, sage, paleTan, tan, olive } = portfolioColors;

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  localTokens: {
    '--color-portfolio-active': ['#b83d00', '#ff8a38'],
    '--color-portfolio-highlight': ['#ff630a', '#ff832f'],
    '--color-portfolio-illustration-edge': ['#74805e', '#a6af89'],
  },
  tokens: {
    '--color-background-body': [cream, ink],
    '--color-background-surface': ['#fffdf0', darkSurface],
    '--color-background-card': [paleTan, darkSurface],
    '--color-background-popover': ['#fffdf0', darkSurface],
    '--color-background-muted': [paleOlive, '#2b3124'],
    '--color-text-primary': ['#2b3023', cream],
    '--color-text-secondary': ['#515842', sage],
    '--color-text-accent': [olive, sage],
    '--color-accent': [olive, sage],
    '--color-on-accent': [cream, ink],
    '--color-icon-accent': [olive, sage],
    '--color-accent-muted': [paleOlive, darkSurface],
    '--color-border': ['#b5b58f', '#62694f'],
    '--color-border-emphasized': [tan, '#a6af89'],
    '--color-border-control': [olive, sage],
    '--radius-inner': '.2rem',
    '--radius-element': '.3rem',
    '--radius-container': '.45rem',
    '--radius-page': '.55rem',
  },
});
