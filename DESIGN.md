---
name: shubbyy.com
description: Shubham Chandok’s developer portfolio
colors:
  light-canvas: "#eae0d5"
  dark-canvas: "#0a0908"
  light-surface: "#f5efe8"
  dark-surface: "#22333b"
  light-muted: "#e0d1c0"
  dark-muted: "#19252b"
  light-ink: "#0a0908"
  dark-ink: "#eae0d5"
  light-secondary: "#5e503f"
  dark-secondary: "#d1bfae"
  light-rule: "#c8b7a6"
  dark-rule: "#49606a"
  light-action: "#5e503f"
  dark-action: "#c6ac8f"
  light-on-action: "#eae0d5"
  dark-on-action: "#0a0908"
  light-accent: "#5e503f"
  dark-accent: "#c6ac8f"
  light-action-secondary: "#0000000f"
  light-accent-wash: "color-mix(in srgb, #5e503f 14%, #f5efe8)"
  dark-action-secondary: "#ffffff1a"
  dark-accent-wash: "color-mix(in srgb, #c6ac8f 14%, #22333b)"
typography:
  display:
    fontFamily: "\"JetBrains Mono Variable\", ui-monospace, \"SF Mono\", Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
    fontSize: "clamp(2.45rem, 6vw, 5rem)"
    fontWeight: 670
    lineHeight: 1.06
    letterSpacing: "-.035em"
  heading:
    fontFamily: "\"JetBrains Mono Variable\", ui-monospace, \"SF Mono\", Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
    fontSize: "clamp(1.65rem, 3.35vw, 3rem)"
    fontWeight: 640
    lineHeight: 1.06
    letterSpacing: "-.035em"
  feature:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 5.8vw, 5.3rem)"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-.035em"
  title:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.24rem"
    fontWeight: 680
    lineHeight: 1.06
    letterSpacing: "-.035em"
  lead:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.08rem, 1.75vw, 1.32rem)"
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: ".84rem"
  chrome:
    fontFamily: "\"JetBrains Mono Variable\", ui-monospace, \"SF Mono\", Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
  terminal:
    fontFamily: "\"JetBrains Mono Variable\", ui-monospace, \"SF Mono\", Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace"
    fontSize: ".86rem"
    lineHeight: 1.6
rounded:
  inner: ".2rem"
  element: ".3rem"
  container: ".45rem"
  page: ".55rem"
  full: "9999px"
spacing:
  gutter: "clamp(1rem, 4vw, 4rem)"
  section: "clamp(var(--spacing-5), 3.5vw, var(--spacing-12))"
  spacing-1: ".25rem"
  spacing-2: ".5rem"
components:
  button-primary:
    backgroundColor: "{colors.light-action}"
    textColor: "{colors.light-on-action}"
    rounded: "{rounded.element}"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "{colors.light-action-secondary}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.element}"
    height: "2.75rem"
  navigation-link:
    textColor: "{colors.light-secondary}"
    height: "2.75rem"
  technology-label:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.inner}"
  featured-project:
    backgroundColor: "{colors.light-accent-wash}"
    typography: "{typography.feature}"
    rounded: "{rounded.page}"
  architecture-node:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-ink}"
    rounded: "{rounded.element}"
    padding: ".3rem .55rem"
  terminal-panel:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-ink}"
    typography: "{typography.terminal}"
    rounded: "{rounded.element}"
---

# Design System for shubbyy.com

## Overview

The portfolio opens with Shubham Chandok’s name, his role, and a route into the work. The Calmly dashboard provides the first close look at a project. Warm neutral terminal styling and section-specific Hairline figures carry the visual identity across the portfolio.

- JetBrains Mono for page and section headings. Figtree for navigation, labels, reading text, controls, and project titles.
- Sand and slate surfaces with walnut and tan accents. Burnt orange marks hover, focus, and selected controls.
- Real product imagery, ruled project rows, and Hairline illustrations matched to each section.

## Colors

The shared layout loads the portfolio extension of Astryx Neutral. Its semantic tokens use sand and walnut in light mode, and ink, slate, and tan in dark mode. The accent identifies current navigation, focus, and hover. A fourteen-percent accent wash against the panel marks selected controls and frames the Calmly project. Primary actions use the accent fill and contrasting action text. Use the visitor’s system theme on first visit and carry their chosen theme across route changes.

## Typography

JetBrains Mono Variable sets page titles and section headings. Figtree sets the brand, navigation, labels, reading text, project titles, and form controls. Body copy uses a 1.6 line height, and long descriptions and case-study sections use a 64ch measure. The developer terminal output uses JetBrains Mono Variable.

## Layout

The shared page wrapper caps at 85rem with fluid gutters. The Home introduction places the name above the role, summary, actions, and terminal figure. The project index opens with the Calmly dashboard screenshot beside its title and metadata. Compact ruled rows follow. About, Contact, architecture, and case-study sections align headings and content in columns at wider widths. At 47.5rem, split sections stack, the terminal figure sits below the Home introduction, and the Calmly screenshot moves above its copy. At 30.625rem, header navigation wraps and architecture nodes stack.

## Elevation & Depth

Fine rules separate sections and repeated rows. Surface fills give the brief builder and terminal their own boundaries. The accent wash frames the Calmly screenshot. A tinted surface marks the selected architecture node and brief choice. Show a visible focus outline and honor reduced-motion preferences for route transitions and decorative motion.

## Shapes

Use Astryx inner corners for technology labels, element corners for architecture controls and the terminal, and page corners for the featured frame and full case-study screenshots. At wider widths the feature image uses container corners along its inner edge. The theme toggle uses the full radius.

## Components

- **Navigation and actions.** Use route links with an explicit current page, a skip link, and a labeled theme toggle. Use Astryx primary buttons for the primary actions and secondary buttons for supporting actions.
- **Project index.** The Calmly entry uses the real Today dashboard screenshot. Keep other entries compact and linked to their case-study routes.
- **Architecture.** Pair the How I build heading with the Hairline Hub. The three pressed-state node buttons and the live detail beneath them communicate the architecture.
- **Hairline illustrations.** Use TerminalFigure for the section-specific Hairline drawings. Larger figures accompany the Home introduction and case-study headers. Compact figures sit beside section headings, and a keyboard accompanies the developer terminal. Figures rest until a visitor interacts with them.
- **Disclosures.** Skills uses Hairline’s Stack figure and a native accordion. The developer terminal starts closed and uses labeled commands and monospace output. Where supported, disclosure content expands and fades in with reduced-motion support.
- **Contact brief.** Group project type and timeline choices with visible pressed states. Update the summary and prefilled email link as choices change.

## Do's and Don'ts

- Use firsthand product screenshots for public personal projects and give meaningful images descriptive alternative text.
- Keep client identities, company names, and private screenshots out of professional case studies. Describe their workflows and outcomes.
- Preserve keyboard access, visible focus, live status updates, and reduced-motion preferences.
- Use Astryx component props and the imported theme’s semantic tokens. For palette or control-wide changes, extend the theme.
