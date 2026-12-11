# Logo marks and favicons

What sits beside the site's name in the header, again in the footer, and in the browser tab. When the owner has a logo, that is the answer. When they do not, the site gets one simple vector mark drawn for it, replaceable in a single edit. The one thing to get right: one source, used everywhere, that still reads at 16px in one colour.

**Reach for this when:** a new site has no logo, placing a supplied logo in the header and footer, making a favicon, the mark in the footer differs from the header, a mark turns to mush in the browser tab.

## The thinking

A stand-in mark has a modest job. It is not a brand identity; it holds the logo's place convincingly until the owner brings their own, and it must not embarrass the page meanwhile. That calls for simple geometry with a bold silhouette, in the page's own colour, small enough in bytes and idea that swapping it is trivial.

The failure to avoid is sameness. A fixed pool of marks, dealt out, means the fifth site a builder ships wears the same glyph as the first. So the bundled marks are *style references* — they show the level of simplicity, the weight and the two-tone treatment — and the mark that ships is drawn for this product from an idea about what it does.

## Order of preference

1. **The supplied logo and favicon.** Use the files as given, at the sizes below, in every place the brand appears. Do not redraw, recolour, crop or "tidy" them. If only a raster was supplied, use it and say in the hand-off that a vector would be sharper.
2. **A drawn mark**, made as below, when no logo was supplied.
3. **A wordmark and an initial favicon**, when a drawn mark does not pass its tests, or the name is distinctive enough to stand alone.

A generated logo concept is a separate, optional action the host may offer ([images.md](../process/images.md)); it is never required to finish a site, and its raster output never ships as the mark.

## Drawing a mark

1. **Start from the product, in one phrase.** What it does or what it is: work moving between columns, two leaves, a doorway, a signal rising. For a project tracker called PRJ MNG, a card that has left one column and landed at the top of the next.
2. **Look at two or three of the style references** in [assets/marks/](../assets/marks) that are nearest in spirit — not all fifteen, and not to choose one. Take from them the *level*: two or three primitives, heavy shapes, clear negative space, an optional second tone.
3. **Change the actual shape and composition** to fit the phrase. Different primitives, a different arrangement, a different silhouette. A reference recoloured, rotated, mirrored or with one piece removed is still the reference, and is not acceptable. If the result could be mistaken for one of the fifteen at a glance, start again from the phrase.
4. **Write it as safe static SVG**:

```html
<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <rect x="5" y="5" width="9" height="22" rx="3" opacity=".4"/>
    <rect x="18" y="5" width="9" height="9" rx="3"/>
    <rect x="18" y="18" width="9" height="9" rx="3" opacity=".4"/>
</svg>
```

| Constraint | Why |
|---|---|
| A 32-unit square `viewBox`, shapes kept inside a 4-unit margin | Scales cleanly to 16px and to a favicon |
| Two to four primitives: `rect`, `circle`, `path` | More is detail that vanishes at 16px |
| `fill="currentColor"`; the second tone is the same colour at `opacity=".4"` | Works in any palette and on any band, with no colour literal |
| No stroke thinner than 3 units, no gap narrower than 2 | Anything finer closes up or disappears in the tab |
| No text, gradients, filters, masks, images, `<use>`, links, scripts, styles or animation | Static geometry only; safe to inline and to save as a file |
| Under about 1KB | A sign the idea is simple enough |

## One source, everywhere

- Save the mark once (`images/mark.svg`, or the host's place for it) and reuse that same geometry in the header, the footer and the favicon. Do not invent a different glyph for the footer or a third for the tab. Inlining the same paths in the markup, or carrying the favicon as a data URI in a single-file page, is the same source; what matters is that the geometry is identical.
- **Header and footer**: the mark at 20–24px beside the site name set as text in the display or text face ([site-header](../standards/site-header.md)). It inherits `currentColor`, so it follows the band it sits on.
- **Favicon**: the same geometry as `favicon.svg`, flattened to one tone if the second tone muddies at 16px, with an explicit fill that follows the browser's theme. This is the one place a colour literal is right, because a favicon cannot read the page's tokens:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <style>path,rect,circle{fill:#18181b}@media (prefers-color-scheme:dark){path,rect,circle{fill:#fafafa}}</style>
    <rect x="5" y="5" width="9" height="22" rx="3" opacity=".55"/>
    <rect x="18" y="5" width="9" height="9" rx="3"/>
    <rect x="18" y="18" width="9" height="9" rx="3" opacity=".55"/>
</svg>
```

Link it with `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`. Use the design's own foreground and background values in place of the two shown.

## Test it

```bash
node scripts/mark-sheet.mjs images/mark.svg --name "Prj Mng" --out .designer/mark-sheet.html
```

The sheet shows the mark at 16, 24, 32 and 64px, as drawn and flattened to one colour, on light and on dark, beside the name and in a tab. Look at it; where there is no browser window to open, capture it with `node scripts/check.mjs .designer/mark-sheet.html --capture-only --shots .designer/shots`. The mark passes when the 16px one-colour version is still recognisably the same shape on both backgrounds, and the lockup beside the name looks balanced. The script also flags anything that is not static geometry.

If it does not pass after one revision, fall back: the site name alone as a **wordmark** in the header and footer, and a **clean initial favicon** — the name's first letter, heavy, centred on a rounded square:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <rect width="32" height="32" rx="7" fill="#18181b"/>
    <text x="16" y="23" text-anchor="middle" font-family="ui-sans-serif,system-ui,sans-serif" font-size="20" font-weight="700" fill="#fafafa">P</text>
</svg>
```

A plain wordmark is a respectable result. A weak mark is not.

## Check

- A supplied logo or favicon is used unaltered wherever the brand appears.
- Otherwise the mark is one static SVG of two to four primitives, `currentColor` only, with no text, gradient, script, link or image inside it.
- It was drawn from an idea about this product, and is not one of the bundled references recoloured, rotated or trimmed.
- The header, the footer and the favicon all use the same geometry.
- At 16px in one colour, on a light and on a dark background, it still reads as the same shape; if it did not, the site carries a wordmark and an initial favicon instead.
- The hand-off says the mark is a replaceable stand-in and names the one file to swap.
