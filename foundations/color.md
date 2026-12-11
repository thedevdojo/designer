# Color

A site's tokens give it a dozen color roles and one brand colour. The thing to get right is restraint: tinted neutrals do nearly all of the work, and the brand colour shows up on at most three elements in any viewport.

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

## The brand colour

`primary` is the brand colour, the one a visitor remembers. (A design whose signature colour differs from its filled button, black buttons with a lime highlight, adds its own token for it in the stylesheet.) The budget is three elements per viewport, and there is a usual order of claim: the primary call to action, one focal moment in the hero or the signature visual, and link or hover feedback. Everything else that wants it is demoted to foreground, muted-foreground or `bg-primary/10`.

- Text and icons sitting on it use `text-primary-foreground`. A brand colour can be lime, cream or the foreground itself, so a fixed light color on top of it is a guess that fails on the next palette.
- `bg-primary/10` is the quiet way to tint a well or a selected row. It counts toward the budget far less than a solid fill, but a viewport full of tinted chips still reads as noise.
- Status colors are tokens of their own, `destructive` and, where the project defines them, `success`, `warning` and `info` (each with a `-foreground`), not the brand colour reused and not a palette utility.
- Indigo and violet are the default of nearly every generated interface, and gradient buttons in those hues are among the surest generic tells. Choose them only when the brief argues for them. Gradients of any hue stay out unless the brief names one.
- A monochrome brand may make the brand colour equal to foreground. Emphasis then comes from the filled-versus-outlined contrast, and the budget applies to filled elements.

## The flipped band

`bg-foreground text-background` is the flipped band: a soft black on a light site, a light surface on a dark one, with its own `text-background`, `text-background/70` and `border-background/15`. It is for dropdowns, a terminal, and one full-width band, two at most, placed to pace the page. Text inside a flipped band uses its tiers only; the ordinary `text-muted-foreground` was tuned for the background and usually fails there. How to build well on a dark surface is in `dark-templates.md`.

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
