# Grids

The invisible structure inside the container: how many columns a block divides into, how wide the gaps are, and which lines things start and stop on. The one thing to get right: build the grid from the content you actually have, then use it actively — follow it for clarity, leave parts of it empty, and break it once, on purpose.

**Reach for this when:** choosing columns for a new block, a page of repeated `grid-cols-3` that looks templated, an article that needs a notes rail or captions beside images, a gallery or catalog of mixed images, an app shell with a sidebar, image edges that stop at odd places, a layout that wants one dramatic moment.

## The thinking

A grid is a set of agreements about where things may start and stop. Readers never see it; they see that a caption, a heading and a photograph share an edge, and they read that as order. Twelve columns applied because the framework ships them gives you that order cheaply, but every page made that way looks like every other page. The grid that suits a long essay is not the one that suits a product catalog.

So survey first. List what the page holds — running text, captions, images and their ratios, tables, stats — and look at the longest and the emptiest version of each screen. The grid falls out of that list. Then the grid governs the page's large shapes only: block layout, column spans, image widths. Inside a component, spacing comes from the Tailwind scale, not from columns.

A grid also lives inside [layout.md](layout.md)'s container. The container sets the two outer edges for the whole page; a block's grid divides the space between them. Nothing on this page moves that edge.

## Choosing a grid from the content

| Grid | What it is | Fits | Tailwind starting point |
|---|---|---|---|
| Manuscript | one text block with margins around it | a post, docs page, policy, changelog entry | `mx-auto max-w-[65ch]`, or offset to one side with a meta rail beside it |
| Column | equal columns that text and images span | mixed text, images and captions; feature rows | `grid lg:grid-cols-12 gap-8`, items spanning 4, 6 or 8 |
| Modular | columns plus rows, so cells (modules) form | catalogs, galleries, tiles, schedules, bentos | `grid grid-cols-6 auto-rows-[12rem] gap-6`, tiles spanning 1×1, 2×1, 2×2 |
| Hierarchic | zones sized to their content, not to equal intervals | most marketing pages and apps | fixed or ratio tracks: `grid-cols-[16rem_minmax(0,1fr)]`, `lg:grid-cols-[7fr_5fr]` |
| Wide and narrow | a hierarchic grid of two: a wide column for text and main images, a narrow one for captions and notes | editorial, case studies, docs with asides | `lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]`, flipped sides allowed between sections |

- Match the count to the content's own structure. One stream of narrative is one column. Reference material is two. A news-like mix of stories, images and captions is three or more.
- A manuscript grid gets its character from its margins, not from complexity: set the text block high or low, give it uneven side margins, let a title sit on a line above it.
- Pick a modular grid when content has many types or many image ratios. Size the module from the dominant image ratio so images scale up as whole groups of cells.
- Hierarchic is where most product and landing pages end up: a full band at the top, a middle split into text and visual, a closing band. That is a grid; it just has unequal zones.
- Content with a natural count of its own — five steps, a calendar week — can take five or seven columns. Twelve is a convenience, not a law.
- Some content is better with no column grid at all: a single centered axis for a hero or a closing statement, a horizontal strip for a long series of projects. A centered axis is still; fight that with strong contrast in size and space.

## Columns, gutters and margins

- Columns are flexible (`fr`), gutters are fixed and always empty. Gutters are narrower than columns, and clearly wider than a word space so the eye never jumps across into the next column.
- Spacing grows outward in a fixed order: letter space, word space, line height, paragraph gap, column gutter, then the outer margin. If a gutter is wider than the container's side padding, the page feels like it is leaking at the edges.
- One gutter per page. The first multi-column block sets it (`gap-6 lg:gap-8` is typical) and every grid and split after it reuses it, as [one-page-one-system](../principles/one-page-one-system.md) asks. Rows can use a larger `gap-y-*` when captions sit under images, so each row reads as one strip.
- Gutters shrink as the screen narrows; the container's side padding is the recipe from [layout.md](layout.md) and does not change per block.
- Choose counts that divide cleanly across breakpoints: 12 gives 6, 4, 3 and 2; 16 gives 8, 4 and 2. Split 12 symmetrically around the center (6 + 6, then 3 + 3 + 3 + 3) and the module patterns survive every width.
- Build narrow columns and merge them rather than defining unequal ones: eight columns used as 2 + 3 + 3 gives a caption rail and two text columns that still share lines with everything else.
- Don't over-divide. A grid with so many columns that any width is possible has stopped making decisions.

| Width | Typical columns | Gutter |
|---|---|---|
| phone (unprefixed) | 1, or 2 for small tiles and stats | `gap-4` to `gap-6` |
| `md:` | 2, or 6 to 8 as a base for spans | `gap-6` |
| `lg:` and up | 12 as a base, or the content's own count | `gap-8` |

## Tailwind recipes

Tailwind's `grid-cols-N` is already `repeat(N, minmax(0, 1fr))`, so equal columns never get propped open by a long word. Arbitrary tracks are not: write `minmax(0, …fr)` yourself, and give the child that holds a table, code or a long URL `min-w-0` (see [markup-and-utilities.md](markup-and-utilities.md)).

Twelve columns, collapsing to one on a phone:

```html
<div class="grid gap-6 lg:grid-cols-12 lg:gap-8">
    <div class="lg:col-span-5">…</div>          <!-- copy -->
    <div class="lg:col-span-6 lg:col-start-7">…</div>  <!-- visual, one empty column between -->
</div>
```

Fixed rail and fluid main, for an app shell or a docs page:

```html
<div class="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
    <nav>…</nav>
    <main class="min-w-0">…</main>
</div>
```

A card grid that takes as many columns as fit, for lists whose length will change:

```html
<ul class="grid gap-6 grid-cols-[repeat(auto-fill,minmax(min(18rem,100%),1fr))]">…</ul>
```

Notes rail plus text on eight columns:

```html
<article class="grid gap-x-8 lg:grid-cols-8">
    <aside class="text-sm text-muted-foreground lg:col-span-2">…</aside>
    <div class="max-w-[65ch] lg:col-span-6">…</div>
</article>
```

Modular tiles, sized by each item's own data rather than its position (see [feature-sections](../standards/feature-sections.md)):

```html
<div class="grid grid-cols-2 auto-rows-[10rem] gap-6 lg:grid-cols-6 lg:auto-rows-[12rem]">
    <div class="col-span-2 row-span-2">…</div>   <!-- size: large -->
    <div class="col-span-2">…</div>              <!-- size: wide -->
    <div class="col-span-1">…</div>              <!-- size: standard -->
</div>
```

Columns that hang from a common top line and end where they end:

```html
<div class="grid items-start gap-8 lg:grid-cols-3">…</div>
```

## Placing things on the grid

- Every image and text block starts on a column edge and spans whole columns. Depth is free; width is not.
- An image edge never stops mid-column. If it looks better at that width, change the spans so that width belongs to the system.
- Give each text role its own span — body across six, captions across two, a pull quote across three — and width alone starts to show hierarchy.
- Hang text from a shared top line and let each column end where its content runs out. Equal-height columns forced to line up at the bottom stretch the gaps in the shorter one. In a grid that is `items-start`; in a card row whose cards are objects, the cards may stretch, but the text inside them still hangs from the top.
- Text does not straddle a gutter unless the crossing is the point.
- Centered text centers on a column line and stays about a column group wide, not floating at an arbitrary width.
- Rules and dividers run to grid widths, not to the length of the text above them. A hairline that stops where a heading happens to end looks like an accident.
- Something inset — a callout, a drop cap, a quote box — matches the grid exactly or departs from it clearly. Almost-aligned reads as a mistake.
- A full-bleed photograph still relates to the grid: crop so a horizon, an edge or the subject's eye lands on a column or row line.
- Irregular shapes — silhouettes, logos, a circle beside a square — are aligned by eye, not by their bounding boxes.
- When an optional element is missing, reflow the rest into its space rather than leaving a hole shaped like the thing that is not there.

## Navigation on the same lines

Recurring furniture goes on the grid first, because it repeats on every screen and any misalignment repeats with it.

- The header's brand sits on the container's left edge (already the rule in [layout.md](layout.md)), and on pages with a rail, the rail's left edge, the brand and the first column of content share one line.
- A dropdown aligns to its trigger, as [site-header](../standards/site-header.md) describes; a full-width mega panel lays its columns on the same grid as the content beneath.
- Header items hang on one horizontal line — brand, links, actions — so the bar reads as one unit without a box around it.
- A logo or nav centered over an asymmetric content grid drifts out of line as the window resizes. If the content is asymmetric, the nav follows the content's lines.

## Using the grid well

- Leave some cells empty. Open areas show the grid working and give the eye somewhere to rest; a grid filled to every edge reads as restless and cheap.
- Decide how full the page is: full to the margins for texture and abundance, mostly full with a few open cells, or content pushed to the edges around an open center for something premium.
- Force size contrast in each view: one large, one medium, one small element. On the next view reuse those sizes in new positions — that is the variety [rhythm-and-variety](../principles/rhythm-and-variety.md) asks for, built from the same grid.
- Use a shared horizontal line (a flowline) to start reading, to pause between a title and its text, and to tie an image to its caption. Keep the same flowlines across a site; shift them between sections to give each one a face.
- Alternate where the emphasis sits between sections: wide then tall, image high then image low.
- Let the grid mean something when it can: a calendar grid for dates, a strip of film-frame ratios for video work.
- Shared lines show relationships. An author name on the same column line as the body reads as belonging to it; a title pushed out to the far margin is lifted above both.
- To rank a list, add a second vertical line: the newest item starts on the first, the rest on an indented second, and the space between holds dates, avatars or icons.

## Breaking the grid

A grid with no exceptions is not finished. A grid broken a little everywhere is worse: it looks sloppy, not expressive.

- Break it once per view, decisively, for a reason: a featured image, a section opener, the key quote. Full bleed, an element that ignores the columns entirely, a deliberately offset title.
- Keep everything else strict so the break reads against it, and keep one line in common with the grid — the broken element's top on a flowline, or its left edge on a column.
- A full-bleed break in Designer is built the way [layout.md](layout.md) describes: the outer element spans the viewport, any text still sits in the shared container.
- Overlap and bleed are fine as long as the edges that do fall inside the page land on column or row lines.
- Start subtle when unsure: a title slipping below the flowline everyone else hangs from, a tinted plane shifted one column over.
- Don't repeat the same break on every screen. Reserve it for openers and features.
- Product UI stays strict; predictability is the feature there. Marketing and editorial pages get the one break.
- If a page will break the grid often, design a grid that expects it: two wide columns that images may cross and push past.

## Vertical rhythm

- On screen, keep line heights and vertical gaps on the Tailwind spacing scale so vertical distances relate. Snapping every baseline to a shared grid is rarely worth it in CSS.
- True baseline alignment matters only when two columns of running text sit side by side and must line up — a bilingual page, a parallel comparison. Then give both columns the same size, leading and paragraph gap.
- In a modular grid, make the row height a whole number of body lines and the row gap one body line.

## In the project

- The grid is markup, repeated per block. A block that divides the width the same way as its neighbor copies the neighbor's column definition and gap, so interior edges line up, not only the outer ones.
- Spans are mapped from data (`wide`, `tall`, `standard`) or from fixed roles (copy, visual), never from a loop index.
- Grids are fed by lists that change length. Test each with one item more and one fewer, including an incomplete last row, and decide what the leftover cell looks like.
- While building, an overlay helps: a temporary `bg-[repeating-linear-gradient(...)]` on the grid or the browser's grid inspector. Remove it before handing over.

## Check

- The grid type was chosen from what the page holds, and a different page type would have got a different grid.
- Every image and text block starts on a column edge and spans whole columns; no image edge stops mid-column.
- Columns hang from a shared top line with ragged bottoms; no text column was stretched to match a neighbor.
- Gutters are one value per page, wider than a word space, and never wider than the container's side padding.
- The header's brand, any rail and the first content column share a left line at every breakpoint.
- At least one view has deliberate empty cells, and each view has a large, a medium and a small element.
- There is at most one grid break per view, it is decisive, and something about it still sits on a grid line.
- Arbitrary `fr` tracks are written with `minmax(0, …)`, and at 390px nothing widens the document.
