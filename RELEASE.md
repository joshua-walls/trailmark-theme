# Release Notes

This file is for maintainers.

## Changelog

### 0.1.18

- Added the modular `src/` stylesheet source tree and PostCSS build flow while keeping root `theme.css` as the install artifact.
- Added release-safe CSS validation for banned Obsidian patterns and exact cascade override checks.
- Refined desktop and mobile Trailmark surfaces across properties, drawers, folder panes, Mermaid diagrams, and live note validation surfaces.

### 0.1.17

- Separated adjacent heading levels with clearer warm, cool, and neutral color changes.
- Added a subtle depth indent for H3-H6 while keeping H1 and H2 flush.

### 0.1.16

- Completed the H1/H2 underline swap by moving the full H2 rule to H1 and leaving H2 with the shorter trail underline.
- Stabilized file explorer rows so folder and file labels no longer shift when active or hovered in dark and light modes.

### 0.1.15

- Sharpened dark-mode contrast with deeper ridge surfaces, clearer text, and stronger Obsidian chrome alignment.
- Refined dark-mode navigation, folder-depth colors, metadata, callouts, links, tags, code, and table surfaces.
- Tuned heading trail markers and source-mode quote/callout contrast in both dark and light modes.
- Refreshed the published theme screenshot from the current dark and light theme states.

### 0.1.14

- Refined status bar route cues with safe inset shadows that preserve Obsidian's floating status bar behavior.

### 0.1.13

- Removed the remaining CSS lint `:has()` warnings from Live Preview callout gutters and Forge current-note title markers.
- Moved graph coloring to official Obsidian `--graph-*` variables and aligned callout alias coverage with the published callout type table.
- Reworked light-mode file explorer folder contrast, spacing, and active route cues.
- Restored Trailmark property color cycling for frontmatter rows.

### 0.1.12

- Ported the remaining standard parity layer into Trailmark while preserving the Trailmark palette.
- Added a Trailmark identity layer with winding route gradients, waypoint dots, and trail-edge active states.
- Added stronger path cues with quiet path gutters, dashed folder trails, and table row route markers while avoiding noisy page texture.
- Added a few very muted winding-trail cues on H3s, blockquotes, active tabs, and folder waypoints.
- Replaced the H1 dot-and-rail marker with a quiet trailhead underline so headings feel less beacon-like.
- Repaired the light-mode folder pane with a cleaner fog surface, no folder waypoint dots, calmer rails, and clearer file/folder contrast.
- Added a Trailmark-specific settings pass: cleaner map-like settings shell, route-edge active tabs, flatter rows, and calmer controls.
- Forced final rendered H1 rules to remove stale left rails, and improved dark-mode Mermaid label contrast.
- Removed legacy mobile/light folder active beacon bars and added explicit light-mode Mermaid label contrast.
- Removed all Mermaid overrides to restore native SVG label positioning, and kept the mobile drawer cascade no-`!important`.
- Adjusted light mobile drawer picker colors for the actual dark picker surface without changing selectors or layout.
- Restored muted light-mode folder depth colors and slim folder identifier bars without bringing back the heavy active beacon bar.
- Added callout title tabs, nested-callout restraint, collapsed-callout waypoint markers, and typed Live Preview callout gutters.
- Added Forge current-note title marker support for stable `data-status`, `data-current-note-status`, and `data-forge-current-note-status` hooks.
- Added inline title waypoint polish, backlink/search waypoint ticks, hover preview framing, command palette trail-edge selection, and tab/status bar refinements.
- Documented the reference standard checklist in the README: modes, headings, folders, Forge, callouts, Dataview, search, graph, and metadata.

### 0.1.11

- Added Forge Health `data-status` hooks so headings, status badges, section header tint, and section borders follow good, warning, critical, and muted states.
- Removed CSS lint warnings by replacing broad `:has()` settings selectors and `!important` graph overrides with safer scoped selectors.

### 0.1.10

- Added Trailmark settings, folder depth, graph, and metadata refinements while preserving Trailmark colors and pill controls.
- Added cyclic folder depth coloring and visible depth rails for deep folder trees.
- Fixed mobile settings section spacing so headings sit outside their settings panels.

### 0.1.9

- Removed `!important` from Live Preview/source heading cleanup by increasing selector specificity.

### 0.1.8

- Removed stale Forge Health dashboard table and mobile button overrides so Forge owns its responsive layout.
- Added scoped Forge Health action button surfaces, harvest hover/focus outlines, and state-aware status pill colors.
- Fixed Live Preview/source blockquote styling so source markers no longer render as an extra quote bar.

### 0.1.7

- Removed rendered heading bars and underline spacing from Live Preview/Edit mode headings so editing headings no longer gets extra left highlights.
- Kept rendered Reading View heading styling unchanged.

## Local Build

Local helper scripts may create a release zip in `dist/`, but they are not part of the repository. The install zip should contain a `Trailmark` folder with only `manifest.json` and `theme.css`.

Before building a local artifact, update `manifest.json` to the target version.

## Publish a Release

Publishing follows the same release-branch flow as Forge and Lockblock.

```sh
git switch -c release/0.1.10
git add manifest.json theme.css RELEASE.md .github/workflows
git commit -m "release: v0.1.10"
git push -u origin release/0.1.10
```

Open a PR from `release/<version>` into `main`. When that PR is merged, `.github/workflows/tag-release.yml` creates the matching tag, builds `Trailmark-<version>.zip`, attests it, and publishes the GitHub Release.

Before publishing a release, confirm that the `version` field in `manifest.json` exactly matches the release branch suffix and final tag. Obsidian community themes expect `0.1.6`, not `v0.1.6`.

## Obsidian Community Theme Entry

Suggested entry for `community-css-themes.json`:

```json
{
  "name": "Trailmark",
  "author": "Joshua Walls",
  "repo": "joshua-walls/trailmark-theme",
  "screenshot": "screenshot.png",
  "modes": ["dark", "light"]
}
```
