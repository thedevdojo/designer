# Layout

How a block sits on the page: where its content starts and stops, how wide it runs, and how it reshapes itself between a 390px phone and a wide desktop. The one thing to get right is the edge — a visitor scrolling the page should feel a single left margin and a single right margin holding everything together.

**Reach for this when:** starting a new block, choosing between a centered and a left-aligned composition, a block looks like it is floating in the middle of nowhere, edges drift from block to block, a desktop layout is being squeezed onto a phone, a card has to work in both a wide and a narrow slot.

## The thinking

A page is a stack of bands, and the eye reads the stack as one object only if the bands agree on where content begins. That agreement is cheap to make and easy to lose: one block wraps its grid in a narrower box, another pads differently, and the margin starts to wobble as you scroll. Nobody names the problem; the page just reads as assembled rather than designed. So the container is a page-level decision, made once, and blocks vary what happens inside it.

Responsive work follows the same logic. A phone layout is not the desktop layout made smaller; it is the same content re-composed for one column and a thumb. Design the 390px version on purpose, then let breakpoints add columns and air as room appears. Shrinking columns until they fit is how you get three-up lists in 9px type.

## The container and its edge

Build every band from two elements with separate jobs. The outer one owns what spans the viewport: background, top and bottom padding, any full-bleed border. The inner one owns the measure: the maximum width, the centering, and the side gutters.

```html
<section class="bg-card py-20 lg:py-28">
    <div class="mx-auto w-full max-w-7xl px-6 lg:px-8">
        …
    </div>
</section>
```

- Pick the inner recipe once per site (`max-w-7xl px-6 lg:px-8` is typical) and repeat it verbatim in the header, every block and the footer. The header bar's inset and the footer's outer columns land on the same two lines as everything between them.
- A full-bleed moment — an image stage, a marquee, a `bg-foreground` band — breaks the outer element only. Its text still sits in the shared inner container.
- A framed design that draws `border-x border-border` down the page puts those rules on the container itself, so the frame and the content edge are one decision.
- When two stacked blocks divide the width the same way — a half-width card grid above a half-and-half split, say — give them the same column definition and the same gap so the interior edges line up too, not only the outer ones. Whole-number ratios (`lg:grid-cols-[7fr_5fr]`) are easier to match across blocks than decimals.

## Left-aligned or centered

| Composition | Where it works | How it is built |
|---|---|---|
| Left-aligned | feature grids, splits, long or dense content, anything with an asymmetric body | heading group starts at the container's left edge; its own `max-w-2xl` or so limits the measure without moving it |
| Centered | the hero, a closing call to action, a logo strip, symmetric content such as a row of plans | heading group gets `mx-auto` and `text-center`; what sits under it is symmetric too |

The common mistake is a left-aligned block whose wrapper is a narrow centered box: the text is flush left, but flush left of nothing, stranded some distance in from the page margin. Left-aligned content belongs on the container edge. Cap the width of the heading or paragraph itself and leave the wrapper at full container width.

The same goes for a grid or list that is meant to fill the block. If it is the body of the band, let it run edge to edge; a second, tighter `max-w-*` around it makes it hover in the center and breaks the margin. A narrower box is right only for things that are objects in their own right — a form, a pricing pair, a comparison table, a centered product window — where being visibly bounded is the point.

A centered block directly beneath a left-aligned one makes the margin jump. Put something between them that resets the eye — a background change, a hairline, a full-width element closing the block above — or left-align the second one. Across a page, centered heading groups should be the minority; a run of them in a row is one of the marks of a generated page.

## Space shows relationships

Before any border, color or size change, distance tells the reader what belongs together. A page is rectangles inside rectangles — page, block, group, item, text — and the gaps should grow as you move outward.

- More space around a group than inside it, always. A label equidistant from its own input and the one above floats between them; a heading with equal space above and below belongs to neither section. Headings in running text take clearly more space above than below.
- List items get a gap larger than their own line spacing, or the lines of one item run into the next.
- Every value comes from the Tailwind spacing scale. Gaps of 26, 24, 22 and 15px in one card look subtly wrong even when nobody can say why. If a gap looks off, move a whole step on the scale, not a pixel.
- The steps are uneven on purpose: a 4px change matters at 12px and vanishes at 120px. Small gaps move in small steps (`gap-1`, `gap-2`, `gap-3`), large ones in large steps (`py-16`, `py-24`, `py-32`).
- Inside a block, a typical ladder is `gap-2` between a title and its text, `p-6` inside a card, `gap-6` to `gap-8` between cards, and the block padding from [rhythm-and-variety](../principles/rhythm-and-variety.md) between bands. Write the roles once and reuse them.
- Start with too much space and take it away. Adding space until something stops looking cramped stops at the minimum; removing it from a generous start stops at right. An element that looks a little airy alone usually looks correct once the page is around it.
- Density is a decision. A comparison table, a dense spec list or a drawn dashboard can be tight on purpose; a marketing block lands there only by accident. Generous space reads as confidence and focus; fullness reads as abundance and bargain.
- Empty space is a shape in the composition, not leftover. Treat each large empty area as something chosen.
- When unsure between two steps, take the larger.

## Widths

- Don't fill the screen because it is there. Give each element the width it needs; edge space never hurts. A block's content does not go full container width just because the header does.
- Elements with an ideal width — a sign-in card, a form, a newsletter box, an article column — take `max-w-*` and stay that wide, shrinking only when the viewport does. Expressing them as column spans makes them wider on a tablet than on a desktop.
- Elements with a fixed job — a docs rail, a filter column, an avatar — take a fixed width (`w-64`, `grid-cols-[16rem_minmax(0,1fr)]`); the main area flexes. A sidebar sized as a fraction of the screen bloats on wide displays and crushes on narrow ones.
- Narrow content on a wide screen is split into columns rather than stretched. A settings or contact form can put its section title and a sentence of explanation in a left third and the fields in the right two-thirds.
- Paragraphs hold to the measures in [type.md](type.md); a field is sized to what it will hold, not full width by default (see [forms](../standards/forms.md)).

## Alignment within a block

- Every element aligns with at least one other: an edge, a centerline, the container edge. Something aligned with nothing looks dropped.
- One alignment per component. A card with a centered title, left-aligned avatars and a right-aligned photo makes the eye zig-zag.
- Center only short text — a headline, a lede, an empty state. Anything longer than a few lines reads flush left; the exact limit for openers is in [section-openers](../standards/section-openers.md).
- Mixed sizes on one line share a baseline, not a vertical center (`items-baseline`): a price and its "/mo", a name and its role.
- Logos, icons and irregular shapes are aligned by visual mass, not by their boxes; a triangle play icon centered by its box looks off-center.
- Bullets, list numbers and opening quote marks can hang outside the text edge, so the text itself keeps a clean left line.
- Group by shared edges before reaching for a box. A title, photo, name and date on one left line, with counts and actions on one right line, read as a single unit with no border around them; [surfaces.md](surfaces.md) has the rest of that ladder.
- Symmetry is calm and formal, asymmetry is active. Pick one per block on purpose; a symmetric block needs strong contrast of size and space to stay interesting, an asymmetric one needs a strong shared edge to stay ordered.
- Unequal margins can carry a plain layout: a deep top margin, text set low, a heading pushed to one side of an otherwise empty band.

## Grids inside the container

The container sets the page's two outer edges; a block's grid divides the space between them. Which grid to use — manuscript, column, modular or hierarchic — how to span it, and how to break it once on purpose are in [grids.md](grids.md).

## From phone to desktop

Write the phone layout as the unprefixed classes and add to it upward: `sm:` for large phones and small tablets, `md:`/`lg:` where a second column genuinely fits, `xl:` for air. What changes at a breakpoint is usually column count, gap, block padding and what is visible — not the design.

- Anything side by side on desktop becomes a single column on a phone. A sidebar, a filter rail or a secondary nav does not get thinner; it moves above the content, into a disclosure, or into the mobile sheet.
- Body copy holds at 16px or more on a phone. `text-sm` is for labels and metadata, and for supporting copy only from `sm:` up. Display type goes the other way: the hero `clamp()` lands at its small end on a phone, so headings shrink while body and controls do not.
- Controls get more generous as the screen gets smaller, not less: a button that is `py-2` on desktop wants `py-3` on a phone to reach a 44px target. Write the phone size first and tighten with `sm:`.
- Decide the stacking order. A split that reads text-then-visual on desktop should not bury the button two screens under a tall mock on a phone.
- Wide things that cannot reflow — a comparison table, a code sample — scroll inside their own box with a visible edge. The page itself never scrolls sideways.
- Source order is the phone order. Don't rearrange meaning with `order-*` at a breakpoint; the screen and a screen reader should agree.

Content priority, type and component sizes per width, navigation, input and images across widths are covered in [responsive.md](responsive.md).

## Container queries

A breakpoint knows the width of the window, not the width of the slot a component was given. A card that appears three-up in one block and alone in a sidebar-width column in another needs to respond to its slot. Put `@container` on the closest wrapper around the thing that adapts — the grid cell or the card's own shell — and use `@md:`, `@xl:` and so on inside it. Putting it on the page container gives you a viewport query with extra steps, because that element is nearly as wide as the window.

Use viewport breakpoints for page structure (columns per block, block padding, nav collapse) and container queries for the insides of reusable pieces.

## In the project

- The container recipe is markup, repeated per block. If it changes, it changes in every block, the header and the footer in the same change.
- Heading widths are set on the element (`max-w-2xl`, `text-balance`), never tuned to the current string. Someone will write a headline twice as long; it should wrap inside the same edge, not push it.
- Grids are fed by lists that change length. Choose column counts that survive one row more or fewer — a four-up that gains a fifth card, a three-up that drops to two — and avoid layouts that only balance at today's count.
- A block brought in from elsewhere, a component library or another project, arrives with its own container (`mx-auto w-full max-w-6xl px-6 lg:px-8`, say) and sometimes its own token names. Map any names the project lacks onto the project's tokens in `@theme`, or the block renders unstyled; then bring its container in line with the site's recipe, or it sits a few pixels off everything around it.
- Background and band color come from tokens on the outer element: `bg-background`, `bg-card`, `bg-muted`, or the one `bg-foreground` band.

## Check

- A vertical guide dropped on the first block's left content edge touches the header's mark, every left-aligned heading, and the footer's first column.
- No left-aligned heading group starts visibly inside the page margin.
- Full-width grids reach both container edges; only self-contained objects sit in a narrower box.
- A centered block never follows a left-aligned one without a visible reset between them.
- At 390px: one column, no sideways scroll, body copy at 16px or larger, tap targets at 44px, and the call to action arrives before the tall visual or immediately after the lede.
- `@container` sits on a component's near wrapper, not on the block's `max-w-*` element.
- Squinting at a block, its groups are still distinct: more space around each group than inside it, and every heading closer to what follows than to what precedes it.
- Every gap is a Tailwind scale step; no arbitrary pixel values in spacing.
- Forms, sign-in cards and article columns are held by `max-w-*`, rails by a fixed width; none is a fraction of the screen.
- Each component uses one alignment, and mixed sizes on one line share a baseline.
