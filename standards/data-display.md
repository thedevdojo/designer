# Data display

Tables, comparison tables, term-and-detail lists, and rows of stats. The one thing to get right: in every pair of label and value, decide which half the reader is scanning for, make that half dark, and make the other half quiet.

**Reach for this when:** a plan comparison table, a spec or changelog table, a pricing breakdown, a row of metrics under a hero, a KPI band, metadata beside an article or a case study, a drawn dashboard inside a product window, any `<table>` or `<dl>`, formatting money, percentages and deltas, a sortable or selectable table

## The thinking

Data is read by scanning, not line by line. A visitor runs down a column looking for the row they care about, or across a stat band looking for the number that impresses them. Everything here serves that scan: alignment so the eye travels in a straight line, contrast so the searched-for half stands out, and as little furniture — boxes, vertical rules, stripes, icons, shouted column heads — as possible between one value and the next.

Which half is loud flips with the pattern. In a spec list the reader hunts for the term ("Storage", "Support hours") and then reads across, so the term is dark. In a stat row they hunt for the figure, so the figure is the display-size element and its label is small and muted beneath it.

Charts, KPI tiles inside a dashboard, and how a dashboard is laid out are in [charts.md](charts.md).

## Numbers

- Figures that stack or sit in a row use `tabular-nums`, so digits share a width and columns of numbers line up. Numeric columns align right, text columns left, and a column's heading aligns the same way as its cells.
- The unit is visibly smaller than the figure: a currency sign, `%`, `ms`, `/mo` or "per seat" at roughly 40–50% of the figure's size, in `text-muted-foreground`, sharing the figure's baseline (`flex items-baseline gap-1`, not centered).
- Big numbers are `font-display` in `text-foreground` with the display tracking; table cells stay `font-sans` (or `font-mono` on a technical brand) at body size.
- Dollars, commas for thousands, and odd, specific values (38 days, $4.2M) rather than round ones. Counting a stat up on scroll is on motion.md's does-not-earn-it list.
- **One precision per column.** Every value in a column has the same number of decimals: money to the cent in a table, rounded in a headline figure; percentages to one decimal at most. A column that mixes 12, 12.5 and 12.50 cannot be compared by eye.
- **Abbreviate where it is read at a glance, not where it is looked up.** A stat or an axis says $84K and 1.2M; a table cell and a tooltip give the full 84,210.
- **Signs are real characters.** A negative is the minus sign (−), not a hyphen; a change carries its sign either way (+4.2%, −1.8%), and a comparison names what it is against ("vs last month").
- **The unit is said once.** Put it in the column head ("Revenue, $") or on the first value, not in every cell. Text and figures do not share a cell: "12 items · $340" is two columns.
- **Format from the locale.** Where script renders numbers, `Intl.NumberFormat` does the separators, currency and signs; stand-in figures follow the one locale chosen in [microcopy](microcopy.md).

## Tables

A table sits straight on its block's background. Wrapping it in a bordered, shadowed card adds a box around something that is already a grid, and then the row rules collide with the card edge. The exception is a table inside a drawn product window, which is a picture of an interface rather than page content.

- **Rules run one way.** Horizontal hairlines between rows (`divide-y divide-border`, or `border-b border-border` per row), a slightly stronger one under the head (`border-border-strong`). No vertical rules, no outer frame, no stripes. Column separation comes from padding: `px-4` per cell, with the first and last cells flush to the container edge (`first:pl-0 last:pr-0`) so the table shares the page's left edge.
- **Column heads are quiet and single-line.** 13–14px `font-medium text-muted-foreground`, sentence case, `whitespace-nowrap`. Uppercase tracked heads compete with the data beneath them. If a design already sets its small labels in uppercase `font-mono` and uses that for column heads consistently, keep its choice and mention the tension in the report.
- **Heads can go silent.** In a two- or three-column table whose cells explain themselves (a name, a date, a link) the head row is `sr-only`: present for screen readers, absent for the eye.
- **Rows.** `py-3` to `py-4`; the identifying cell `text-foreground` (medium weight at most), other cells `text-foreground/78`, secondary detail `text-muted-foreground`. The table is `w-full` with `text-left`. The number of rows will change, so nothing may depend on how many there are.

- **Empty is not zero.** A missing value is a dash in `text-muted-foreground/80` with an `sr-only` "No data"; a real zero is printed as 0. Showing 0 for "unknown" is a false statement in a table.

**Comparison tables** add three things. The feature name column is the row header (`<th scope="row">`, left aligned, `text-foreground`). Included and not-included are a drawn check in `text-foreground` and a dash in `text-muted-foreground/80`, each with an `sr-only` word, while real values ("5 seats", "Unlimited") stay as text. The recommended plan is marked by a `bg-primary/10` or `bg-muted` tint down its column and its filled button — one signal, not tint plus border plus badge. Row groups get a full-width subheading row in the design's label style, not a second table.

## Tables people work in

Product tables, and drawn ones inside a product mock, carry a little more machinery. All of it follows the same quiet rules above.

- **Sortable columns say so.** The whole head cell is a `<button>` that carries the label and a small chevron: `text-muted-foreground/80` and visible on hover and focus when the column is sortable, `text-foreground` and always visible when it is the active sort, pointing the way it sorts. The `<th>` carries `aria-sort`.
- **Heads stay put.** A long table's head row is `sticky top-0` on `bg-background` (the same surface as the table, so it reads as the same object); a table that scrolls sideways keeps its first column sticky too.
- **Row actions live at the end of the row,** as compact ghost buttons or one overflow menu, and they are visible on touch and on focus, not only on hover. Selecting rows reveals a bar of bulk actions above the table naming the count ("3 selected").
- **Read it row by row.** Real `<table>` markup with `<th scope="col">` and a row header, so a screen reader announcing one row at a time makes sense, and so the phone patterns below have something to work with.

## Tables on a phone

First try to make it fit: `hidden sm:table-cell` on the least important column, or a secondary value folded under the primary cell as a `text-muted-foreground` line. A plan comparison usually becomes one plan at a time behind a switcher at 390px.

When every column matters, the table scrolls sideways and the scroll area runs to the screen edges, so cut-off content signals that there is more. That takes two wrappers. The outer one scrolls and cancels the block's gutter; the inner one restores it, so the first column still starts on the page's left edge:

```html
<div class="-mx-6 -my-2 overflow-x-auto whitespace-nowrap">
  <div class="inline-block min-w-full px-6 py-2 align-middle">
    <table class="w-full text-left">…</table>
  </div>
</div>
```

The negative margin and the padding must equal the block's real gutter at every breakpoint (`-mx-6` with `px-6`, plus the `sm:` and `lg:` steps if the gutter changes). The small vertical pair stops the scroll container from clipping focus outlines. The page itself still has no horizontal scroll; only this region does.

## Term and detail lists

Use `<dl>` for metadata: client, year, role; plan limits; an order summary; "Published / Reading time / Author".

- Terms are `font-medium text-foreground`; details are regular weight in `text-foreground/78` or `text-muted-foreground`. Because the detail side is the quieter one, a link inside it can take `text-foreground` with an underline and stand out without spending accent.
- Layout by density: side by side for short values (`grid grid-cols-[10rem_1fr] gap-x-6`, or `flex justify-between` in a summary where values align right with `tabular-nums`), stacked with the term above for long values and on phones. Hairlines between pairs, `py-3` to `py-4`.
- Each term and detail pair is wrapped in a `<div>` inside the `<dl>`, which is valid and gives each row one element to lay out.

## Stat and KPI rows

- **Figure over label.** Put the figure first and the label under it. Then a label that wraps to two lines hangs below and every figure in the row still shares a baseline. Labels are 14–15px `text-muted-foreground` with `text-pretty` and a width cap near `max-w-[22ch]`. An ellipsis is a defect in a shipped block, so labels wrap rather than truncate; inside a drawn dashboard tile, where the tile is fixed, write the label short enough to fit on one line.
- **No icon per stat.** A figure is already the strongest shape in the block, and an icon in a tinted circle above each one is a generic-template tell. Figures, labels, and at most one line of context ("up from 18 days") in `text-muted-foreground/80`.
- **Separation by space or a hairline**, not cards: `gap-x-12` with optional `border-l border-border pl-8` on each item, or `divide-y divide-border` when stacked. Three or four bordered stat cards in a row is the three-card grid again.
- **Any count.** Two, three, four or five stats must all hold. Use a grid that wraps (`grid-cols-2 lg:grid-cols-4`, or `auto-fit` over a `minmax(11rem, 1fr)` track) and look at the leftover case: one stat alone on a second row is fine left-aligned and awkward centered.
- **Size to the container, not the window.** A stat block gets reused in a full-width band, in half a split block, and inside a product mock. Mark the wrapper `@container` and step the columns and figure size with `@md:` / `@xl:` variants so it responds to the room it actually has.
- A delta (up or down) is a small `text-muted-foreground` figure with a drawn arrow; if it needs green and red, those are role tokens in `@theme` (`--color-success`, `--color-danger`), and the arrow or a sign carries the meaning as well as the color.

## In practice

- Rows, stats, term pairs and plans in a comparison table will be added, removed and reordered after you leave; adding a row must not break a rule, a tint or an alignment. Style from structure (`divide-y`, `first:`, `last:`), which adapts, and not from a count.
- Keep the parts of a stat that the design treats differently as separate pieces of markup: the value, the unit, the label. A single string of "$4.2M" cannot have its unit set smaller.
- Check and dash marks are drawn in markup with token colors. They are not pasted glyphs.
- A dashboard in a hero is drawn in HTML and tokens (imagery order: markup first). Hold it to the same rules — tabular figures, quiet labels, no ellipses, plausible odd numbers — and give its tiles `@container` so the mock survives the hero's narrower column at `lg:`.
- On a dark design, or inside the one `bg-foreground` band, swap to `text-background`, `text-background/70` and `border-background/15`; the structure does not change.

## Check

- Every column of numbers is right-aligned with tabular figures; stat figures in a row share one baseline even when a label wraps.
- Units, currency signs and periods are clearly smaller and quieter than the figure they belong to.
- The table has horizontal hairlines only, no surrounding card, and its first column starts on the page's left edge.
- Column heads sit on one line in sentence case and are quieter than the cells under them.
- At 390px the table either fits or scrolls edge to edge inside its own region; the page does not scroll sideways and nothing is shrunk below 14px.
- Adding or removing a row, a stat or a term pair leaves rules, tints and alignment intact, and no live ellipsis appears.
- Each numeric column has one precision, negatives use a real minus sign, deltas carry a sign and a comparison, and units appear once.
- A missing value shows a dash, never a 0.
- In a working table, the active sort is visible without hovering, the head row stays in view while scrolling, and row actions can be reached on touch.
