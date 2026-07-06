# Repo Instructions

## Obsidian Theme Work

- Use official Obsidian Developer Documentation as the first reference for theme behavior, CSS variables, selectors, and publish requirements.
- Prefer documented Obsidian CSS variables over ad hoc overrides.
- Preserve Trailmark's identity: route/path cues, waypoint accents, restrained map-like surfaces, and the Trailmark palette.
- For Mermaid styling, verify against the currently published Obsidian CSS variable docs first. If no Mermaid variable page exists, inspect Obsidian `app.css` before using structural SVG selectors.

## CSS Lint Rules

- Do not use `!important`.
- Do not use `:has()` selectors for theme fixes.
- Fix override conflicts with documented CSS variables, selector specificity, or narrow structural selectors.
- When increasing specificity, prefer lint-safe patterns already used in this repo, such as fake-ID specificity inside `:is(...)`, only when variables are insufficient.

## Workflow

- Inspect existing Trailmark patterns before editing.
- Make the smallest correct change.
- Validate with text search for banned CSS:
  `rg -n "!important|:has\\(" theme.css`
- Keep `manifest.json` version, `RELEASE.md`, and release artifacts aligned when preparing a release.
- If installing to a local Obsidian vault, copy both `theme.css` and `manifest.json` and verify the installed theme matches repo source.
