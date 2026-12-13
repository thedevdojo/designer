# Site header

The bar across the top of every page: brand, links, a quiet sign-in and one call to action, plus the sheet that replaces the links on a phone. The thing to get right is restraint — the header is furniture, and the hero beneath it is the room.

**Reach for this when:** building or polishing a top bar, a header dropdown, the scrolled state, the hamburger and its sheet, the header's call to action, or the gap between the bar and the hero headline

## The thinking

A header is seen on every page and read on almost none. Its job is to be findable and then get out of the way, so every decision leans quiet: text links without icons, one weight, one filled element at most, a height that never changes.

It is also the most stateful component on a marketing page: at rest over a hero, glass once scrolled, a panel open, a sheet at 390px. Each state is its own design, and the header is finished when all four have been looked at.

## What goes in the bar

Four things, left to right in the common arrangement: the brand (mark plus wordmark) linking to `/` (the visible wordmark is its name; add `aria-label` only when the link holds a mark alone, and then include the brand name: `aria-label="Northwind home"`); the links; a quiet secondary such as sign in; one call to action.

- The call to action is the only filled element in the bar, and it still sits a step below the hero's primary button. Two ways to get there: make it outlined or ghost, or keep the hero's fill and make it clearly smaller (`text-sm`, around 32–36px tall against the hero's 44–48px). Matching the hero in both color and size gives the first screen two primaries.
- Four to six links, each a plain noun a visitor would search for (Pricing, Docs, Customers), sized to the page's real destinations. A site with two destinations has two links, not five padded ones. The header's action uses the job's own verb: Book, Shop, Start free.
- Links are words only. An icon beside each top-level link turns a navigation row into a toolbar and breaks as soon as an owner adds a link with no obvious pictogram.
- States change color and background, never weight. A link that goes from `font-normal` to `font-medium` on hover or when current changes width and nudges its neighbors. Rest at `text-foreground/78` or `text-muted-foreground`, hover and current at `text-foreground`, optionally with a `bg-muted` pill behind it. The current page is never marked with `bg-foreground` or `bg-primary` — a loud fill in the bar outranks the call to action.
- Vertical centering across mark, links and buttons is exact: one `items-center` row, with link padding (`px-3 py-2`) giving each link a hover area without changing its text baseline. Even gaps between links; the bar's horizontal inset is the same container and padding as the blocks below, so the mark sits on the page's left edge.

Centering the links on the page, rather than in the leftover space between brand and buttons, takes three groups: the brand in a `flex flex-1` wrapper, the links at their natural width, the actions in a `flex flex-1 justify-end` wrapper. The two equal flexible sides hold the middle on the true center whatever the brand and buttons measure; the same construction centers a wordmark between two link groups.

## Other shapes

Brand left, links inline, button right is a good recipe and the most common one. Choose it for the page's destinations, not by reflex. Others a direction may call for:

- **Edge-aligned**: the wordmark and one or two links or an action at opposite edges, nothing in the middle.
- **A floating pill**: the bar inset from the edges with its own radius and surface.
- **A masthead**: a large centered wordmark over a rule, links beneath. Editorial.
- **A slab**: a heavy full-width bar in the foreground color.
- **Search-led**: a visible search or command field as the bar's center.
- **A banner above the bar** for one linked announcement, which scrolls away.

Whatever the shape: one line, about 56–80px tall, on the page's container edges.

## At rest and scrolled

At rest the bar is transparent over the page's opening block; after a few pixels of scroll it picks up a translucent `background` fill, a blur and a `border-border` hairline. `motion.md` owns the mechanism (`data-scrolled`, the transition); the design obligations are these:

- The height is identical in both states. Padding that tightens on scroll makes the whole bar jump; change surface, not size.
- The scrolled bar stays legible over every band it will cross, including a `bg-foreground` band on a light site. Check it parked over the darkest and the busiest block, not only over the hero.
- The glass is the one permitted glass surface on the page. It does not gain a shadow as well as a hairline.
- Glass has a fallback: with `backdrop-filter` unsupported, or under `prefers-reduced-transparency`, the fill goes near-solid and the bar still reads over the busiest band.
- `html` carries a `scroll-padding-top` a little taller than the bar, so anchored headings and focused elements never land beneath it.

## The dropdown

A link that has children becomes a trigger with a caret; the panel belongs to that trigger.

- It opens from the trigger and aligns to it — the panel's content edge lines up with the trigger's text, not with the bar or the viewport. A wide panel centered under its trigger is positioned with `left-1/2` and a negative margin, because `translate` is taken by the open motion.
- It drops: the closed state sits a few pixels above the open one (`translate: 0 -3px`) so the panel settles downward out of the bar. A positive starting offset makes it rise toward its trigger — see `foundations/motion.md` → A surface travels the way it opens.
- It wears the page's recipe: `bg-card`, `border-border`, the page's card radius and its one shadow. A dropdown is not the place for a second depth style.
- Rows are whole hit areas: padding on the anchor, a `hover:bg-muted` fill with a radius a step smaller than the panel's, title in `text-foreground`, optional description in `text-muted-foreground` a size down. The caret rotates while open and carries `aria-expanded` on its button.
- A small gap between bar and panel is bridged with padding on the panel wrapper (`pt-3`), not a margin, so the pointer never crosses dead space and closes it.
- A large panel (several groups of links) is laid out as columns under small group labels, each row a title with an optional one-line description, and at most one featured item. It is a list of links reached by Tab, not a `role="menu"`.

## On a phone

Below `lg` the links and buttons leave the bar (`max-lg:hidden`) and a toggle takes their place. A header that simply drops its links on a phone is unfinished. Between 640 and 1023 the bar has room to keep its call to action beside the toggle, and should; and where the links fit, they show. On a page with one job, a phone may also carry that action in a bottom bar that respects `env(safe-area-inset-bottom)`.

- The toggle is a 44px box (`size-11`) with a 20px glyph, swapping to a close glyph while open, with `aria-expanded` and a label.
- The sheet sits directly under the bar, `absolute inset-x-0 top-full`. Placed in flow inside a fixed header it makes the header tall, and the glass blurs the page under an invisible sheet. It scrolls inside itself (`max-h-[calc(100dvh-4rem)] overflow-y-auto`) while the body is locked, so nothing drifts behind it.
- Links are full-width rows at least 44px tall, measured on the anchor's own box (`flex px-3 py-3 text-base`), in `text-foreground`. A link with children flattens: its text becomes a small label in the page's eyebrow style and its children follow as ordinary rows. Nested accordions cost a tap and hide the pages people came for.
- Sign-in and the call to action sit at the foot of the sheet behind a `border-border` rule, side by side or stacked, each ≥ 44px tall, and tapping either closes the sheet.

## Clearing the hero

The header floats over the hero, so the hero owns the clearance. Look at the first screen at 1440×1000: the distance from the bar's bottom edge to the headline (or eyebrow) should read as a deliberate band of air, commonly 80–128px on desktop and 56–80px on a phone, and never less than the bar's own height.

## Built for links that change

Treat the links as one list of entries, each with text, a URL and optional children (which may carry a description), and the brand, sign-in and call to action as content that will be rewritten. Markup branches on properties of a link — does it have children — and nothing else:

```html
<!-- a link with children: trigger + panel; any other link: -->
<a href="/pricing" class="rounded-lg px-3 py-2 text-foreground/78 hover:text-foreground aria-[current]:text-foreground">Pricing</a>
```

No styling by position (first, last) and no matching on a label such as "Pricing": an owner will reorder, rename, add a fifth link and move the dropdown to the third position, and the bar has to hold. Try it with one extra link and one long label, and confirm the row still fits at 1024px. The desktop list and the sheet both render from the same list, so a link added once shows up in both; a link typed by hand into one of them is a bug waiting for the first edit. The brand mark is drawn inline SVG at 20–24px with `fill-current`, per `foundations/imagery.md`.

## Check

- The bar holds exactly one filled element, and it is visibly lighter or smaller than the hero's primary button.
- Hovering a link or landing on its page changes color or background only; no neighbor shifts by a pixel.
- Bar height is the same number at rest and scrolled, and the scrolled bar is readable when parked over the page's darkest band.
- An open dropdown lines up with its trigger's text, shares the page's radius, hairline and shadow, and its caret is rotated.
- The number of links equals the number of real destinations, and at 768px the call to action is still in the bar.
- Jumping to any in-page anchor leaves its heading clear of the bar, and with `backdrop-filter` off the scrolled bar is still readable.
- At 390px the sheet hangs under the bar, every row and button measures ≥ 44px on its own box, and the page behind does not scroll.
- On the first screen at 1440×1000 the air between bar and headline looks intended, and the markup contains no position- or label-based styling of links.
