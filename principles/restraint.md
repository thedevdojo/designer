# Restraint

Use the lightest treatment that does the job. Every border, shadow, tint and color is a small demand on attention, and a page has a fixed budget.

**Carry this into:** grouping content, choosing surfaces, reaching for color, adding decoration.

## The idea

The first instinct when content needs organizing is to put it in a box. Boxes feel like design. But a page of boxes is a page of edges, and the content ends up competing with its own containers. Premium pages look calm because most of their structure is carried by space and alignment, with a line or a surface brought in only where space was not enough.

## Escalate, one step at a time

| When | Reach for |
|---|---|
| Items are closely related and already contrast (a big number over a small label) | Space alone |
| Siblings in one context need telling apart (stats in a row, rows in a list) | A hairline: `border-border`, never a solid gray |
| Content is secondary or nested | A recessed well: `bg-muted` |
| Content is independently clickable, or a different kind of thing from its neighbors | A card: `bg-card` with a hairline |

Skipping straight to the last row is the common mistake. Step down the table until the grouping stops reading, then step back up once.

## The same discipline elsewhere

- **Color.** One accent, spent on what matters most. Neutrals do the structural work.
- **Depth.** One recipe per page: a hairline plus one soft shadow, or flat. A stray heavy shadow or glow reads as a different designer.
- **Type.** Two families and a mono at most; two or three weights.
- **Decoration.** A flourish earns its place by reinforcing the design's one signature idea. A second flourish dilutes the first. The techniques a design may choose, each behind a gate, are in [decoration](../foundations/decoration.md).
- **Structure.** Eyebrows, section numbers, arrows, mono labels and status dots are information. Each one must carry something the visitor would otherwise lack: a fact, a destination, a real sequence, a live state. Used as texture on every block they are the look of a generated page.
- **Motion.** One resolving beat per page. See [Motion](../foundations/motion.md).

## Restraint is not blandness

A design still needs a point of view: a signature element, a distinctive type choice, a composition nobody has seen on a hundred other sites. Restraint is what lets that one loud thing be heard. Spend boldly in one place and nowhere else. How to arrive at that point of view is in [choosing-a-direction](choosing-a-direction.md).

Restraint works in both directions. It never means removing useful density, an edge, humor, asymmetry or expressive motion because it is unusual, and it never means swapping a distinctive choice for a fashionable neutral one. A design that declared a bold color strategy, a heavy display face or a textured surface is exercising restraint when it holds to that one decision everywhere.

Simplifying has a floor as well. Nothing a visitor needs is removed to make a page calmer: labels stay on fields, the price stays on the pricing page, the way back stays visible.

## The removal test

For any element you doubt:

1. Name it exactly: "tracked eyebrow", "radial light", "nested card", "icon tile", "status pill".
2. Say what job it does: information, state, action, hierarchy or brand meaning.
3. Remove it in your head. If the meaning survives and the block is clearer, delete it.
4. If removing it loses something real, make the smallest correction with the existing system.
5. Add a replacement only when the page needs one. Do not compensate with a new effect.

The full list of patterns worth running through this test is in [generic-tells](../reference/generic-tells.md).

## Where character shows

Personality is spent like the accent: in a few places that earn it. On a site those are the signature element, the 404 page, what a form says when it succeeds or fails, an empty list, and perhaps one hover detail. Everywhere else the page is clear and quiet.

- **The neighbor test.** A moment has character only if a neighboring product could not use it unchanged. "Thanks, we'll be in touch" fits every company there is; a confirmation that says what happens next, in this product's own terms, fits one. Hold the signature visual, the 404 line and the hero's beat to the same test.
- **Useful first.** A success message confirms what was received and what follows. An error names the problem and the way out before anything else. An empty state points at the next action. Warmth comes after clarity, and nothing is playful about money, lost work, privacy or being blocked.
- **It costs the visitor nothing.** No moment delays the task, hides a control, plays a sound or has to be sat through; the page is as fast and as obvious with it removed.
- **It survives repetition.** What charms once and grates by the tenth time belongs on something that happens once.

## Check

- Most grouping on the page is done by space and alignment; cards are the exception, and each holds something clickable or distinct.
- Dividers are low-contrast hairlines from the `border` token, not solid grays.
- One depth recipe on the page.
- The accent can be counted on one hand in any viewport.
- You can name the design's signature element, and there is only one.
- Every eyebrow, number, arrow, label and status dot carries a fact, a destination, a real sequence or a live state; deleting any one would lose information.
- Every decorative layer left on the page has a job its author can state in a clause.
- The signature element, the 404 line and the form's success and error messages each pass the neighbor test; none is a stock phrase, and each is still clear with the personality taken out.
