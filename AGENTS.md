# AGENTS.md

Project-specific guidance for AI coding agents.

<!-- ASTRYX:START -->
Astryx v0.7.22 · 178 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->

## Repo Setup & Commands

- **Stack**: Static Astro 5 (`astro.config.mjs`) + `@astrojs/react` (React 19) + Astryx (`@astryxdesign/core`) + Hairline (`@lucasmarkes/hairline`) + `lottie-web`.
- **Scripts** (`package.json`): `dev` (`astro dev`), `build` (`astro build` → `dist/`), `preview` (`astro preview`). Use `bun run <script>` / `bunx <bin>` in Bun environments (or `npm`/`npx` with Node `>=22.13.0`, which `@astryxdesign/cli` requires in `engines`). `package-lock.json` is the committed lockfile.
- **Verification**: No test, lint, or `astro check` script is configured. Verify changes with `build`, and run `tsc --noEmit` after `astro sync` or `build` generates `.astro/types.d.ts` (`tsconfig.json` extends `astro/tsconfigs/strict`).
- **Generated theme CSS**: Never edit `src/theme/portfolio.css` manually. Edit `src/theme/portfolioTheme.ts` and regenerate it with:
  ```sh
  bunx astryx theme build src/theme/portfolioTheme.ts --out src/theme/portfolio.css
  ```

## Architecture & Styling Conventions

- **Astro + Astryx usage (overrides generic Astryx SPA rules above)**: Pages (`src/pages/index.astro`, `src/pages/work/[slug].astro`) and components (`src/components/*.astro`) are server-rendered Astro templates with semantic HTML and `src/styles/global.css`. Astryx controls (`Text`) are SSR-only with no `client:*` hydration; interactivity uses vanilla `<script>` blocks in `.astro` components.
- **Theme & CSS load order (`src/layouts/Layout.astro`)**: Sets `data-astryx-theme="portfolio"` on `<html>` and imports `@fontsource-variable/hanken-grotesk` (headings) + `@fontsource-variable/inter` (body), `@astryxdesign/core/reset.css` + `astryx.css`, generated `src/theme/portfolio.css` (extending `neutralTheme` with a neutral palette and typography), then `src/styles/global.css` (aliases semantic tokens such as `--paper`, `--ink`, `--surface`, `--muted`, `--active`). Put palette/radius/font token changes in `src/theme/portfolioTheme.ts`, not raw `:root` overrides.
- **Routing & data sources**:
  - `src/data/projects.ts` is the source of truth for both the home bento grid (`personal`, ordered by `PERSONAL_ORDER`: Ruthless Launcher → Calmly → iSearch Widget → remaining) and `src/pages/work/[slug].astro` (`getStaticPaths` builds all `professional` and `personal` projects).
  - `src/data/about.ts` feeds `Experience.astro`, `Education.astro`, and `Skills.astro` (`experience[].projects` references slugs from `src/data/projects.ts`).
  - `src/data/site.ts` exports `site` and `url()`. Wrap internal site-absolute paths with `url()` so subpath hosting works.
  - `astro.config.mjs` sets `site: 'https://shubbyy.com'` and redirects `/about` → `/` and `/contact` → `/#contact`.
- **Case-study privacy rule**: Keep client identities and private screenshots out of professional case studies (use generic titles); employer names (`Almighty Creations`, `Boldwings LLC`) are shown in Experience. Personal projects use real names and optional public `ImageMetadata` screenshots.

## View Transitions & Client Script Gotchas

`Layout.astro` enables `<ClientRouter />`, which swaps DOM content and `<html>` attributes on navigation:

- Initialize component scripts on `astro:page-load`, guard global listeners with `window.__*Bound` flags declared in `src/env.d.ts`, and tear down instances on `astro:before-swap`.
- **Color mode**: An `is:inline` script in `Layout.astro` reads `localStorage.theme` (fallback `prefers-color-scheme`), sets `data-theme="light"|"dark"` + `has-script` on `<html>`, and copies `data-theme` onto `e.newDocument` during `astro:before-swap`. `ThemeToggle.astro` handles toggling and the circular View Transition reveal.
- **Header cat (`src/components/Cat.astro`)**: Uses `transition:persist="site-cat"`, dynamically imports `lottie-web/build/player/lottie_light`, deep-clones `src/data/cat-light.json` / `cat-dark.json` before loading (Lottie mutates input), and switches theme via `MutationObserver` on `html[data-theme]`.
- **Project back-link (`Layout.astro`)**: Skips mobile back view transitions and intercepts `[data-project-back]` clicks with `history.back()` when arriving from `[data-project-card]` to preserve list scroll position.

## Deployment & Local Files

- No `.github/` CI workflows exist. Production (`https://shubbyy.com`) is deployed by pushing the built `dist/` output plus `.nojekyll` and `CNAME` (`shubbyy.com`) to `origin/publish`.
- `PROJECTS_TECHNICAL_REPORT.md` is gitignored (local reference only; do not commit).
