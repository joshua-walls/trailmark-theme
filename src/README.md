# Trailmark CSS Source

`theme.css` is generated. Edit files in this `src/` tree, then run:

```bash
npm run build:css
```

`src/theme.css` preserves cascade order with imports. The folders group rules by the Obsidian surface they affect:

- `foundation/`: palette, shared theme variables, and final palette contract
- `mode-dark/`: dark-only refinement passes
- `mode-light/`: light-only refinement passes
- `workspace/`: app chrome, settings, shell surfaces, and broad surface passes
- `navigation/`: file tree, folder depth, path markers, and explorer stability
- `editor/`: Live Preview, source mode, heading editing, and link readability
- `frontmatter/`: properties, metadata rows, and field rhythm
- `content/`: headings, tables, code, embeds, tasks, and rendered note structure
- `controls/`: native buttons, inputs, menus, dropdowns, and focus affordances
- `integrations/`: Dataview and Forge support
- `visualizations/`: Mermaid, graph, and map-like visual surfaces
- `utilities/`: helper classes for images, tables, media width, and layout
- `mobile/`: mobile drawer, picker, file explorer repairs, and touch geometry

Editing rule:

```text
Override Obsidian. Do not override Trailmark earlier in its own source.
```

`npm run validate` builds the generated root `theme.css`, checks banned selectors/patterns, and runs `scripts/audit-css-cascade.mjs` to fail exact same-selector/property overrides in source order.
