---
name: shubbyy.com
description: Shubham Chandok’s developer portfolio
colors:
  light-bg: "#f8f9fc"
  dark-bg: "#13151b"
  light-surface: "#ffffff"
  light-card: "#eef2f8"
  dark-surface: "#1c1f28"
  light-muted: "#edeff6"
  dark-muted: "#252933"
  light-ink: "#171b28"
  dark-ink: "#f1f2f7"
  light-secondary: "#434c60"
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
    fontFamily: JetBrains Mono Variable
    fontSize: "clamp(2.5rem, 6vw, 5.5rem)"
    fontWeight: 650
    lineHeight: .98
    letterSpacing: "-.04em"
  case-title:
    fontFamily: JetBrains Mono Variable
    fontSize: "clamp(2.35rem, 5.2vw, 4.75rem)"
  section:
    fontFamily: JetBrains Mono Variable
    fontSize: "clamp(1.3rem, 2.1vw, 1.75rem)"
  feature:
    fontFamily: JetBrains Mono Variable
    fontSize: "clamp(1.5rem, 3vw, 2.6rem)"
  project:
    fontFamily: JetBrains Mono Variable
    fontSize: "clamp(1.18rem, 1.65vw, 1.4rem)"
  lead:
    fontFamily: JetBrains Mono Variable
    fontSize: "clamp(1rem, 1.5vw, 1.25rem)"
    lineHeight: 1.55
  body:
    fontFamily: JetBrains Mono Variable
    fontSize: "1rem"
    lineHeight: 1.6
rounded:
  inner: ".375rem"
  element: "0"
  container: "0"
  page: "0"
spacing:
  gutter: "clamp(var(--spacing-4), 4vw, 3rem)"
  section: "clamp(var(--spacing-6), 4.5vw, var(--spacing-12))"
---

# Design system for shubbyy.com

## Layout

The homepage opens with Shubham Chandok’s name and role. Ruthless Launcher occupies the largest tile at the center of the bento grid and shows its Play Store download count. Calmly occupies the next-largest tile to its left. The résumé download sits below Contact.

The shared wrapper caps at 72rem with fluid gutters. Below 56rem the grid uses two columns, with Ruthless Launcher spanning both. From 24rem through 36rem, the middle four cards form a staggered grid and arrows sit beside project metadata. Below 24rem the grid uses one column. Split sections stack at 47.5rem. The cat sits in the header on desktop and mobile.

## Color and type

The portfolio extends Astryx Neutral through `src/theme/portfolioTheme.ts`. Cool neutrals support both themes. Orange marks the download metric, directional cues, hover, and keyboard focus. JetBrains Mono sets headings, body text, and labels.
Project tiles use solid color blocks with dark gutters. Shared cards have a cool tint in light mode. Cards, screenshots, and buttons have square corners.

## Interaction

The full area of each project card is a link.
On hover and keyboard focus, the project title changes color and the arrow moves toward the destination.
Reduced-motion preferences remove arrow movement while preserving focus and color feedback.

All motion uses one easing curve (`--ease-standard`) and three durations.
Hover and focus feedback runs at 160–260ms.
The outgoing page clears at 160ms and the incoming page fades in at 240ms, while named elements travel at 520ms so the shared element settles after the page arrives.
On back navigation the outgoing page clears at 100ms instead.
On small screens the shared travel shortens to 360ms and the tagline does not morph.
Scaled text snapshots read as blur at phone sizes, so the title carries the morph alone.
Back navigation skips the page transition on mobile entirely to protect restored scroll position.
The two pages sit at different scroll positions then, and a slow crossfade leaves ghost text over the restored page.
Animate `translate`, `scale`, `rotate`, and `opacity` only, and list transition properties explicitly.

Carry the project title, tagline, and first screenshot between the index card and the case study with matching `transition:name` values (`project-title-<slug>`, `project-tagline-<slug>`, `project-visual-<slug>`).
Do not name the next-project title.
Its name would also match the next project's card on the index and make two titles travel at once.
The header stays translucent with a backdrop blur so content passes under it while you scroll.
Restore the opaque paper background under `prefers-reduced-transparency`.

## Case studies

Experience shows employers in chronological order, most recent first. Each entry includes the role, dates, a short description, and its related case studies. Education, Skills, Contact, and case studies use the same square bordered surfaces.

Keep professional project titles generic and omit client identities and private imagery. Use original names for personal projects. Give meaningful public screenshots descriptive alternative text. Keep back and next links explicit so readers can browse related work.
