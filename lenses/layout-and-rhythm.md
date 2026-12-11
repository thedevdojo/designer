# Lens: Layout & Rhythm

Fixes how things are grouped, lined up and given room: what sits with what, which edges agree, and how the space is paced down the page. It does not change the brand, drop content or alter how the page behaves. Keep the [lens contract](README.md).

**Reach for this when:** a block feels cramped or adrift, edges wobble from block to block, related things sit as far apart as unrelated ones, every band has the same padding, a card row goes ragged, a desktop layout was squeezed onto a phone instead of recomposed.

## The thinking

Intentional spacing is not equal spacing. A page where every gap is 32px and every band is 96px is evenly spaced and has no rhythm: nothing is grouped, nothing is set apart, and the eye has no rests. Space says what belongs together (small gaps) and what is a new thought (large ones), so the fix for a flat page is usually *more difference* between the gaps, not more consistency. What must be consistent is the system the differences come from: one container edge, one column gap, one scale of block padding.

## May change

| Property | Within |
|---|---|
| Gaps inside a block | So related items sit visibly closer than unrelated ones; onto the page's spacing scale |
| Block padding and seams | Varying it on purpose along the scale in [rhythm-and-variety](../principles/rhythm-and-variety.md); fixing doubled padding where two bands meet |
| Alignment | Bringing strays onto the shared container edge; aligning baselines and card actions; one column gap across grids |
| Grouping treatment | Stepping down the ladder in [restraint](../principles/restraint.md): a card to a hairline, a hairline to space, where the grouping still reads |
| Column structure inside a block | Ratios and spans, so stacked blocks share interior edges; how a row behaves when an item is added or removed |
| Phone recomposition | Stacking order, what crops instead of shrinking, tap-target spacing at 390 |
| Width of text containers | Only where a wrapper, not the text, was carrying the measure ([layout.md](../foundations/layout.md)) |

## Protects

- **Identity.** Palette, tokens, typefaces, the type scale, radius and shadow recipes, pictures, the signature element.
- **Important content.** Nothing is removed, hidden or reordered across blocks to make a layout work. Hiding content is the owner's call.
- **Page behaviour.** Links, forms, menus, states, scripts, breakpoints that carry behaviour, anything a framework or editor depends on.
- **The composition the direction chose.** The hero's skeleton and whatever the note lists under **Preserve**. A deliberate asymmetry, an intentional tight band or an edge-anchored element is not a misalignment.
- **Deliberate inequality.** Do not even out spacing that is unequal on purpose. Before changing a gap, ask what it is saying.

## How to work

1. On each capture, draw the page's left and right edges in your head and note every element that misses them without a reason.
2. For each block, name its groups. Check that the gap inside a group is smaller than the gap between groups, and that a heading hugs what it introduces.
3. Read the block paddings top to bottom as a list of numbers. All the same is a finding; two maximums back to back is a finding; a seam that is the sum of two defaults is a finding.
4. Add an item to each list and remove one, in your head or in the browser. Rows that break are layout bugs ([designed-for-data](../principles/designed-for-data.md)).
5. At 390, look for columns shrunk until they fit. Recompose them.
6. Make the smallest change that fixes each problem, in the spacing values the page already uses.

## Check

- The same tokens, faces, pictures, copy and content are on the page; nothing was hidden or removed.
- Every interactive element behaves as before, at both widths.
- One left edge and one right edge run the length of the page, apart from deliberate full-bleed or offset elements.
- Inside every block, related items are visibly closer to each other than to their neighbours.
- Block padding varies down the page on purpose, and no gap was equalised that the direction note or the page's own pattern shows to be intentional.
- Each change names its viewport and its rule; anything out of scope is in the report, not in the diff.
