# Surfaces

Grouping content is an escalation with four rungs: space, a divider, a well, a card. Start at the bottom and climb only as far as the content forces you. Most blocks on a good marketing page never reach the top rung.

**Reach for this when:** laying out a feature list, stat row, logo strip, pricing detail or footer, deciding whether something should be a card, a block feels boxy or busy, dividers misalign with the page edge, a divided grid changes column count on a phone

## The thinking

Every box on a page asks the visitor to process a boundary: this is separate from that. One boundary clarifies; twelve become texture, and the page turns into a wall of rectangles where nothing ranks. The three-equal-cards block is the best-known generic tell for this reason. A card went around everything by reflex, not because the content needed a container.

Separation should be as light as the content allows. Items that already contrast with their neighbors, a large figure over a small label or a heading over a paragraph, separate themselves with nothing but space. Containment is for content that really is a separate object: something you can click through to, or something of a different kind from what surrounds it.

## The escalation

| Rung | Treatment | It fits when |
|---|---|---|
| Space | a gap and nothing else | items are closely related, or each has strong internal contrast such as figure plus label or heading plus body |
| Divider | one `border-border` hairline between siblings | peers that share a context but blur together: stat rows, spec lists, footer columns, steps |
| Well | `bg-muted` or `bg-primary/10`, no border, no shadow | secondary or nested material such as a code sample, a note inside a pricing plan, an aside |
| Card | `bg-card` with `border-border`, plus the page's one shadow if it has one | a standalone object: clickable as a whole, or a different kind of content from its neighbors, like a testimonial or a product window |

- Try the rung below first. If a block works with the card classes deleted, the cards were decoration.
- A card does not have to contrast with the page through its fill. A bordered `bg-card` card on the background is calm. A grid of bright cards on a visibly darker backdrop is the dashboard look, and it seldom suits a marketing page. Content placed directly on the background is the default state of a block.
- A well is recessed, so it never takes an outer shadow. A card is raised, so it is never darker than what it rests on. `shape-and-depth.md` explains why.
- Cards inside cards is a rung that does not exist. Inside a card, go back down: space, then a hairline, then a well. The same holds one level out: no giant bordered panel around a whole section with cards inside it, and no bordered box inside a well. A framed design may use one outer frame as its single framing move.
- Two levels of containment are the limit on a marketing page: the page and one raised or recessed level.
- Inside a card, everything shares one alignment, and the gap between its groups is at least twice the gap within them ([spacing.md](spacing.md)). Text sits at least 12px inside any drawn edge.
- Where two bordered cells meet they share one line. A doubled seam reads as a mistake: overlap the borders by a pixel, or cut the seams from one surface with `grid gap-px bg-border` on a rounded `overflow-hidden` wrapper and `bg-card` on each cell (which needs a full last row, or a filler cell).
- A card can be barely there. A surface one small step off the ground with no border and no shadow is often enough, and lets the content inside be the visible thing.
- Hairlines are `border-border` or `divide-border`, low-alpha ink that keeps its weight over any surface. Inside a flipped band they are `border-background/15`.

## Divider padding

In a divided row the content of the outer items should line up with the block's own edges, the same left edge as the heading above. Padding therefore exists only where there is a divider to stand away from.

| Item | Row divided vertically | Stack divided horizontally |
|---|---|---|
| First | trailing padding only (`pr-*`) | bottom padding only (`pb-*`) |
| Middle | equal on both sides (`px-*`) | equal above and below (`py-*`) |
| Last | leading padding only (`pl-*`) | top padding only (`pt-*`) |

The usual mistake is `px-8` on every item. The first column then sits 32px inside the page grid and the row looks indented against its heading.

## When the columns change

A divider belongs to a position in the grid, not to an item, so each breakpoint that changes the column count has to restate which items start a row, which end one and which carry a line. Because the row count is not known in advance, positions are expressed with `nth-child`.

| Columns | Carries the left divider | Row start (no leading pad) | Row end (no trailing pad) |
|---|---|---|---|
| 1 | none; `border-t` on all but the first | n/a | n/a |
| 2 | `:nth-child(2n)` | `:nth-child(2n+1)` | `:nth-child(2n)` |
| 3 | `:not(:nth-child(3n+1))` | `:nth-child(3n+1)` | `:nth-child(3n)` |
| 4 | `:not(:nth-child(4n+1))` | `:nth-child(4n+1)` | `:nth-child(4n)` |

A stat row that stacks on a phone and runs three across on desktop:

```html
<dl class="grid lg:grid-cols-3 lg:gap-y-12">
    <!-- every stat carries the same classes; repeat this item for each one -->
    <div class="border-t border-border py-8 first:border-t-0 first:pt-0 last:pb-0
                lg:border-t-0 lg:border-l lg:px-10 lg:py-0
                lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0
                lg:[&:nth-child(3n)]:pr-0">
        <dt class="text-sm text-muted-foreground">Uptime last quarter</dt>
        <dd class="mt-2 font-display text-4xl text-foreground tabular-nums">99.98%</dd>
    </div>
    …
</dl>
```

- In a single column the vertical lines disappear and horizontal ones replace them. A left border on a full-width stacked item is a stray mark.
- With an intermediate breakpoint (one, then two, then four columns), the four-column step must undo the two-column rules for the items that are no longer row starts or ends. Walk through items one to five at each width and confirm each has the right line and the right padding.
- A fully ruled cell grid, with lines around every cell as in a spec table, is a different pattern. Every cell keeps full padding, each takes `border-l border-t border-border`, and the wrapper hides the outer edge with `overflow-hidden` and a `-ml-px -mt-px` inner grid. It needs no `nth-child` and holds for any count.

## In the project

- Divided rows are nearly always lists, and someone will add a fourth stat or remove a second. Patterns written with `nth-child`, `first:` and `last:` keep working. Classes assigned by index in the loop, or a layout that assumes exactly three, do not. Test with one row more and one row fewer, including an incomplete last row.
- Every item in a list wears the same classes, and the divider logic lives in those classes, so items can be added, removed or reordered without touching the markup around them.
- If a hairline belongs to a block that can be removed or hidden, place the border on that block so the two disappear together and no orphan rule is left behind.
- The page has one card recipe: the same fill, hairline, radius, padding and shadow in every block that uses cards. If a second recipe seems necessary, that is usually a well.

## Check

- With the borders and fills imagined away, the grouping can still be read from spacing alone; the surfaces confirm the structure and do not create it.
- Anything styled as a card is either clickable as a whole or a different kind of content from its neighbors.
- In a divided row the first item's text shares a left edge with the block heading, and the last item's content reaches the right edge of the grid.
- At every breakpoint no divider sits on the outside edge of a row, and stacked items have horizontal rules and no vertical ones.
- Adding or removing one row of content leaves the dividers and padding correct.
- Every hairline is `border-border` or `divide-border` (`border-background/15` on a flipped band), and no card sits inside another card or inside a bordered section panel.
- Meeting cells share one line, with no doubled seam, and no text sits closer than 12px to a drawn edge.
