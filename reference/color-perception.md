# Color perception

How colors behave once they share a page: a swatch picked on its own changes when it lands next to other colors, on a different surface, at a different size. This file covers that interaction, how a ramp of steps becomes the project's semantic tokens, and the checks that catch what the eye gets wrong. The one thing to get right: judge every key color in place, on each surface it actually sits on and at the size it is actually used, never as an isolated chip.

**Reach for this when:** a color looked right in the picker and wrong on the page, a gray looks warm on one band and cool on another, an edge between two colors shimmers, a card disappears into its background, building a tint ramp or a chart palette, deriving token values from one brand color, a site serves an audience in another culture

## The thinking

The eye does not measure color, it compares it. Every color is read against its neighbors and pushed away from them: a mid gray looks lighter on a dark band and darker on a light one, and a neutral gray on a saturated blue picks up a faint orange cast. Large areas do the pushing and small, thin things get pushed, so text, icons, hairlines and dots shift the most and full-width fills barely shift at all.

That is why a palette is never finished in a picker. The brand color chosen on a white square will be seen on a tinted background, on a card, in a flipped band and over a photograph, and it is a slightly different color in each. Most of the time the drift is harmless. When it is not, the fix is a surface-specific value or a neutral nudged toward the surface's hue, decided by looking, then confirmed by calculation.

## How neighbors change a color

- **Simultaneous contrast.** A color is pushed toward the opposite of its surroundings, in lightness, in hue and in saturation. A gray caption on a warm band reads cool; on a cool band it reads warm. Tint the neutral slightly toward the surface's hue and the cast disappears.
- **Small things move most.** The more edge an element has for its area, the more its ground changes it. Body text, a 1px rule, a status dot and a thin icon all need checking on every surface; a large fill rarely does.
- **Close neighbors get absorbed.** A color near its ground in both hue and lightness merges with it: a pale gray card on a pale gray page, a light-tinted chip on a light-tinted band. Give it a lightness step or an edge. On a light site, `bg-card` against `bg-background` usually needs its hairline for exactly this reason.
- **Matched lightness erases an edge.** Two hues at the same lightness, side by side, lose the boundary between them; in grayscale they are the same. Use this on purpose when a band should melt into a photograph's edge. Avoid it everywhere else.
- **Opposed hues at matched lightness vibrate.** Red on blue, red on green, teal on orange, magenta on green: where they meet, the edge flickers. Move them apart in lightness, desaturate one, or put a neutral gap between them.
- **Gutters tint the whole.** The color in the gaps of a grid changes how every tile reads. Light gaps make a tile wall lighter and airier; dark gaps make it richer and heavier. Treat a divider's color as a tone control for the block.
- **Fine patterns fuse.** A 1px stripe, a dense dot grid, hairline text: at a distance they mix optically with their ground into a single average color. Pick a pattern's colors for that average.
- **Status needs a calm neighborhood.** A red error inside a dense multicolor heatmap or tag cloud loses its meaning. Status colors work where they are the only saturated thing nearby.

## Translucency without guessing

- Tailwind's opacity modifiers (`bg-primary/10`, `border-foreground/15`) give real alpha, which changes with whatever is behind it. That is right for hairlines and tints that must sit on several surfaces.
- Where a tint must hit an exact contrast on one known surface, a solid mix is more predictable: `color-mix(in oklab, var(--primary) 12%, var(--background))` as a role-named token. The mixed color sits between its parents in lightness; bias it toward whichever layer should read as on top.
- Overlapping translucent layers on a light page should get darker where they overlap; glows on a dark page get lighter. Anything else looks pasted on.
- Stacked scrims of the same tint give diminishing returns after about three; a fourth adds murk, not separation.

## From one color to the tokens

Most sites need only the token set. When a design needs more of one hue (a tint for a selected row, dark text on a pale brand panel, a chart series), build a ramp for it once and map its steps to role-named tokens; never mix a fresh shade inside a block.

**Build the ramp**

1. Pick the base: the step that works as a button fill, with `primary-foreground` reaching 4.5:1 on it. That is `primary`.
2. Pick the two ends: a pale step light enough to sit behind body text (an alert, a selected row), and a deep step dark enough to be readable text on that pale step. An alert, pale fill with dark text, is the test for both.
3. Fill the middle, about nine steps in all. Work in `oklch()` and space the steps so they look even, not so they are numerically even; widen the gaps at the dark end if neighbors there look the same.
4. Raise chroma toward both ends so the pale and deep steps keep the hue, and allow the slight hue drift [color.md](../foundations/color.md) describes.
5. Freeze it. Adjust by eye once in real screens, then stop adding steps; a ramp with twenty near-identical blues is no longer a system.

**Map the steps to roles**

| Ramp step | Becomes | Used as |
|---|---|---|
| base | `--color-primary` | filled button, the one focal mark |
| the step readable on the background | `--color-primary` itself if it passes, or a role token such as `--color-primary-ink` | link text, a highlighted word, if the design allows the accent there |
| pale step | usually `bg-primary/10`; a solid `--color-primary-soft` when the contrast on top must be exact | selected rows, a tinted well, a quiet badge |
| deep step | `--color-primary-ink` or similar | text and icons on the pale step |
| a light and a dark step, on a dark site | the dark theme's `primary` and `primary-foreground` | see [dark sites](../foundations/dark-templates.md) |

The neutrals come from the same thinking at very low chroma in the background's hue: a near-white `background`, `card` a step from it, `muted` a step the other way, `muted-foreground` around the middle of the ramp (dark enough to reach 4.5:1 on `muted`, not just on `background`), `foreground` a near-black that still carries the hue. `border` is foreground at low alpha rather than a ramp step, so it holds on every surface.

**Chart palettes** are the one place several ramps appear at once. They live in the `--chart-*` tokens, built with the same perceptual stepping; [charts](../standards/charts.md) has the rules for categories, amounts and diverging data.

## Culture and convention

- Status conventions are the meanings with real weight: red for an error or a loss, amber for a warning, green for success. Red on a price or a balance reads as loss, so money displays keep red for actual negatives. A red "go" next to a green "stop" is read wrongly even by people who know better.
- Beyond that, meaning is local. White is purity in much of the West and mourning in parts of East Asia; red is luck in China and danger in many other places. For a site aimed at a specific country, look at how color is used there in flags, weddings, funerals, holidays and sport before settling the palette, and ask the person if the brief is silent.
- A category's habits can be broken on purpose to stand out, but only when the brief says so; a bank in neon pink is a decision, not a default.

## The checks

- **The context test.** Put each key color (brand, each status, the muted text tier) on every surface it sits on at its real size, as text, icon, chip and fill. Note any drift in lightness or hue and fix it at the token: a surface-specific value, or a neutral nudged toward the surface hue.
- **The grayscale test.** Desaturate a full-page screenshot. Hierarchy, button rank, every status and every chart series must still be distinguishable. Anything that disappears was relying on hue alone.
- **The swap test**, for a site with a dark band or a dark theme: put a crop of the dark version beside its light twin. A step that looks harder or softer than its counterpart is wrong in one of them.
- **Calculation last, always.** The eye is good at noticing drift and bad at judging contrast. Every text pair is still measured.

## Check

- Each key color has been seen on every surface it sits on, at real size, and any drift was fixed in the stylesheet rather than in a block.
- No two saturated hues of similar lightness share an edge, and no card or chip merges into its ground.
- A desaturated screenshot keeps the hierarchy, the statuses and every chart series apart.
- Any extra shade the design needed lives as a role-named token from one frozen ramp; no block mixes its own color.
- Status colors follow convention, and the palette has been checked against the audience's culture where the site has one.
