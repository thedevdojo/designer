# Feature blocks

Any block that presents several capabilities, each with a name and a sentence: the feature grid, the benefit list, the bento. The thing to get right is that a page has more than one way of doing this. A marketing page usually needs two or three such blocks, and if they all arrive as three equal cards the page reads as generated.

**Reach for this when:** listing features or benefits with titles and descriptions, choosing between a grid, a bento, a split or a plain list, a page already has one three-up and needs another feature block, a feature grid has to survive an owner adding or removing a row

## The thinking

The content of a feature block barely varies — a name, a sentence, sometimes an icon or a small visual — so all of its character comes from composition. That is also why it is the first place a page goes generic: the three-card row is the path of least resistance, and the second time it appears the visitor stops reading and starts scrolling. A reviewer looking at the whole page checks exactly this: no two neighboring blocks share a composition, the same three-up never appears twice, and there is no long run of centered blocks.

So decide the feature blocks together, not one at a time. Give the most important capability the most room and a drawn piece of product; let the long tail of smaller features be a quiet list. Different weights deserve different shapes.

## Compositions

| Composition | What it is | Good for | How it takes one row more or fewer |
|---|---|---|---|
| Bento | uneven cells on one grid, one or two large cells holding drawn product UI | four to six features of unequal importance | each row carries its own size choice, and `grid-flow-dense` closes gaps |
| Split | heading group (or one visual) pinned on one side, features stacked on the other with hairline dividers | three to six features that explain one idea | the stack just grows |
| Offset grid | heading in the left columns, a two-column grid of features starting further right; left edge deliberately broken | six to eight short features | two columns absorb odd and even counts without an orphan looking wrong |
| List | full-width rows, `divide-y divide-border`, a mono index or icon, name left, sentence right | the long tail; technical audiences | indifferent to count |
| Even grid | three or four equal columns | once per page, for genuinely equal items | pick a column count whose leftovers look intentional; left-align the last row |

Beyond shape, vary the other axes between neighbors: alignment (centered heading group, then left), surface (open on `bg-background`, then cards on `bg-card`, then the one `bg-foreground` band), and density (one tight band, one airy one). Block padding stays on the page's scale but is not the same number every time.

What stays fixed across all of them is the heading group — eyebrow, heading size, lede tier and the gaps between them are identical in every block — plus one card recipe and one depth recipe. Variety lives in the layout, consistency in the parts.

More compositions, with sizes, are in [rhythm-and-variety](../principles/rhythm-and-variety.md). Three notes on the ones above:

- **A split has a job for each half.** One side shows, the other explains; one is denser than the other. Two equally crowded halves, or a split that is only a divider between two text columns, is the generic two-column. Consecutive splits differ in side or ratio, and three identical ones in a zigzag is its own template.
- **A feature is a named moment, shown.** "Reconcile in one click" beside the screen where that happens beats an icon tile and an adjective. Where there is nothing to show for a feature, fold it into a list rather than giving it an empty card.
- **Steps are for a real sequence** ([steps](steps.md)), and features are written as outcomes ([copy](copy.md)).

## Inside a feature

- A set of features is a description list: `<dl>`, each feature a `<div>` holding a `<dt>` (the name) and a `<dd>` (the sentence). The pairing is what the content means, it keeps a dozen small `<h3>`s out of the document outline, and the wrapping `<div>` is what the grid lays out.
- Name: `text-foreground`, in `font-display` when it is set at 20px or more and reads as a heading, otherwise `font-sans font-medium`. Sentence: `text-foreground/78` or `text-muted-foreground`, one sentence, held under about 45 characters per line in a column, with `text-pretty`.
- Icons come from one outline family at 20px with a 1.5px stroke, in `text-foreground` or `text-muted-foreground/80`. An icon in a tinted circle on every card is a known tell, and accent-colored icons spend the accent budget on decoration. Skipping icons altogether is a legitimate choice, especially for a list.
- Cards are optional. Features set open on the background, separated by space or a hairline above each, often look more expensive than the same content boxed.
- A visual inside a cell is a fragment of the product drawn in markup — a toast, three rows of a table, a small chart — with plausible data, at its true size. It is either clear of the cell's edge by about 24px or decisively cut by it, placed differently from cell to cell, and it fills the lower half or so of a visual-led cell rather than floating small in the middle.
- A visual-led cell is barely a card: the fragment is the thing to look at, so the cell's own border and shadow stay as quiet as the page allows.

## Holding up to edits

- A bento sized by position (`first:col-span-2`) rearranges itself wrongly the moment a row is added or reordered. Size is a property of each feature (`wide`, `tall`, `standard`) mapped to span classes, so whoever edits the content decides which feature is big and a new row arrives as a standard cell.
- The hairline-grid trick — `gap-px` over a `bg-border` parent — exposes a solid block of line color wherever a cell is missing. When the count can change, draw the hairlines as borders on the cells instead.
- Test every feature block at its count plus and minus one, and with one description three times longer than the rest. Rows align to the top; nothing is vertically centered against a neighbor that may grow.

## On a phone

Every composition collapses to a single column, which means three different desktop layouts can become the same stack three times. Keep them distinct at 390px with what survives: dividers against cards, icon against index number, a drawn visual leading one block and absent from the next. Large bento cells keep their drawn UI legible — simplify the mock before shrinking its text. Reveals follow motion.md; with a long list, stagger only the first six rows.

## Check

- Scanning the full page, no composition repeats in adjacent blocks and an even three-up appears at most once.
- Feature markup is a `<dl>` with `<dt>`/`<dd>` pairs.
- Heading groups match across blocks in size, tier and spacing, while the layouts beneath them differ.
- Accent color appears on no more than three elements in any one viewport of the block.
- With one row added and one removed, there is no hole, no stretched orphan and no exposed line-colored block.
- At 390px the feature blocks are still distinguishable from one another.
- Each half of every split can be given a one-word role, and the two differ in density.
- No feature cell holds only an icon in a tile, a title and an adjective-led sentence where the product could have been shown.
