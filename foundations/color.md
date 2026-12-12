# Color

A site's tokens give it a dozen color roles and one brand color. The thing to get right is restraint: tinted neutrals do nearly all of the work, and the brand color shows up on at most three elements in any viewport.

**Reach for this when:** choosing a palette for a new site, picking a text color for anything, deciding whether something deserves the accent, adding a dark or tinted band, a page looks gray and lifeless, a page looks like a highlighter got loose

## The thinking

Color on a marketing page is a ranking system before it is decoration. A visitor's eye goes to the strongest contrast first and the most saturated thing second, so each of those can be spent only a few times per screen. When headings, body, captions and metadata share one gray, nothing ranks. When chips, icons, links and buttons all wear the accent, it has stopped being an accent and become a base color.

The other half is character. A palette assembled from defaults, a neutral gray scale with an indigo button, is what every generated page looks like, and visitors recognize it before they read a word. A design's neutrals lean warm or cool on purpose, and its accent comes from the brief: the trade, the mood, the company it keeps.

## Surfaces and lines

| Role | Utility | Where it goes |
|---|---|---|
| background | `bg-background` | the page. Tinted warm, cool or paper; pure white and pure black are both off the table |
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
| muted-foreground at 80% | `text-muted-foreground/80` | metadata, resting icons, placeholders, at 14px and up | 3:1 or better |

A block picks its tiers by importance, not by position: one foreground element, body at foreground 78%, the rest stepping down. Body copy is not set in the metadata tier, however elegant it looks on a large monitor. All headings share a single color. A heading that is part foreground and part accent spends the accent on decoration and splits the first thing a visitor reads in two.

Contrast is calculated, not judged by eye, and on the backdrop the text really sits on. `text-muted-foreground` that passes on the background can fail on `bg-muted`.

## The brand color

`primary` is the brand color, the one a visitor remembers. (A design whose signature color differs from its filled button, black buttons with a lime highlight, adds its own token for it in the stylesheet.) The budget is three elements per viewport, and there is a usual order of claim: the primary call to action, one focal moment in the hero or the signature visual, and link or hover feedback. Everything else that wants it is demoted to foreground, muted-foreground or `bg-primary/10`.

- Text and icons sitting on it use `text-primary-foreground`. A brand color can be lime, cream or the foreground itself, so a fixed light color on top of it is a guess that fails on the next palette.
- `bg-primary/10` is the quiet way to tint a well or a selected row. It counts toward the budget far less than a solid fill, but a viewport full of tinted chips still reads as noise.
- Status colors are tokens of their own, `destructive` and, where the project defines them, `success`, `warning` and `info` (each with a `-foreground`), not the brand color reused and not a palette utility.
- Indigo and violet are the default of nearly every generated interface, and gradient buttons in those hues are among the surest generic tells. Choose them only when the brief argues for them. Gradients of any hue stay out unless the brief names one.
- A monochrome brand may make the brand color equal to foreground. Emphasis then comes from the filled-versus-outlined contrast, and the budget applies to filled elements.

## The flipped band

`bg-foreground text-background` is the flipped band: a soft black on a light site, a light surface on a dark one, with its own `text-background`, `text-background/70` and `border-background/15`. It is for dropdowns, a terminal, and one full-width band, two at most, placed to pace the page. Text inside a flipped band uses its tiers only; the ordinary `text-muted-foreground` was tuned for the background and usually fails there. How to build well on a dark surface is in `dark-templates.md`.

## Building a palette

A new site's palette is built in an order, because each choice constrains the next.

1. **The background first.** It covers the most area and sets the temperature for everything else. Choose its tint from the brief: warm paper, cool slate, a faint green for a garden brand.
2. **The neutrals from it.** `card`, `muted`, `foreground`, `muted-foreground` and `border` share the background's hue at low saturation, so the whole set reads as one material. A palette whose neutrals come from the brand hue at very low saturation is the most cohesive version of this.
3. **The brand color last**, judged on the background and the card it will actually sit on, not on a white swatch.
4. **Status colors** chosen against the brand: `destructive` must not be mistaken for `primary`. A red brand keeps its red, and `destructive` moves to a clearly different red (deeper, cooler) and always comes with an icon and a word.

Within that:

- **Look at it in grayscale.** Hierarchy, button rank and status must still read with the hue removed; color then reinforces what lightness already says. [Accessibility](accessibility.md) has the check.
- **Hold the steps by eye, not by number.** Equal steps in HSL lightness do not look equal, and yellow at the same lightness value as blue looks far brighter. Work in `oklch()`, where lightness tracks perception, and adjust until each step looks as distinct as its neighbor.
- **Saturation rises toward the ends.** A neutral or a tint that keeps one saturation all the way looks chalky at the light end and muddy at the dark end. The near-white background and the near-black foreground carry more of the hue than the middle grays do, which is also what keeps the temperature visible.
- **Hue may drift a little across a ramp.** Lighter steps can rotate toward the nearest bright hue (yellow, cyan, magenta) and darker ones toward the nearest deep hue (red, green, blue), by 20–30° at most. A yellow that darkens toward orange ends in amber instead of olive.
- **Two or three hues, with more only for data.** Beyond the neutrals, the brand and the status colors, any further hue needs a job: a category, a chart series, a second product line.
- **Every color has a written role.** If you cannot say what a color is for in three words, it is decoration and is probably one too many.

How the steps of a ramp map onto the tokens, and how colors change each other once they share a page, is in [color perception](../reference/color-perception.md).

## Awkward brand colors

| The brand color | What to do |
|---|---|
| Light (lime, yellow, mint, pale pink) on a light page | Keep it as the `bg-primary` fill. `primary-foreground` is the dark foreground, and the button gets an edge that reaches 3:1 against the background (`border-border-strong` if it passes, a stronger foreground alpha if not, checked), because the fill itself will not. Links do not use it; they use foreground with an underline. |
| Red, or another status hue | Keep it as `primary`; move `destructive` far enough away in hue or lightness that the two never meet as equals, and never let an error rely on color. |
| Several brand colors | The one with the best contrast on the background becomes `primary`. The others get role-named tokens and do decorative work: illustrations, a band's tint, category marks. They never fill buttons. |
| The same hue as a band it sits on | A button never matches the band behind it. On a band in the brand's hue, the action flips to `bg-background text-foreground` or to the foreground fill. |

## Proportion and mood

- **Quantity balances a palette.** Almost any two colors can live together at the right amounts: large neutral areas, a mid-sized secondary surface, a small accent. Light, bright colors need less area than deep ones to carry the same weight; a yellow highlight needs a fraction of the area a navy needs.
- **Recurrence is weight.** A small accent repeated in every row can dominate the page more than a large band does. This is why repeated elements take a neutral tier.
- **Mood follows the dominant color by area, and lightness before hue.** Lighter and lower contrast reads soft, young, open; darker and heavier reads serious and established. Changing which color covers the most area shifts mood more than adding a color.
- **Saturation reads as energy.** Bright but slightly desaturated colors read as considered; fully saturated ones read as loud or childish unless the brief wants exactly that.
- **Temperature is mood, not depth.** Warm does not reliably advance or cool recede. Depth comes from lightness: a lighter surface reads as nearer, a darker one as inset.
- **Color meaning is a sanity check, not a method.** Conventions with real weight are status colors and the audience's culture (see [color perception](../reference/color-perception.md)); a chart of color psychology is not a reason to pick a palette.

## Small moves that change emphasis

- To make one thing stand out, quiet its neighbors before strengthening it. An active nav item that will not pop is usually surrounded by items in `text-foreground`; drop them to `text-muted-foreground`.
- A solid icon or a filled shape is visually heavier than text of the same color. Set it a tier lower than the label beside it so the pair balances.
- The accent works only where it contrasts with what surrounds it: on a page that is already the brand's hue, the brand color is camouflage, and the action needs the flipped fill.
- Never put two saturated hues of similar lightness edge to edge, red on blue, teal on orange. The edge vibrates. More in [color perception](../reference/color-perception.md).

## In the project

- Real values exist once, in the project's stylesheet — the design's exact values written into the token variables, never rounded to the nearest default. Blocks contain token utilities and opacity modifiers on them (`border-border/60`, `bg-card/95`), and no hex, `rgb()`, palette utility or arbitrary color.
- A color the table lacks becomes a new variable with a role name (`--color-sage`, a tint ramp, a gradient's stops) — the set is the floor, not the ceiling. A literal in a block cannot follow the design when the palette is retuned.
- A failing contrast pair is repaired at the token, so every block benefits. Overriding one paragraph hides the problem and leaves it everywhere else.
- Lists grow. If each feature card carries an accent icon, a fourth row breaks the budget, so the repeated element takes a neutral tier and the accent goes to something that occurs once.
- When polishing an existing design, the palette is settled. Report a hue you would change; do not change it.

## Check

- Counting accent-colored elements in any one viewport gives three or fewer.
- Canvas is visibly tinted, and the text neutrals lean the same way.
- Headings are one color throughout; body is foreground at 78%; nothing meant to be read is `text-muted-foreground/80`.
- Body and muted-foreground text reach 4.5:1 and metadata (muted-foreground at 80%) reaches 3:1 on the surface they sit on, by calculation.
- A search of the block markup finds no hex value, palette utility, `text-white` or `bg-black`.
- Text inside a flipped band uses its tiers (`text-background`, `/70`), and the page has no more than two such bands.
- A grayscale screenshot still shows the same ranking: headline, then body, then the primary action, then everything else.
- Every color in the stylesheet can be named by its role, and the page shows no more than two or three hues besides the neutrals, outside of data.
- The near-white and near-black ends of the palette visibly carry the background's hue; nothing looks chalky or muddy.
- A light brand fill has an edge reaching 3:1 against the background, and no button sits on a band of its own hue.
- `destructive` and `primary` cannot be confused, and no two saturated hues of similar lightness touch.
