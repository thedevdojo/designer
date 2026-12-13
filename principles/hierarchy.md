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
5. **Position and fill.** One filled element per view. The accent appears on at most three elements in a viewport (under a restrained color strategy; see [color](../foundations/color.md)), and if everything glows, all but one get demoted.

## Three questions and a few numbers

A visitor arriving anywhere asks three things: where am I, what is the main thing here, and what can I do next. A view that answers all three at a glance has its hierarchy right.

- **Order follows importance.** What matters most comes first in the view and first in the markup. Source order is a ranking too.
- **Few choices at each decision.** Past about four options side by side (plans, buttons, nav groups, cards asking for a click), people stop comparing and start skimming. Group, cut or stage the rest.
- **"At most one" filled action, not "exactly one".** A view of reference content may have none. Equal choices get equal weight: three plans a visitor is choosing between do not get three filled buttons, and two options that really are equal are two outlined ones.
- **The grayscale test.** With color removed, the ranks still hold: the primary action still leads, the current item is still findable. Hierarchy that lives only in hue is not hierarchy.
- **Hierarchy first, look second.** Get the ranking working in plain neutrals before the direction's color and character go on.

## Labels and numbers

A label exists to explain a value, so the value leads. In a stat, the figure is large and foreground; its unit and caption are smaller and muted-foreground. In a price, the currency mark and the period are visibly smaller than the number. In a table, the primary column is foreground and the rest recede. When the data is self-explanatory, drop the label entirely, or merge it into the value: "12 seats left" needs no "Availability:" in front of it. (A dashboard tile is the exception, where the label is what a scanning eye looks up first; see [app-screens](../standards/app-screens.md).)

## Drawn interfaces

A mock product window obeys the same rule or it reads as a diagram: the primary row in foreground, meta in muted-foreground, timestamps at muted-foreground/80, one selected state, one accent.

## Check

- Blurred or shrunk to a thumbnail, each block still shows a clear first, second and third read.
- At most one filled action per view, and the accent kept to its budget under the design's color strategy.
- In grayscale every rank still holds.
- A newcomer can say where they are, what the main thing is and what to do next.
- No more than three font weights on the page.
- Values outrank their labels; units and periods are smaller than the figures they follow.
- Related elements are visibly closer to each other than to their neighbors.
