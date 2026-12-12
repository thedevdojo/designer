# Dark sites

A site designed dark is one theme. When the brief says dark, the token values are dark and that is the whole mechanism: no `dark:` variants, no `.dark` block, no toggle. (A site that does offer both themes applies everything here to its dark set of values.) The thing to get right is that a dark page is rebuilt from the same contrast relationships as a light one, not produced by flipping a light page over.

**Reach for this when:** building a site whose brief is dark, choosing token values for a dark background, a dark page looks flat or murky, cards vanish into the background, a shadow does nothing, placing the single flipped band on a light page, putting photographs or logos on a dark surface

## The thinking

On a light page, depth is drawn with darkness: a shadow falls below a card and the card appears to lift. A dark background has almost no darkness left to give, so that signal stops working and another has to replace it. The replacement is light. A surface nearer the viewer catches more of it, so elevation on a dark page is shown by surfaces becoming slightly lighter as they rise, and by a fine bright edge where a shadow used to be.

The second habit to drop is fidelity. A dark site does not owe a light design a one-to-one translation. A big accent-filled band that looks confident on a light page glares on a dark one. What carries over is the ranking: what is loudest, what recedes, how far apart the tiers sit.

## Contrast and text

- Inverting values does not preserve contrast. Near-white text on near-black is harsher than its mirror image, and mid-grays that were comfortable on white turn to mud. Set each tier by its measured ratio against the dark background: foreground at 78% and muted-foreground at 4.5:1 or better, muted-foreground at 80% at 3:1 or better.
- Foreground is an off-white and background is a deep tinted color, not pure black. Pure white on pure black halates on most screens, and the page loses any temperature.
- The tiers sit closer in lightness than on a light page yet must remain distinct. If foreground at 78% and muted-foreground are hard to tell apart in a screenshot, move muted-foreground down, not the body tier up.
- Every heading is the one foreground color. A second heading color, a dimmed gray or the accent, reads as a rendering fault on dark.
- Light text on a dark ground looks bolder and tighter than the same setting in reverse, because the light spreads into the letter gaps. Small text and labels can take a touch of open tracking (about 0.01–0.025em, `tracking-[0.01em]`) and a font weight never heavier than on the light version. Display headings keep their negative tracking.
- WCAG ratios can overrate light-on-dark pairs, especially thin text. Where a pair passes 4.5:1 only narrowly, an APCA check (body text around Lc 75 or better) is a useful second opinion; the WCAG ratio is still the requirement.
- Saturated accents gain apparent brightness on dark. The three-per-viewport budget is unchanged, and the accent value is often a step lighter and a touch less saturated than its light-page equivalent would be. Check `text-primary-foreground` on it afresh.

## Surfaces that rise

| Level | Token | On a dark site |
|---|---|---|
| Page | `bg-background` | the darkest value on the page |
| Card, window, popover | `bg-card` | a small step lighter, two to four percent |
| Hover fill, chip, well | `bg-muted` | one more step lighter |
| Inverse band, dropdown | `bg-foreground` | the *lighter* counterpart, with dark `text-background` |

The steps are small. A card much lighter than its background turns into a gray slab and drags the whole page toward mid-gray. Because the fill barely differs, the edge does the defining: `border-border` (white at around 10% alpha) or an inset top highlight at 5–6%, which mimics light catching the upper lip of the surface.

A large band filled with the accent or a brand color is the wrong tool on a dark page. Keep the band on the background and mark the seam with a hairline, or use the one `bg-foreground` band the page is allowed.

## Deriving dark values from a light set

When a light design exists and a dark one is wanted, or a site offers both, each token is remapped by its role. Copying the light values and inverting them is the failure this section prevents.

| Token | Light role | Dark value |
|---|---|---|
| `background` | near-white, tinted | the deepest value, still tinted with the same hue |
| `card` | a step from the background | two to four percent lighter than the background, never darker |
| `muted` | the toasted step | one more step lighter |
| `border` | ink at low alpha | the light ink at about 10% alpha |
| `border-strong` | outlined buttons, frames | the light ink at about 20%, reaching 3:1 where it marks a control |
| `muted-foreground` | supporting text | lightened until it passes 4.5:1 on `muted`, not just on the background |
| `foreground` | near-black | off-white, tinted toward the page hue |
| `primary` | the brand fill | a step lighter and a touch less saturated |
| `primary-foreground` | text on the fill | re-chosen; on a lightened brand color it is often the dark background value |
| status colors | `destructive` and the rest | lighter steps of the same hues, each rechecked with its `-foreground` |

- **Keep the relationships, not the values.** What groups with what, what separates, and how big each step is relative to the others must match the light set. The swap test in [color perception](../reference/color-perception.md) catches a step that came out harder or softer than its twin.
- **Steps look larger on dark.** A small lightness step between two dark values reads about as strongly as a much bigger step between two light ones, so the dark set needs fewer and smaller steps than intuition suggests.
- **Brand neutrals stay brand neutrals.** If the light neutrals were tinted with the brand hue, the dark ones carry the same hue; a warm light site does not turn into a neutral charcoal one.

## Shadows, edges and glow

- An ordinary soft shadow at 10–20% black is invisible on a dark background. It costs rendering and adds nothing, so resting cards go without one and rely on fill and hairline.
- Floating things (a dropdown, the hero's product window) can keep a shadow if it is rebuilt for dark: far deeper, 50–70% black, a long offset and a negative spread, paired with that inset top highlight. The highlight does most of the perceptual work. This is still one recipe, used everywhere something floats.
- A colored glow is the tempting substitute for a shadow, and the depth rule in `shape-and-depth.md` excludes it: no glow unless the brief names one. If the brief does, it appears once, behind the signature visual, and counts toward the accent budget.
- Decorative glyphs such as an oversized quotation mark behind a testimonial are nearly invisible by design: `text-foreground/5`. At the opacity that looked right on a light page they compete with the quote itself.

## Imagery on dark

- Drawn product UI is built from the same tokens, so it arrives dark already. Inside the window the hierarchy still holds: primary row in foreground, meta in muted-foreground, timestamps in muted-foreground at 80%.
- Inline SVG uses `currentColor` and follows the text tiers. An SVG pulled in through `<img>` cannot, so marks and icons stay inline.
- Photographs remain bright and true-color; a light, colorful picture on a dark page is the contrast that makes both work. Dimming a raster with `brightness`, `opacity` or `invert` filters is not a finish. If an image carries a white background that glares, the fix is a different image, generated for a dark setting.
- Logo strips are text wordmarks in `text-muted-foreground/80`, rising to `text-foreground` on hover, so they need no dark variant.
- The favicon carries its own `prefers-color-scheme` rule, because browser chrome follows the visitor's system and not the site.

## The flipped band on a light page

One dark band on a light page follows everything above at small scale. Text uses `text-background` and `text-background/70`, hairlines use `border-background/15`, and cards inside the band lighten with a low-alpha fill of the band's text color (`bg-background/5`) instead of borrowing `bg-card`. Whatever shadow recipe the light page uses is dropped inside the band. Its vertical padding matches the rhythm of the blocks around it, and two such bands is the ceiling.

## In the project

- The stylesheet sets `color-scheme: dark` on `html`, so scrollbars, form controls and autofill render dark. Without it a dark page gets a white scrollbar and pale native inputs.
- Dark means swapping the values and keeping the names. A block written with token utilities works on a dark site untouched, and that is the test for a block: if it needs editing to look right on dark, it contains a literal or an assumption about lightness.
- `text-primary-foreground` is the text color on a `bg-primary` button in either theme. A fixed light or dark utility is right in only one of them.
- Any image may be replaced later. A layout that works only with a dark-toned picture is fragile, so give rasters a hairline frame and they hold with whatever is uploaded.
- Dark or light was decided in the brief. If the brand seems to be fighting its theme, that goes in the report to the person and not into a second set of tokens.

## Check

- The markup contains no `dark:` variant, and the stylesheet has one set of values with `color-scheme: dark`.
- Cards are lighter than the background by a small step, and each has a visible edge from a hairline or an inset highlight.
- No resting card carries a shadow, and nothing glows unless the brief asked for it.
- Headings are a single off-white, and foreground at 78%, muted-foreground and muted-foreground at 80% pass their ratios against the dark background by calculation.
- No band on the page is filled with the accent.
- Each dark token was derived from its role, not inverted: card and muted are lighter than the background, `primary-foreground` was re-chosen, and a dark crop beside its light twin shows the same groupings and step sizes.
- Small text on dark is no heavier than it would be on light, and pairs that pass only narrowly were given a second look.
- Photographs look bright and unfiltered, and every mark or icon is inline SVG in `currentColor`.
