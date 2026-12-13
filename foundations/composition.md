# Composition

How the things in a view are arranged against each other, and how the views add up to a page. Layout says where the edges are; composition says what is big, what is small, where the eye lands and whether a block has enough in it to deserve its space. The one thing to get right: every screenful has one thing large enough to be its reason.

**Reach for this when:** a page is correct and still looks thin, flat or unfinished, a block is only a heading and a paragraph, everything is the same size, a hero has a dead band under it, a split has one tall column and one short one, planning the run of sections for a page.

## The thinking

Most pages that look generic are not badly styled. They are evenly arranged: every block the same width, every element a similar size, every gap the same. Nothing was given the lead, so the eye has no route. Composition is the act of ranking in space: one element dominates, a few support, the rest recede, and the emptiness is shaped on purpose.

The second idea is mass. Generous whitespace around a small block does not read as premium; it reads as a page waiting for its content. Space frames weight. If the weight is not there, add weight.

## One focal point, and real contrast in size

- Each view has one dominant element: a headline, a picture, a figure, the product. Everything else in the view is visibly its support.
- Use at least three clearly different sizes in a block (large, medium, small). A block where the heading, the cards and the pictures are all "medium" is flat however well it is spaced.
- A page wants one dramatic jump somewhere: an element three or four times the size of what surrounds it.
- Two ways to feel huge: fill the frame and bleed off an edge, or sit small in a large calm field. Both are choices; the middle is the default.
- An element held inside the margins reads as contained and calm. One that bleeds off the edge reads as bigger than the page. Bleed whole elements on purpose, never by a few pixels.

## A block needs mass

A heading and a paragraph are an opener, not a block. Below the hero, a block's body carries at least one of:

- a visual about 360px tall or more;
- a set of three or four items across the width;
- a list or table of three or more rows;
- a working control on the page's own facts (a switcher, a calculator, a picker);
- one statement set at block-heading size or larger.

And:

- **The body fills the width.** Its widest row reaches most of the container. A narrow text column beside an empty half is the signature of a sparse page: pair it with a visual, split it, or set it as a statement. The exception is one short band (a line and an action) a page may have once or twice.
- **Height follows content**, usually 520–900px on desktop. A block under about 360px tall is a band, or it merges with a neighbor. Never pad toward a height.
- **A split balances.** Text and visual center on each other within about 60px, and neither column leaves more than about a fifth of the row empty. Each half has its own job (one shows, one explains) and the two differ in density.
- **Fullness comes from scale and pictures, never from more words.** As a default for marketing pages, a screenful holds about 80 words at most.

## Overlap, anchors and empty space

- **Overlap ties two blocks together.** A visual that crosses the seam between two bands (`relative z-10 -mb-16` on it, matching padding on the band below) makes them one story. An overlapping element over a different ground gets a `ring-4 ring-background` or its own edge so it reads as on top, not as a mistake.
- **Each block has its own anchor**: the one edge or element the rest aligns to. Different blocks may anchor differently; inside one, everything keys to it.
- **Empty space is a shape.** Leaving a grid cell empty on purpose, or holding a whole column clear beside a headline, is composition. Empty space left over because content ran out is not.
- **Break the grid rarely and fully.** One element may leave the columns, by a lot, while keeping one alignment with the grid (a shared top, a shared left). A 12px break is a bug.
- **Simple ratios.** Splits at 1:1, 5:7, 1:2, 2:3. Near-equal columns (47/53) read as an error.

## Planning the page in screens

Scroll the plan one desktop screen at a time (1440×900) and ask of each: what is the thing here?

- **One idea per section.** If a block needs "and" to describe, it is two blocks or one of the ideas is a detail.
- **Count.** Six to nine blocks including the hero and footer suits most marketing pages; five for a thin brief. Cut any block that exists only to complete the set.
- **Vary the skeleton.** No more than two neighbors share one. A page of heading-then-grid, heading-then-grid reads as a template however good each grid is. A block whose content names itself (a menu, a timetable, the product's own screen) may go without an opener.
- **Pace.** A dense block (a grid, a table, a bento) is followed by a quiet one (a statement, one large picture). The loudest moment is not first and last only; a page has a peak in its middle third and a real ending.
- **Card layouts are not the default answer.** The same multi-column grid never appears twice on a page, and most blocks are not card grids at all.
- **Squint.** With the page blurred (`filter: blur(8px)` on `body`), each block still has a shape of its own and the page has a rhythm of heavy and light.

The catalogue of block compositions is in [rhythm-and-variety](../principles/rhythm-and-variety.md); page shapes by kind of business are in [page-plans](../reference/page-plans.md); the first screen is in [hero](../standards/hero.md).

## Check

- Scrolling at 1440×900, every screenful has one element large enough to be its reason.
- Blurred, the page shows a rhythm of heavy and light, and no two neighboring blocks have the same silhouette more than twice running.
- No block below the hero is only a heading and a paragraph, and no text column sits beside an empty half.
- Each block uses at least three clearly different sizes, and the page has one element several times larger than its surroundings.
- In every split the two halves center on each other and differ in role and density.
- No section is shorter than a band without being one, and none has been padded to reach a height.
