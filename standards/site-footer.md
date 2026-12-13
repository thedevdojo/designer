# Site footer

The last band on every page: a brand block, grouped links, social icons and a legal line. The thing to get right is alignment — a footer is mostly small gray text, so the only craft on show is whether it sits on the same grid and speaks the same type language as the page above it.

**Reach for this when:** building or polishing a footer, footer link columns, a social icon row, the legal line, a footer logo, the seam between the closing call to action and the footer

## The thinking

Footers are where a site gets tired: the blocks above were art-directed, the footer got four columns of links and a copyright. Visitors who scroll that far are the engaged ones — looking for docs, careers, a status link — and what they find tells them whether the care was real.

A good footer is quiet and exact. Nothing in it is large or bright (unless an oversized wordmark or one closing sentence is the design's chosen finale), so hierarchy comes from three text tiers and from spacing, and quality comes from edges that line up with the blocks above. It reads as a directory, not as another pitch.

## Structure and alignment

- The footer uses the page's container and horizontal padding. The brand block's left edge and the last column's right edge land on the same verticals as every block above.
- A common desktop split is a 12-column grid with the brand block on 4–5 columns and the link groups sharing the rest. Link groups sit in a sub-grid (`grid-cols-2 sm:grid-cols-3`, more at `lg` if the site expects more groups) so that a fourth or fifth group wraps cleanly instead of squeezing.
- The bottom row is one line on desktop: legal text at one end, social icons at the other, centered on a shared axis (`sm:flex-row sm:items-center sm:justify-between`) above a `border-border` rule. On a phone it stacks, usually icons above legal.
- Top padding is generous enough to separate the footer from the closing call to action — they are different voices — and the bottom padding is a chosen value on the page's scale, not whatever was left. `py-16` to `py-20` is typical, with 48–64px between the columns and the bottom row.

## Other shapes

Columns of links under a brand block suit a site with a real sitemap. The footer's shape follows what the site actually has:

- **A mast**: the wordmark large over a short row of links. A legitimate signature when the design means it.
- **A statement**: one closing sentence set large, links beneath.
- **A colophon**: credits, address and contact as one short paragraph or a single line under a hairline. Right for a letter, a document, a small studio.
- **A visit block**: for a place, the footer repeats hours, address, phone and booking.
- **A sign-up first** footer only on a page whose job is subscribing.

A footer is commonly 200–400px tall and holds only links that go somewhere real. The link groups echo the header's own names for things, the year is the current one, and "All rights reserved" is filler a legal line does not need.

## Type and emphasis

| Element | Treatment |
|---|---|
| Brand mark | 20–28px tall (`h-5` to `h-7`); the same mark and wordmark as the header, `text-foreground`, linking to `/` |
| Brand line | one or two specific sentences in `text-muted-foreground`, held to a short measure (`max-w-[36ch]` or so) with `text-pretty` |
| Group heading | the page's eyebrow style if the page has one (mono, small caps), otherwise `text-sm font-medium text-foreground`; identical across groups |
| Links | `font-normal`, `text-sm` to `text-[0.9375rem]`, `text-muted-foreground`, `hover:text-foreground` |
| Legal line | `text-sm text-muted-foreground/80` |
| Social icons | `text-muted-foreground` at rest, `hover:text-foreground`; one optical size |

- Links stay at regular weight. A column of medium-weight links has nothing left to distinguish its heading, and the footer starts to shout. The heading is the only emphasized row in a group.
- Every link answers the cursor — a color change on the ease tokens is enough. Row spacing is even: `gap-3` between links, and the same `mt-4` under every heading.
- Social icons are the only label their links have, so they sit at `text-muted-foreground`, a tier above decorative icons. At `text-muted-foreground/80` they fall near 3:1 and read as disabled. Draw them on one viewBox with the same visual mass — a 16px glyph in a larger hit box — so X does not look heavier than GitHub.
- The brand line says something the hero did not: what the company is, where it is, who it serves. Repeating the tagline wastes the one paragraph in the band.
- No accent here as a rule. A single status dot or a newsletter button may take it if nothing else in that viewport does.

## On a phone

Columns stack in an order that matches intent: brand block first, link groups next in two columns (single column if labels are long), social and legal last. Every link row is ≥ 44px tall on its own box — the usual move is to drop the list gap to zero below `sm` and give the anchor the height instead:

```html
<a href="/careers" class="text-muted-foreground hover:text-foreground max-sm:flex max-sm:min-h-11 max-sm:items-center">Careers</a>
```

Social links are `size-11` boxes around the small glyph, with a negative margin on the list if the first icon needs to sit optically on the page edge. Two columns at 390px need `min-w-0` on the grid children and must tolerate a label that wraps.

## Built for content that changes

Treat the link groups as a list — each top-level item is a group, its children are the rows — and the social links as a list whose entries each carry inline SVG and a name, with that name as the anchor's `aria-label`. The brand line, legal line and any optional extra (a status line, a newsletter field) are content that will be rewritten or switched off.

None of it is fixed. There may be two groups or five, a group with two links beside one with nine, no social links at all. So: no fixed `grid-cols-4` that assumes today's count without a wrapping plan, no styling the last group differently, no icon chosen by matching a network's name in markup. If the social list is empty it renders nothing and the legal line still sits correctly. The mark is drawn inline SVG with `fill-current` (see `foundations/imagery.md`) — the same drawing as the header, not a second interpretation.

On a light site the footer is usually `bg-background` behind a `border-border` top rule, or the page's single `bg-foreground` band, in which case every tier switches to its shade counterpart (`text-background`, `text-background/70`, `border-background/15`).

## Check

- A vertical guide dropped from the hero's left edge touches the footer's brand block; the last link group ends on the page's right edge.
- Group headings share one style with each other (and with the page's eyebrows, where it has them); all links are regular weight and change color on hover.
- On desktop the legal line and the social icons share one row and one centerline; icons look the same size and are not the metadata text tier.
- The brand line is specific, no wider than roughly 36–40 characters per line, and does not repeat the hero.
- At 390px groups stack in a sensible order and each link, icon and button measures ≥ 44px on its own box.
- Adding a fifth group or removing the social links leaves the layout intact.
- Every footer link goes somewhere real, the year is current, and the footer's shape suits the number of destinations the site has.
