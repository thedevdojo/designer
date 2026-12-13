# Color

A site's tokens give it a dozen color roles and one brand color. The thing to get right is that color is spent on purpose: tinted neutrals do nearly all of the work, and how much of the page the brand color owns is decided once, as a strategy, before any block is built. On most sites that means the brand color shows up on at most three elements in any viewport.

**Reach for this when:** choosing a palette for a new site, picking a text color for anything, deciding whether something deserves the accent, adding a dark or tinted band, a page looks gray and lifeless, a page looks like a highlighter got loose

## The thinking

Color on a marketing page is a ranking system before it is decoration. A visitor's eye goes to the strongest contrast first and the most saturated thing second, so each of those can be spent only a few times per screen. When headings, body, captions and metadata share one gray, nothing ranks. When chips, icons, links and buttons all wear the accent, it has stopped being an accent and become a base color.

The other half is character. A palette assembled from defaults, a neutral gray scale with an indigo button, is what every generated page looks like, and visitors recognize it before they read a word. A design's neutrals lean warm or cool on purpose, and its accent comes from the brief: the trade, the mood, the company it keeps.

## Choose the strategy first

How much color a page carries is a decision with four honest answers. Name one in the direction before building, so bold color is a choice and stray color is a defect.

| Strategy | What it means | The accent |
|---|---|---|
| Restrained | neutrals carry the page; color is a signal | at most three elements per viewport: the primary action, one focal moment, link or state feedback |
| Committed | one named field color owns whole bands, roughly a third to a half of the page | still a signal, and now it must contrast with the field as well as the ground |
| Full palette | three or four named color roles, each with one job and a fixed footprint | each role keeps its job everywhere |
| Drenched | the surface is the color; ink, lines and cards are derived from it | the rare contrasting color is the thing that ranks |

The three-per-viewport budget in this file is the Restrained rule, and Restrained is the right default for product, reference and reading pages. Under the other three, a declared field color is a surface, not accent spend. What stays true in all four: one color has one meaning everywhere, neutrals share a temperature, and anything read still passes contrast. A review never pushes a design that declared Committed, Full palette or Drenched back toward Restrained.

## Surfaces and lines

| Role | Utility | Where it goes |
|---|---|---|
| background | `bg-background` | the page. Its tint comes from the brief: warm, cool, paper, or a plain white when the design is crisp and its text neutrals carry the temperature. Pure black is off the table, and a cream reached for by reflex is as much a default as a stock white |
| card | `bg-card` | cards, windows, popovers: the step that sits above the background |
| muted | `bg-muted` | the toasted step: hover fills, chips, inset wells, and the alternate full-width band between plain ones (`bg-accent` is the hover job in shadcn's naming) |
| flipped | `bg-foreground text-background` | the flipped band (below) |
| border | `border-border`, `divide-border` | hairlines |
| border-strong | `border-border-strong`, where the design adds it | outlined buttons, window frames |

- The neutrals share one temperature. A warm background with cool gray text looks like two stylesheets; the foreground and muted-foreground values carry a trace of the same hue as the background.
- `border` is ink at low alpha, not a flat gray. A translucent hairline stays proportionate over background, card and a photograph alike, where an opaque gray rule is too heavy on one of them and invisible on another.
- The steps between background, card and muted are small, a few percent of lightness. If a card announces itself from across the room, the step is too big.

## Text tiers

| Tier | Utility | Use | Contrast on background |
|---|---|---|---|
| foreground | `text-foreground` | headings, primary button fill, the key row in a drawn window | highest on the page |
| foreground at 78% | `text-foreground/78` | body copy | 4.5:1 or better |
| muted-foreground | `text-muted-foreground` | supporting copy, labels | 4.5:1 or better |
| muted-foreground at 80% | `text-muted-foreground/80` | metadata, resting icons, placeholders, at 14px and up | 4.5:1 wherever it carries words that are read (a date, a caption, a placeholder); 3:1 is enough only for icons, decorative glyphs and disabled text |

A block picks its tiers by importance, not by position: one foreground element, body at foreground 78%, the rest stepping down. Body copy is not set in the metadata tier, however elegant it looks on a large monitor. All headings share a single color. A heading that is part foreground and part accent spends the accent on decoration and splits the first thing a visitor reads in two.

Contrast is calculated, not judged by eye, and on the backdrop the text really sits on. `text-muted-foreground` that passes on the background can fail on `bg-muted`. Tune the `muted-foreground` value so its 80% tier still reaches 4.5:1 on the surfaces where it carries words; where a palette cannot do that, words take the full tier and the 80% tier is kept for icons. The full table of which ratio applies to what is in [accessibility.md](accessibility.md).

- A translucent surface is measured over the lightest and the darkest thing that can pass behind it; text over a picture or gradient at its worst spot.
- A faint hairline that needs to be more visible gets thicker before it gets darker. A 1px line pushed to a heavy gray reads as a cage; the same quiet color at 2px reads as intended.
- The edge that identifies a control (an input's border, a checkbox, an outlined button) reaches 3:1 against what it sits on, unless the control's fill already does. Tune `input` and `border-strong` for that; decorative dividers stay as quiet as the design wants.

## The brand color

`primary` is the brand color, the one a visitor remembers. (A design whose signature color differs from its filled button, black buttons with a lime highlight, adds its own token for it in the stylesheet.) The budget is three elements per viewport, and there is a usual order of claim: the primary call to action, one focal moment in the hero or the signature visual, and link or hover feedback. Everything else that wants it is demoted to foreground, muted-foreground or `bg-primary/10`.

- Text and icons sitting on it use `text-primary-foreground`. A brand color can be lime, cream or the foreground itself, so a fixed light color on top of it is a guess that fails on the next palette.
- `bg-primary/10` is the quiet way to tint a well or a selected row. It counts toward the budget far less than a solid fill, but a viewport full of tinted chips still reads as noise.
- Status colors are tokens of their own, `destructive` and, where the project defines them, `success`, `warning` and `info` (each with a `-foreground`), not the brand color reused and not a palette utility.
- Indigo and violet are the default of nearly every generated interface, and gradient buttons in those hues are among the surest generic tells. Choose them only when the brief argues for them. So is any hue picked for the category alone (blue for software, green for health), a framework's stock swatch used as the brand, and a different accent in each section.
- A gradient is used when it has a job: light or material, data, or a gradient the brand actually owns. Otherwise the fill is flat. Gradient-filled text, blurred color blobs and aurora washes are tells unless the brief names them. The job test and the recipes are in [backgrounds.md](backgrounds.md).
- `text-primary` on `bg-primary/10` is a pair that often fails: the brand color at full strength rarely reaches 4.5:1 on its own pale tint. Measure it, and where it fails set the text in a darker step of the same hue (a `--color-primary-ink` the design adds) or in foreground.
- A light brand color (lime, yellow, a pastel) used as a fill needs a shape edge that reaches 3:1 against the page, or the button dissolves into a light ground. A red or amber brand shares its hue with errors and warnings: status then leans on icon and wording, and sits at least a visible hue step away.
- Hover and pressed shades are derived from the token, not approximated with opacity, so they stay correct over any ground: `oklch(from var(--primary) calc(l - 0.05) c h)` or `color-mix(in oklab, var(--primary), black 10%)`, written once as its own variable.
- A monochrome brand may make the brand color equal to foreground. Emphasis then comes from the filled-versus-outlined contrast, and the budget applies to filled elements.

## On a colored field

When a band or a card is filled with the brand color or the design's field color, the ordinary tiers stop working.

- Secondary text is a tint of the field's own hue (its foreground at 70–80%), not gray. `text-muted-foreground` on a saturated fill turns muddy and usually fails.
- The button on a colored band is never the band's color. It takes the foreground-on-field recipe or the page's ground.
- Hairlines are the field's foreground at low alpha.
- Two saturated colors of similar lightness vibrate where they touch. Separate them by lightness, or put a neutral between them.

## Color that carries meaning

- One color, one meaning, everywhere. If green means "paid" in the table it does not also mean "new" in the nav.
- Color is never the only carrier: a status has a word or an icon, a link in running text has an underline, a chart series has a label ([accessibility.md](accessibility.md)).
- Status colors keep a visible distance from the brand hue, so a success badge is not mistaken for a brand mark.

## Building the values

When a palette has to be made and not just applied, build it in OKLCH, where a step in lightness looks like a step. These are starting ranges, not rules; the design's own values win.

| Value | Lightness | Chroma |
|---|---|---|
| Light ground | 0.96–0.985 (1.0 for a deliberate plain white) | 0–0.015 toward the chosen hue |
| Dark ground | 0.12–0.18 | 0.008–0.02 |
| Ink on light | 0.16–0.24 | 0.005–0.02, same hue as the ground |
| Ink on dark | 0.88–0.96 | 0.005–0.015 |
| Accent | wherever it reaches contrast for its job | about 0.10–0.22 |

- Five to nine neutral steps between ground and ink, all carrying a trace of one hue. The hue angle does not drift between related tokens.
- Steps are finer at the light end, where the eye sees small differences, and chroma falls away toward both extremes.
- Compute the steps; do not eyeball them. Check every text pair by calculation.
- A dark palette is built for dark, not the light ramp reversed ([dark-templates.md](dark-templates.md)).
- Text on a fill flips between dark and light at roughly the middle of the lightness range. On a mid-tone brand color, test both and take the one that passes.
- A wide-gamut (P3) accent is fine as an enhancement inside `@supports (color: color(display-p3 1 1 1))`, over an sRGB value that already works.

## The browser's own surfaces

A page with a chosen palette themes the few things the browser paints itself, once, in the stylesheet: `::selection` (for example `color-mix(in oklab, var(--primary) 25%, transparent)` with a readable text color), `caret-color`, `accent-color` for native checkboxes, radios and ranges, and `scrollbar-color` where the scrollbar shows. System-blue selection on a carefully colored page is a visible seam.

## The flipped band

`bg-foreground text-background` is the flipped band: a soft black on a light site, a light surface on a dark one, with its own `text-background`, `text-background/70` and `border-background/15`. It is for dropdowns, a terminal, and one full-width band, two at most, placed to pace the page. Text inside a flipped band uses its tiers only; the ordinary `text-muted-foreground` was tuned for the background and usually fails there. How to build well on a dark surface is in `dark-templates.md`.

## In the project

- Real values exist once, in the project's stylesheet — the design's exact values written into the token variables, never rounded to the nearest default. Blocks contain token utilities and opacity modifiers on them (`border-border/60`, `bg-card/95`), and no hex, `rgb()`, palette utility or arbitrary color.
- A color the table lacks becomes a new variable with a role name (`--color-sage`, a tint ramp, a gradient's stops) — the set is the floor, not the ceiling. A literal in a block cannot follow the design when the palette is retuned.
- A failing contrast pair is repaired at the token, so every block benefits. Overriding one paragraph hides the problem and leaves it everywhere else.
- Lists grow. If each feature card carries an accent icon, a fourth row breaks the budget, so the repeated element takes a neutral tier and the accent goes to something that occurs once.
- When polishing an existing design, the palette is settled. Report a hue you would change; do not change it.
- A palette that has drifted (five near-identical grays, two blues that were meant to be one) is repaired by auditing first: list every color value in use, group the near-duplicates, and fold each group into one token. Nothing new is invented.

## Check

- The design's color strategy is stated. Under Restrained, counting accent-colored elements in any one viewport gives three or fewer; under the others, each color role has one job and keeps it.
- The neutrals share one temperature: ground, ink and muted text lean the same way, and the ground's tint (or its plain white) is the direction's choice, not a default.
- Headings are one color throughout; body is foreground at 78%; nothing meant to be read is `text-muted-foreground/80`.
- Everything read reaches 4.5:1 on the surface it sits on, by calculation, metadata and placeholders included; only icons, decorative glyphs and disabled text rely on 3:1.
- `text-primary` on a `bg-primary/10` tint has been measured, and every control's identifying edge reaches 3:1.
- No headline is gradient-filled, and every gradient on the page can be named as light, data or a brand asset.
- On a colored band, secondary text is a tint of the band's own foreground, and the button is not the band's color.
- Selecting text shows the design's color, not the system blue.
- A search of the block markup finds no hex value, palette utility, `text-white` or `bg-black`.
- Text inside a flipped band uses its tiers (`text-background`, `/70`), and the page has no more than two such bands.
