---
name: shubbyy.com
description: Shubham Chandok’s developer portfolio
colors:
  light-bg: "#f8f9fc"
  dark-bg: "#13151b"
  light-surface: "#ffffff"
  dark-surface: "#1c1f28"
  light-muted: "#edeff6"
  dark-muted: "#252933"
  light-ink: "#171b28"
  dark-ink: "#f1f2f7"
  light-secondary: "#51596d"
  dark-secondary: "#acb3c5"
  light-border: "#dce0eb"
  dark-border: "#343a49"
  light-border-strong: "#bfc6d8"
  dark-border-strong: "#525b70"
  light-accent: "#b83a06"
  dark-accent: "#ff812c"
  light-accent-muted: "#fff0e5"
  dark-accent-muted: "#302017"
typography:
  display:
    fontFamily: Hanken Grotesk Variable
    fontSize: "clamp(2.5rem, 6vw, 5.5rem)"
    fontWeight: 650
    lineHeight: .98
    letterSpacing: "-.04em"
  case-title:
    fontFamily: Hanken Grotesk Variable
    fontSize: "clamp(2.35rem, 5.2vw, 4.75rem)"
  section:
    fontFamily: Hanken Grotesk Variable
    fontSize: "clamp(1.3rem, 2.1vw, 1.75rem)"
  feature:
    fontFamily: Hanken Grotesk Variable
    fontSize: "clamp(1.65rem, 3.4vw, 3rem)"
  project:
    fontFamily: Hanken Grotesk Variable
    fontSize: "clamp(1.18rem, 1.65vw, 1.4rem)"
  lead:
    fontFamily: Inter Variable
    fontSize: "clamp(1rem, 1.5vw, 1.25rem)"
    lineHeight: 1.55
  body:
    fontFamily: Inter Variable
    fontSize: "1rem"
    lineHeight: 1.6
rounded:
  inner: ".375rem"
  element: ".5rem"
  container: ".75rem"
  page: "1rem"
spacing:
  gutter: "clamp(var(--spacing-4), 4vw, 3rem)"
  section: "clamp(var(--spacing-6), 4.5vw, var(--spacing-12))"
---

# Design system for shubbyy.com

## Layout

The homepage opens with Shubham Chandok’s name and role. Ruthless Launcher leads the bento grid in a full-width tile with its download metric. Each tile shows a short description and a directional arrow. The résumé download sits below Contact.

The shared wrapper caps at 72rem with fluid gutters. At 47.5rem the project grid uses two columns and split sections stack. At 36rem the projects stack in one column. The cat sits in the header on desktop and mobile.

## Color and type

The portfolio extends Astryx Neutral through `src/theme/portfolioTheme.ts`. Cool neutrals support both themes. Orange marks the download metric, directional cues, hover, and keyboard focus. Hanken Grotesk sets headings, while Inter handles body text and labels.

## Interaction

Use full-row links in the project index. On hover and keyboard focus, the border identifies the target and the arrow eases in the direction of travel. Reduced-motion preferences remove arrow movement while preserving focus and color feedback.

A single illustration moves between Experience, Education, Skills, and Contact. The Hairline laptop, magnifying glass, and call stack respond to the pointer. The Contact envelope opens on hover. On wide screens, Experience, Skills, and Contact center their figures vertically to the left of the content. Pointer entry, keyboard focus, and scrolling select the section. At narrow widths the figures sit beside their headings. With reduced motion, the figure changes position and shape immediately and rests in place.

## Case studies

Keep professional project titles generic and omit client identities and private imagery. Use original names for personal projects. Give meaningful public screenshots descriptive alternative text. Keep back and next links explicit so readers can browse related work.
