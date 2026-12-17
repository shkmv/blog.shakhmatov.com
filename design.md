# A.Shakhmatov

The blog shares one editorial system across the index, articles and CV.

## System

- The index pairs a Spectral masthead with a chronological list. Illustrated entries pair the headline with their own cover.
- Articles pair title and cover above a centered reading column. Figures and tables can extend to 54rem. Keep short pages as simple letters.
- Use cool paper, indigo type and vermilion for emphasis. Preserve the colors of the original diagrams.

## Tokens

`src/styles/tokens.css` is the source of truth for type, color and spacing.

```css
:root {
  --color-paper: oklch(96.5% 0.004 230); --color-paper-2: oklch(93.5% 0.007 235); --color-paper-3: oklch(90% 0.009 240);
  --color-ink: oklch(31% 0.075 265); --color-ink-2: oklch(36% 0.06 265); --color-muted: oklch(49% 0.03 262);
  --color-rule: oklch(84% 0.012 250); --color-rule-2: oklch(31% 0.075 265);
  --color-accent: oklch(57% 0.19 33); --color-accent-2: oklch(49% 0.17 33); --color-accent-ink: oklch(97% 0.004 230); --color-focus: oklch(55% 0.2 33);
  --color-sheet: var(--color-paper-2);
  --font-display: "Spectral", ui-serif, Georgia, serif; --font-body: "Spectral", ui-serif, Georgia, serif; --font-outlier: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 0; --radius-pill: 2px; --rule-hair: 1px; --rule-bar: 1px; --shadow-card: none;
  --tracking-display: -0.035em; --display-weight: 400;
}
```

## Controls

Use the story title as the main link. Keep navigation and return links at least 44px tall.
Use vermilion underlines on hover and an immediate outline for keyboard focus.
Preserve the visible labels and live results on calculator inputs.

## Motion

Keep the page still. Disable underline transitions for reduced motion.

## Exports

Use `src/styles/tokens.css` and `src/styles/base.css` through `src/styles/blog.css`.
