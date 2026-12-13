# Dark sites

A site designed dark is one theme. When the brief says dark, the token values are dark and that is the whole mechanism: no `dark:` variants, no `.dark` block, no toggle. (A site that does offer both themes applies everything here to its dark set of values.) The thing to get right is that a dark page is rebuilt from the same contrast relationships as a light one, not produced by flipping a light page over.

**Reach for this when:** building a site whose brief is dark, choosing token values for a dark background, a dark page looks flat or murky, cards vanish into the background, a shadow does nothing, placing the single flipped band on a light page, putting photographs or logos on a dark surface

## The thinking

On a light page, depth is drawn with darkness: a shadow falls below a card and the card appears to lift. A dark background has almost no darkness left to give, so that signal stops working and another has to replace it. The replacement is light. A surface nearer the viewer catches more of it, so elevation on a dark page is shown by surfaces becoming slightly lighter as they rise, and by a fine bright edge where a shadow used to be.

The second habit to drop is fidelity. A dark site does not owe a light design a one-to-one translation. A big accent-filled band that looks confident on a light page glares on a dark one. What carries over is the ranking: what is loudest, what recedes, how far apart the tiers sit.

## Contrast and text

- Inverting values does not preserve contrast. Near-white text on near-black is harsher than its mirror image, and mid-grays that were comfortable on white turn to mud. Set each tier by its measured ratio against the dark background: foreground at 78% and muted-foreground at 4.5:1 or better, and muted-foreground at 80% at 4.5:1 wherever it carries words (3:1 is enough only for icons and glyphs).
- Foreground is an off-white and background is a deep tinted color, not pure black. Pure white on pure black halates on most screens, and the page loses any temperature.
- The tiers sit closer in lightness than on a light page yet must remain distinct. If foreground at 78% and muted-foreground are hard to tell apart in a screenshot, move muted-foreground down, not the body tier up.
- Light type on dark reads heavier and tighter than its mirror. Body copy takes slightly more leading and a trace of tracking (about 0.01–0.025em), or a lighter weight step on a variable face.
- Every heading is the one foreground color. A second heading color, a dimmed gray or the accent, reads as a rendering fault on dark.
- Saturated accents gain apparent brightness on dark. The three-per-viewport budget is unchanged, and the accent value is often a step lighter and a touch less saturated than its light-page equivalent would be. Check `text-primary-foreground` on it afresh.

## Surfaces that rise

| Level | Token | On a dark site |
|---|---|---|
| Page | `bg-background` | the darkest value on the page |
| Card, window, popover | `bg-card` | a small step lighter, two to four percent |
| Hover fill, chip, well | `bg-muted` | one more step lighter |
| Inverse band, dropdown | `bg-foreground` | the *lighter* counterpart, with dark `text-background` |

The steps are small. A card much lighter than its background turns into a gray slab and drags the whole page toward mid-gray. Because the fill barely differs, the edge does the defining: `border-border` (white at around 10% alpha) or an inset top highlight at 5–6%, which mimics light catching the upper lip of the surface.

A large band filled with the accent or a brand color is the wrong tool on a dark page under a Restrained color strategy: it glares. Keep the band on the background and mark the seam with a hairline, or use the one `bg-foreground` band the page is allowed. A design that declared a Committed or Drenched strategy ([color.md](color.md)) may own a colored band; its value is then tuned for dark (deeper and less saturated than the light-page field) and everything on it follows the colored-field rules.

A panel that holds drawn dark UI inside a dark card is clearly lighter or clearly darker than the card, never nearly the same: two near-identical darks read as a rendering fault. After choosing the action color, test it again on the raised surface, not only on the page.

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

## Light or dark, and a site with both

Whether a site is light or dark comes from where and how it is used (a kitchen tablet at noon, an editing suite at night), not from its category. The swap test: if the design could be flipped with no loss, the theme was not chosen yet.

Never ship both themes unprompted. When a brief asks for both:

- Dark is derived token by token, never inverted. The hue of each token stays the same in both themes; elevation reverses (lighter as it rises); the accent usually loses a little chroma and gains a little lightness, and its foreground is checked again; hairlines are checked against the raised surface as well as the page.
- The overrides live in one place: `[data-mode="dark"] { … }` holding only the tokens that change, plus `@media (prefers-color-scheme: dark) { :root:not([data-mode]) { … } }` with the same values, so an explicit choice beats the system setting. `color-scheme: light dark` on the root.
- A toggle sets the attribute, stores the choice, and a tiny inline script in the head applies it before first paint, so the page never flashes the wrong theme.
- A light photograph on the dark theme sits in a raised well so it reads as a plate, or a darker-toned picture is chosen.
- Contrast is calculated in both themes.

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
- Headings are a single off-white, and every tier that carries words passes 4.5:1 against the dark surface it sits on, by calculation.
- No band on the page is filled with the accent, unless the design declared a color strategy that owns one.
- A site with two themes shows no flash of the wrong one on load, and each token keeps its hue in both.
- Photographs look bright and unfiltered, and every mark or icon is inline SVG in `currentColor`.
