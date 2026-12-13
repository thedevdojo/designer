# One page, one system

A page reads as designed when every repeated decision is made once. The second time a visitor meets a button, a card, a gap or a block heading, it should be the one they already learned.

**Carry this into:** every block you add to a page that already has blocks, every polish pass, every change that touches a shared rule.

## Why it matters

Nobody notices consistency. They notice its absence, and they read it as carelessness: a secondary action that is an outlined button in the hero and a text link in the pricing band, two card recipes that are almost the same, a column gap that tightens by eight pixels halfway down. None of these is wrong alone. Together they say that the page was assembled, not designed.

The cure is cheap. Before adding anything, look at what the page already decided and reuse it exactly. "Roughly the same" is the failure; "the same" is the goal.

## The decisions a page makes once

| Decision | Made where | Then |
|---|---|---|
| Primary and secondary action | The hero | Every later pair of actions uses the same two recipes. If the hero's secondary is a text link with an arrow, so is the one in the closing band. |
| Block opener | The first block after the hero | Eyebrow, headline and supporting line keep their size, weight, color tier and spacing in every block. |
| Container recipe | The first card or panel | Hairline or tint or shadow: pick one, and every sibling container matches, radius included. |
| Column gap | The first multi-column block | Grids and split layouts share it. Read the existing value before writing a new one. |
| Left edge | The header | Content starts on the same line down the page unless a block is deliberately full-bleed or offset. |
| Repeated ideas | Wherever they first appear | A price, a stat, a caption, a quote attribution: the same idea gets the same type treatment each time. |
| Spacing scale | The first block | Every gap comes from one short scale ([spacing](../foundations/spacing.md)). |
| Motion | The first thing that moves | One duration and curve per kind of thing: all buttons, all cards, all panels. |
| Words | The first time a thing is named | One name per concept and one wording per action, site-wide ([copy](../standards/copy.md)). |
| The direction | Before the first block | The idea, the signature move and the color strategy hold from header to footer ([choosing-a-direction](choosing-a-direction.md)). |

## Alignment down the page

Centered and left-aligned blocks can share a page, but their order matters. A centered block directly beneath a left-aligned one makes the eye jump sideways for no reason, unless something separates them: a change of background, a visible rule, or a full-width element closing the block above.

Centering suits symmetrical content: the hero, a closing call to action, a row of pricing columns, a logo strip. A centered hero is also the most common generated one, so choose it on purpose ([hero](../standards/hero.md)). Feature grids, split layouts and anything text-heavy read better from a left edge. Across a whole page, left-aligned openers should outnumber centered ones.

## In the stylesheet

Most of these decisions already live in one place: the project's tokens and shared component classes in its stylesheet. When two blocks disagree, the fix is usually to move both onto the shared rule, not to patch one of them. A value that appears as an arbitrary utility in two blocks is a token that has not been named yet.

## Check

- Every primary action on the page is one recipe, and every secondary action is one other recipe.
- Block openers are interchangeable: swap any two and nothing looks off.
- Cards and panels at the same level share radius, border and shadow.
- Multi-column blocks share one gap, and one left edge runs the length of the page.
- No centered block sits directly under a left-aligned one without a band, rule or full-width element between them.
