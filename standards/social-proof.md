# Social proof

Customer quotes and the strip of company names that says "others already trust this". Both are borrowed credibility, so the one thing to get right is that they look quietly true: clean text edges, a real-sounding person under each quote, and names set with restraint instead of shouting.

**Reach for this when:** setting a testimonial card or a wall of them, a single large pull quote, the attribution line under a quote, a "used by" strip under a hero, a partner or customer row anywhere on the page

## The thinking

Proof works when it reads as evidence and fails when it reads as decoration. A quote is a piece of typography first: the words are the content, the person is the footnote, and the quotation marks are punctuation that should not disturb the left edge the rest of the block lines up on. A row of names is quieter still — it sits at the metadata end of the text tiers, because the moment it competes with the headline it looks like bragging.

Both are lists an owner will edit. Quotes arrive at twelve words and at sixty; a strip has five names today and seven next month. The layout has to absorb that without a ragged row of attributions or a lonely name stranded on its own line.

## Proof by strength, and where it goes

Strongest first: a named customer with a specific result, a named customer's words, a recognizable name, a count, an anonymous quote. One strong piece beats a wall of weak ones.

- **Proof sits beside the doubt it answers**: the security quote by the security claim, the speed figure by the speed claim, a short strip under the hero. It is not all saved for one block near the bottom.
- **A quote that works is a before and after**, in the customer's words, in about forty words or fewer: what was wrong, what changed, by how much. "Great product, highly recommend" proves nothing.
- **Exactly three glowing testimonials of equal length** is the generated pattern. Real proof is uneven: one long, two short, a figure.
- **A stat strip is proof only if the figures are real** and say what they measure and over what period.
- **On a real business's site, nothing is invented**: no customers, quotes, logos, ratings, awards or compliance badges. Where there is no honest proof, the block is left out ([stand-in-content](../reference/stand-in-content.md)).

## The quote

- The opening mark hangs in the margin so the first letter of the quote, the lines under it and the attribution share one left edge. Draw both marks with pseudo-elements and lift the opening one out of the flow:

```html
<blockquote class="relative text-foreground/78 before:absolute before:-translate-x-full before:content-['\201C'] after:content-['\201D']">Closing the books went from nine days to three.</blockquote>
```

- Keep the quote text tight against the tags, on one line. A line break or space between the tag and the text becomes a visible gap between the hanging mark and the first word, and a code formatter will happily introduce one.
- Because the marks come from CSS, the quote text carries none of its own.
- The hang needs somewhere to go: about half an em of free space to the left. Inside a card with `p-6` that is fine; inside an `overflow-hidden` box with tight padding the mark gets clipped. For a centered pull quote there is no left edge to protect, and inline marks are fine.
- Tiers: a single large quote is `font-display text-foreground` at heading scale with `text-balance`; quotes in cards are `font-sans text-foreground/78` at body size with `text-pretty`. Quote text is never `text-muted-foreground` — it is the content.

## Attribution

- Markup is a `<figure>` holding the `<blockquote>` and a `<figcaption>`. The caption is a 40px avatar, then the name in `text-sm font-medium text-foreground` over the role and company in `text-sm text-muted-foreground`. The avatar takes `alt=""` because the name is right beside it. Sizing, edge and ring treatment live in [people.md](people.md).
- In a grid of equal-height cards, each card is `flex flex-col justify-between` with two wrappers — the quote, and the attribution — so every caption rests on the same bottom line regardless of quote length.
- When lengths vary a lot, equal heights leave holes. A masonry wall (`columns-1 sm:columns-2 lg:columns-3` with `break-inside-avoid` on each figure) lets each card be as tall as its words.
- A company name beside the person is text, in the wordmark style below — not a logo file.
- Stand-in people get names that fit any face (Jordan Ellis, Riley Chen, Sam Whitlock), since the avatar behind an id is arbitrary. The same goes for the quote itself: no "she" or "he" in the wording.

## The name strip

When the names are stand-ins, a logo strip is typography. Each company is an invented wordmark set as text: `font-mono` or `font-display`, 13–15px, letter-spaced (`tracking-wide` to `tracking-widest`), `text-muted-foreground/80` at rest and `text-foreground` on hover, with the color transition from motion.md. No real brands, no SVG logos borrowed from anywhere.

- Variety comes from how each name is written in the data — `NORTHLANE`, `pellwood & co`, `Opal/Works` — not from styling the third item differently. Anything keyed to position breaks the day a row is reordered.
- Wrapping has to stay balanced: six names break 3 + 3, seven break 4 + 3, never 5 + 1. One count-proof way is to make the items `inline-block` inside a centered (or left-aligned) list with `text-balance`, so the browser evens the lines for whatever number arrives. A fixed grid works only while the count divides into it, which an owner will not preserve. Past eight or so names, a marquee is the better container — built the way motion.md describes, from one loop.
- Directly under a hero the strip is the hero's last line, not a new block. It follows the hero's alignment — left-aligned headline, left-aligned label and names; centered hero, centered strip — and sits close, without a full block's padding between them.
- The label ("Used by finance teams at") sits in the eyebrow style or `text-sm text-muted-foreground`. It is specific and says what the companies are (customers, integrations, press); "Trusted by thousands" is too vague to count as proof.

When the names are real (the owner's own customers, or integrations the product really has), real marks are right:

- One treatment per row, monochrome by default, never a mix of filled, outlined, bitmap and wordmark forms.
- Each mark sits in an equal box on a shared center line and is sized by the mass of its ink, not by the box: thin or tall marks get more room. About 32–48px tall in a strip, 20–28px in a footer. Squinting, none looks heavier than its neighbors.
- Each linked mark has an accessible name, and the files come from the owners' own published assets.

A marquee of names is a choice, not the default. It carries a visible pause control when it runs past five seconds, stops on focus, fades at its ends with a mask, and becomes a static wrapped row under reduced motion, so the names stay visible ([motion.md](../foundations/motion.md)).

## On a phone

Quote grids and masonry walls fall to one column; if there are many, show them as a horizontal snap row instead of a two-screen stack. The hanging mark still needs its half em, which the page gutter provides. The name strip wraps to two or three balanced lines at the same size — shrinking it below 13px to force one line makes it unreadable.

## In practice

Testimonials and names are lists, each written once in the markup. A marquee that needs a second copy of its track clones it with script and marks the copy `aria-hidden`, rather than writing the list twice. Each testimonial carries a quote, name, role, company and avatar; each name, the name and an optional link. If a star rating is present, its fill is `fill-primary` or a named token, and it counts toward the accent budget.

## Check

- The first letter of each quote lines up with the lines below it and with the attribution; the opening mark sits outside that edge, touching the text with no gap.
- Across a row of cards, avatars and names share one baseline.
- No quotation marks are doubled, and none appear in the quote text itself.
- A strip of stand-in names is text, in the metadata tier at rest, darkening on hover — no image files, no recognizable companies. A strip of real marks is one treatment, optically even, and its label says what the companies are.
- At least one piece of proof sits beside the claim it supports, above the last third of the page.
- Each quote names a specific change; testimonials are not three of identical length and tone.
- Add or remove one name and the strip's lines stay within one item of each other.
- Under a hero, the strip's left edge (or center line) matches the headline's.
