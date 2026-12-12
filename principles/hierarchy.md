# Hierarchy

In any view, one thing is most important, a few things support it, and the rest is reference. Design is the work of making that order visible without being told.

**Carry this into:** every block, card, table row and mock interface.

## The idea

Squint at the screen. What survives the blur is your hierarchy, and it should be what you meant. If three things survive equally, nothing is leading; if nothing survives, everything is whispering.

Emphasis is relative, which is the useful part. When something does not stand out enough, making it bigger is the expensive fix: it costs space and drags the layout with it. The cheap fix is to quiet its neighbors. A label drops a color tier, a secondary button loses its fill, a border becomes a hairline, and the thing you cared about rises without moving.

## The levers, in the order to reach for them

1. **Color tier.** The text tokens are a hierarchy already: `text-foreground` for what leads, `text-foreground/78` for body copy, `text-muted-foreground` for support, `text-muted-foreground/80` for metadata. Most hierarchy problems are one tier off. Body copy never sits on the metadata tier.
2. **Weight.** Two weights carry a page; three is the ceiling. Weight separates a heading from its paragraph better than a size bump does.
3. **Size.** Reserve real jumps for real differences in rank. Neighboring sizes that differ by a pixel or two read as a mistake.
4. **Space.** What belongs together sits closer than what does not. A heading hugs the text it introduces and keeps its distance from what came before.
5. **Position and fill.** One filled element per view. The accent appears on at most three elements in a viewport, and if everything glows, all but one get demoted.

Combine levers rather than maxing one: tier plus weight gives more distinct levels than size alone, and size alone makes the lead too big and the support too small. Each level uses the same one to three cues everywhere it appears. To push something back, drop a tier or a size; never a weight under 400, which only makes small text hard to read. When tuning, change one lever at a time so you can see what it did.

## Group, order, then style

Styling comes last. First group the content that belongs together, then order the items inside each group and the groups themselves by importance, and only then decide sizes, tiers and weights. Hierarchy built in greyscale first is honest; color added early hides a weak structure, and any tier that is told apart only by hue fails in greyscale anyway.

Order means position on screen, and the markup follows it. The thing that leads is first in the source and first in the eye; prominence comes from tier, weight and size, never from reordering with CSS, so a keyboard or screen-reader visitor meets the page in the order everyone else sees it.

## Relationships, not just rank

Hierarchy is not only a ranking. A post is *by* an author, *on* a date, *filed under* a topic; naming the relationship tells you what sits together and how close. Moving a piece changes what it says: a comment count beside the article says comments matter, tucked into the meta line it says they do not. Regions also differ in kind (header, content, aside, footer), so rank inside each region rather than forcing one global order, and let importance follow the visitor's intent: a date is trivial on an evergreen page and vital on a changelog.

## The eye's path

- **One entry point per view.** The eye lands on the strongest contrast, then moves to the next strongest. Put the second thing near where the eye leaves the first.
- **Top-left is the default start** for left-to-right readers, and text-heavy pages are scanned down the left edge. Put headings and the words people hunt for on that path. Mirror all of this for right-to-left languages.
- **Each block has its own anchor.** Once the hero has scrolled away, every block needs one dominant element (a heading, a figure, an image) for the eye to land on.
- **Pick the field people hunt for.** In a list of events it may be the date, in a list of jobs the title; give that field the decisive size and step everything else down.
- **Density is a lever too.** An open area beside a dense one draws the eye; a page of uniform density gives it nowhere to start.

## Labels and numbers

A label exists to explain a value, so the value leads. In a stat, the figure is large and foreground; its unit and caption are smaller and muted-foreground. In a price, the currency mark and the period are visibly smaller than the number. In a table, the primary column is foreground and the rest recede. When the data is self-explanatory, drop the label entirely.

- **Merge a label into its value** when it reads as a phrase: "12 left in stock" rather than "In stock: 12", "3 bedrooms" rather than "Bedrooms: 3".
- **Let format do the labeling.** An email address, a phone number or a price identifies itself.
- **Lead with the label only when people hunt by it.** In a spec sheet, readers look for "Weight", not "1.2 kg"; there the term is the stronger tier and the value sits just below it (see [Data display](../standards/data-display.md)).
- Form fields keep their labels. "Drop the label" is about displayed data, never inputs, icons or filters.

## Drawn interfaces

A mock product window obeys the same rule or it reads as a diagram: the primary row in foreground, meta in muted-foreground, timestamps at muted-foreground/80, one selected state, one accent.

## Check

- Blurred or shrunk to a thumbnail, each block still shows a clear first, second and third read.
- Exactly one filled action per view, and no more than three accent-colored elements per viewport.
- No more than three font weights on the page.
- Values outrank their labels; units and periods are smaller than the figures they follow.
- Related elements are visibly closer to each other than to their neighbors.
- In greyscale, every level is still distinct; no tier depends on hue alone.
- Source order matches visual order; nothing is promoted by CSS reordering.
- Each block below the hero has one dominant element the eye lands on first.
- No displayed datum reads "Label: value" where the label could be merged, dropped or made quieter; form fields keep their labels.
- No text is de-emphasized with a weight under 400.
