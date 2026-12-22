# A.Shakhmatov

The blog shares one editorial system across the index, articles and CV.

## System

- Book-like and quiet: one centred column with left-aligned text, warm paper, near-black ink, lots of air.
- The Shakhmatov family mark (`public/ink.svg`) heads every page and closes it. It always stays.
- The index is a plain list of date, title and description, without covers or rules.
- Vermilion appears only on hover, focus and in diagrams. Preserve the colors of the original diagrams.

## Tokens

`src/styles/tokens.css` is the source of truth for type, color and spacing.

```css
:root {
  --color-paper: oklch(98.5% 0.004 90); --color-paper-2: oklch(95.5% 0.007 85); --color-paper-3: oklch(92% 0.009 85);
  --color-ink: oklch(27% 0.012 260); --color-ink-2: oklch(34% 0.012 260); --color-muted: oklch(50% 0.01 80);
  --color-rule: oklch(88% 0.008 85); --color-rule-2: oklch(27% 0.012 260);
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
