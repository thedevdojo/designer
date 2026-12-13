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

## From phone to desktop

Write the phone layout as the unprefixed classes and add to it upward: `sm:` for large phones and small tablets, `md:`/`lg:` where a second column genuinely fits, `xl:` for air. What changes at a breakpoint is usually column count, gap, block padding and what is visible — not the design.

- Anything side by side on desktop becomes a single column on a phone. A sidebar, a filter rail or a secondary nav does not get thinner; it moves above the content, into a disclosure, or into the mobile sheet.
- Body copy holds at 16px or more on a phone. `text-sm` is for labels and metadata, and for supporting copy only from `sm:` up. Display type goes the other way: the hero `clamp()` lands at its small end on a phone, so headings shrink while body and controls do not.
- Controls get more generous as the screen gets smaller, not less: a button that is `py-2` on desktop wants `py-3` on a phone to reach a 44px target. Write the phone size first and tighten with `sm:`.
- Decide the stacking order. A split that reads text-then-visual on desktop should not bury the button two screens under a tall mock on a phone.
- Wide things that cannot reflow — a comparison table, a code sample — scroll inside their own box with a visible edge. The page itself never scrolls sideways.

## The widths in between, and beyond

Designing 390 and 1440 leaves the middle to chance, and the middle is where tablets and small laptops live.

- **640–1023** is its own layout. Three columns usually become two, a split may stack with its visual capped in height, and the header keeps its call to action beside the menu button. A phone stack stretched to 900px wide (one huge card per row) is as wrong as desktop columns squeezed to it.
- **1024–1279** is the small laptop: full navigation if it fits, tighter gaps, and the hero checked at 800px tall.
- **Breakpoints come from the content.** Add one where this layout stops working, not where a device list says; show the nav links as soon as they fit.
- **1920 and up**: the container stays capped and centered and the margins grow. Grids keep their 1440 column count, nothing sized in `vw` goes without a ceiling, and the hero still fits one screen.
- **320** is walked as well as 390: it is the narrowest phone and it is what a desktop becomes at 400% zoom ([accessibility.md](accessibility.md)).
- **Zoom out to test structure.** At 50% browser zoom a page shows its skeleton: drifting edges, uneven gaps and a missing rhythm are suddenly obvious.

The full list of widths and what counts as broken at each is in [viewport-checks](../reference/viewport-checks.md).

## Input, safe areas and what is hidden

- **Capability, not width.** A wide screen may be touch and a narrow one may have a mouse. Hover styles belong in `@media (hover: hover)` (Tailwind's `hover:` does this), and larger targets come from `pointer-coarse:` where a control is small on desktop.
- **Safe areas.** With `viewport-fit=cover`, fixed bars and full-bleed content respect the notch and the home bar: `padding-inline: max(1.5rem, env(safe-area-inset-left))`, `pb-[env(safe-area-inset-bottom)]` on a bottom bar.
- **Heights in `dvh` or `svh`.** `100vh` on a phone is taller than the visible screen while the browser's bars show.
- **Hidden content needs a cue.** A row that scrolls sideways shows it by cutting its last visible item at the edge, 16–32px of the next one peeking. A recipe that keeps the page gutter and snaps cleanly:

```html
<ul class="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-6 scroll-px-6" tabindex="0" role="region" aria-label="Customer stories">
    <li class="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[30%]">…</li>
</ul>
```

  The first item starts on the page's left edge, the padding is inside the scroller so nothing looks clipped, and the list can be scrolled from the keyboard. A rail stays a rail on a phone.
- **A phone gets the content.** Text shown at 1440 and hidden at 390, navigation aside, is a defect, not a responsive strategy.
- **Source order is visual order.** No `order-*` or `flex-row-reverse` to rearrange content between breakpoints; the keyboard and a screen reader follow the markup.

## Things that break widths

- `w-screen` and `100vw` include the scrollbar and cause sideways scroll: use `w-full`.
- A fixed `h-*` on a box that holds text clips it when the text grows: use `min-h-*`.
- A flex or grid child holding a long word, a URL or a `<pre>` needs `min-w-0`. An arbitrary grid template with a picture inside is written `[minmax(0,5fr)_minmax(0,7fr)]`; a bare `fr` track is pushed wide by its content.
- A sideways-scroll guard on the root is `overflow-x: clip`, never `hidden`, which makes a scroll container and breaks `position: sticky`. The guard hides nothing that matters only if the real overflow has been found and fixed first.
- Two sticky elements at `top-0` collide: the second takes a `top` equal to the first one's height.
- A scrolling panel inside the page takes `overscroll-contain`, so reaching its end does not scroll the page behind.
- One split line per page helps: where several blocks divide the width, they divide it at the same place, and split rows are top-aligned or centered consistently.
- A picture that must run full-bleed inside a reading column uses a grid with named lines (a content track and a full track), not negative margins guessed per breakpoint.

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
- `document.documentElement.scrollWidth - clientWidth` is 0 at 320, 390, 768, 1024, 1440 and 1920, and a sticky header still sticks.
- At 320px and at 200% zoom nothing clips or overlaps; at 1920 the page is the 1440 layout with wider margins.
- Between 640 and 1023 the layout has been composed, not left as squeezed desktop columns or a stretched phone stack.
- A sideways scroller shows a cut-off item at its edge, and its first item starts on the page's left edge.
- At 390px: one column, no sideways scroll, body copy at 16px or larger, tap targets at 44px, and the call to action arrives before the tall visual or immediately after the lede.
- `@container` sits on a component's near wrapper, not on the block's `max-w-*` element.
