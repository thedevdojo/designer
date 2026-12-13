# Block openers

The small stack that begins a marketing block — an optional eyebrow, a headline, a supporting line — including the hero's, which is the same stack at a larger size. The thing to get right is that each line of text is sized and measured on its own, and that the stack is set identically in every block of the page.

**Reach for this when:** the top of a feature grid, pricing, testimonials, FAQ or closing call to action; a hero's headline and lede; deciding between centered and left-aligned; a headline that wraps badly or a lede that runs too wide; openers that look slightly different from block to block

## The thinking

A page has six or eight of these, and a visitor reads them as one voice. When the eyebrow is 12px here and 13px there, or the lede sits 16px under one headline and 24px under the next, nobody can name the problem but everyone feels the page was assembled rather than designed. An opener is less a component than a rule applied without exception.

The other half is line length. A headline and its lede are different sizes, so a comfortable line for each is a different physical width. Any single box drawn around both is wrong for at least one of them — and it will be wrong again the day an owner rewrites the copy. Measure each line of text in its own units and let the block around them be as wide as the layout allows.

This standard is for promotional blocks. Article bodies, docs and changelogs follow long-form type rules instead. How the hero is composed around its opener (the visual, the fold, the postures) is in [hero](hero.md); what the words say is in [copy](copy.md).

## Measure

Width goes on the text elements, in `ch`, because `ch` scales with the element's own font size. The wrapper carries alignment and spacing and no `max-w-*` at all.

```html
<div class="text-center">
    <p class="font-mono text-xs tracking-widest text-muted-foreground uppercase">How it works</p>
    <h2 class="mx-auto mt-4 max-w-[32ch] font-display text-4xl text-balance text-foreground">Close the month in an afternoon</h2>
    <p class="mx-auto mt-5 max-w-[50ch] text-lg text-pretty text-foreground/78">Invoices, receipts and payouts reconcile as they arrive, so the books are ready when the month ends.</p>
</div>
```

The aim is a headline that sets in two or three lines and a lede that sets in two to four, at desktop width. Because a `ch` grows with the type, that means fewer characters as the size goes up. A starting map, from rendered size to measure:

| Text size | Measure | Sets as |
|---|---|---|
| 16px (`text-base`) | up to `58ch` | supporting copy, three or four lines |
| 18px (`text-lg`) | about `50ch` | a lede, two or three lines |
| 20–30px (`text-xl` to `text-3xl`) | `38–44ch` | a large lede or a small heading |
| 36px (`text-4xl`) | `30–34ch` | a block headline on a compact or reading-led page |
| 48px (`text-5xl`) | `25–28ch` | a block headline on most marketing pages, a modest hero |
| 60px (`text-6xl`) | `20–23ch` | a hero |
| 72px and up | `16–19ch` | a display hero |

These are starting points, not constants: a condensed display face holds more characters in the same width and a wide one fewer, so move a step along the range until the default headline breaks where a person would break it.

- Display sizes are usually `clamp()`ed; choose the measure for the largest size the clamp reaches and confirm at 390px that the headline is not forced into one- and two-word lines; if it is, relax the measure below `sm`.
- `text-balance` on the headline evens the lines and removes most orphans; `text-pretty` on the lede handles the last line. Neither replaces a sensible measure.
- Targets: a headline of eight words or fewer should land on one to three lines, and a lede on three lines or fewer at 1440px.

A block headline on a marketing page usually wants 40–52px at 1440: under that it tends to read as a label for its block rather than a statement, and the page looks unfinished. The hero sits about one and a half times above it. The 36px in the example suits a denser page; pick the step once and hold it.

## Opening a block without an eyebrow

The small label over every heading is among the most recognized patterns of a generated page. An eyebrow earns its place only when it carries a fact, a destination or an identifier the reader would otherwise lack: a category on an article, a step in a real sequence, the name of the product area. The test is to delete it and read the block. If nothing was lost but a name for what comes next, it was decoration.

- Removing one is not bare deletion where the heading under it was figurative: the plain label becomes the heading ("Opening hours" over "When to find us" becomes "Opening hours").
- A page may use eyebrows on some blocks and not others, as long as the ones it uses share one recipe.
- Other ways to open a block, one or two per page: nothing but air and a heading that names its subject in its first words; a heavier lead-in inside the first paragraph; a rule that does more than divide (a double rule, a color edge); a change of ground; a numeral at graphic scale where the number is real and is the point; a real numbered list; a caption below the content in place of a label above it; a heading that stays pinned while its content scrolls.
- Small type that is always legitimate: a figure's caption, a table head, a form label, a nav or tab label, a byline or date, a unit after its figure, a live status, a plan name.
- Whatever opens it, a heading sits closer to what it heads than to what came before: at least twice the space above as below.

## Centered or left

Centered text works while every line is short enough for the eye to find the next one without a fixed left edge. That holds for a headline and a lede of up to roughly 120 characters — three centered lines at `text-lg`. Past that, a centered paragraph turns into a ragged lozenge and should be set left.

| Situation | Alignment |
|---|---|
| Short lede, symmetric content beneath (pricing cards, logo strip, closing call to action) | centered |
| Lede over ~120 characters, or content beneath that starts at the left edge (feature list, editorial two-column) | left, on the page's content edge |
| Long lede that deserves room | split: headline in the left columns, lede in the right, baselines of their first lines aligned |

The lede will be rewritten, so the design cannot count on its length. Write the copy to fit the alignment you chose, and where the site's existing choice is centered but its copy runs long, keep the site's choice and flag the tension in your report rather than switching alignment unasked. Across a page, mix the three; a run of centered openers is a generic tell.

## One treatment per page

- Eyebrows share size, case, tracking, color and the gap beneath them in every block. They are labels of two or three words: `font-mono` or small caps, `text-xs` to `text-[13px]`, `text-muted-foreground`, or `text-primary` only if that does not break the three-per-viewport budget.
- Every block headline is one style: `font-display`, `text-foreground`, the same clamp, leading 1.1–1.2 and tracking −0.02 to −0.04em. The hero's is the same family at the top of the scale with leading 1.02–1.12.
- The lede is `text-foreground/78` (or `text-muted-foreground` on a deliberately quiet page), `text-lg` under block headlines, up to `text-xl` in the hero, leading 1.6–1.7. It never competes with the headline in color or weight.
- Gaps are fixed numbers used everywhere: eyebrow to headline 12–16px, headline to lede 16–24px, opener to the block's content 48–64px (up to 80px on an airy page). Find the odd block out and correct it; do not average.
- Semantics: one `h1`, in the hero; block headlines are `h2`; the eyebrow is a `p`, not a heading. Buttons under a hero opener sit 32–40px below the lede and follow `actions.md`.

On a `bg-foreground` band the same stack switches tiers — `text-background`, `text-background/70` — and keeps every size and gap.

## Built for copy that changes

The eyebrow, headline and lede are text that will be rewritten. Line breaks come from the measure and `text-balance`, never from a manual `<br>` that lands in the wrong place after the first edit. The eyebrow may be missing, and the headline's top margin must not depend on it being present — put the gap on the eyebrow's bottom or use `gap-*` on a flex column.

Test each opener with a headline half as long and twice as long as the default. Arrival and reveal motion on these elements belongs to `motion.md`.

## Check

- No element that wraps an opener carries a `max-w-*`; the headline and the lede each carry their own `ch` measure.
- Deleting any eyebrow would lose a fact, a destination or an identifier; where it would not, the block opens another way.
- Block headlines are large enough to read as statements, and the hero is clearly a step above them.
- Lining up screenshots of every block, eyebrows are indistinguishable in style, and the three gaps measure the same in each.
- No headline ends on a single orphaned word; no lede exceeds three lines at 1440px or its measure.
- Any centered lede is short (about 120 characters or fewer); longer ones are set left or split.
- Left-aligned openers start exactly on the page's content edge.
- Doubling the headline's length leaves the block intact at 1440px and 390px.
