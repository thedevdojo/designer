# Charts and dashboards

Line, bar and area charts, sparklines, KPI tiles, and the dashboard that arranges them — on a real product screen or drawn inside a product window on a marketing page. The one thing to get right: every chart answers one question, and the series that answers it is the only loud thing in the frame.

**Reach for this when:** drawing a chart in SVG or HTML, a dashboard mock in a hero or a bento cell, a KPI row in an app, choosing a chart type, coloring series, a chart with a legend, a sparkline, a chart that is unreadable on a phone, a widget with no data yet

## The thinking

A chart is an argument made with ink. The reader should see the point before reading a label: revenue rose, one region lags, this month broke the pattern. Everything that is not data — gridlines, boxes, legends, shading, a second axis — competes with that point, so it is either made faint or taken away. A chart that shows everything equally has not decided what it is saying.

Dashboards are the same idea at the size of a screen. People land top-left and scan right and down, so the number that matters most goes first, each group of widgets answers one question, and the screen highlights very little — one series, one alert, one figure. When a tenth of the screen is emphasized, emphasis stops working.

On a marketing page a chart is usually drawn UI inside a product window. It is held to the same rules: plausible odd numbers, honest scales, no decoration a real product would not ship.

## The question picks the chart

| The reader asks | Use | Avoid |
|---|---|---|
| How is it changing over time? | A line for many points; columns for about twelve periods or fewer | A pie; a stacked area with more than three layers |
| Which is biggest, how do they rank? | Horizontal bars, sorted largest first | Unsorted bars; a pie |
| What is it made of? | One stacked bar or a 100% bar; a donut only for two to four parts | A pie with seven slices |
| How is it spread out? | A histogram or a strip of dots | An average on its own |
| Do two things move together? | A scatter, with a trend line if it helps | Two y-axes on one chart |
| What is it right now? | A KPI tile, with a sparkline for context | A gauge that eats the tile |
| What exactly is the value? | A table ([data-display.md](data-display.md)) | A chart with every value printed on it |

- Bars are sorted by value unless the categories have their own order (months, age bands, steps of a funnel).
- Bars start at zero; a line may start elsewhere if the axis says so. A chart that exaggerates a change by cropping its axis is a false claim.
- Many series that each matter separately become small multiples: the same small chart repeated per segment, on one shared scale, instead of ten tangled lines.

## Ink

- **Label directly.** The series name sits at the end of its line, values sit on or beside their bars, a donut's parts are named beside them. A legend makes the eye travel back and forth; use one only past about five series or when labels would collide, and then place it above the chart in the order the series appear.
- **One series is the story.** It takes `stroke-foreground` or `stroke-chart-1` at 2–2.5px; comparison and context series take `stroke-muted-foreground/60` at 1.5px. A bar chart highlights one bar the same way. Points appear only where they mean something: the last value, the highlighted peak.
- **Gridlines are faint and horizontal.** Three to five of them, `stroke-border` at 1px, none vertical on a time series, no frame around the plot. If the bars carry their values, the value axis can go.
- **Axis ticks are round.** Steps of 1, 2, 2.5 or 5 at any power of ten — 0, 25K, 50K, 75K, 100K — with the top tick just above the largest value. Tick labels are `text-xs text-muted-foreground tabular-nums`, sentence case, abbreviated, the unit once in the first label or the axis title.
- **Nothing on the marks.** No 3D, shadows, glows, gradient fills or rounded caps that change a bar's length. An area under a line, if any, is a flat `fill-chart-1/10`.
- **Hover adds, never carries.** A tooltip may give the exact figure and date, but anything the reader needs is already on the chart; a phone has no hover.

## Color

Data colors are their own tokens, `--chart-1` to `--chart-5` in the shadcn naming, defined once in the project's stylesheet and used as `fill-chart-2`, `stroke-chart-3`. Never a palette utility in a chart, and never the status colors as categories.

- **Pick the palette by the data.** Categories that have no order take distinct hues. An amount takes steps of one hue, light for low and dark for high. Values above and below a midpoint take two hues that meet at a neutral, with a gray for "no data".
- **Step by lightness as well as hue.** Series that differ only in hue merge in grayscale and for color-blind readers. Choose the steps by eye, or in OKLCH, never by stepping HSL lightness, which bunches the dark end together. Keep the spread moderate, so an unranked category does not look like the headline.
- **Five or six categories at most.** Past that, group the tail as "Other" or split into small multiples.
- **Red, amber and green keep their meaning.** They say bad, careful and good, through `destructive` and the project's `success` and `warning` tokens, and a change still carries an arrow and a sign so nothing rests on telling red from green.
- **Contrast.** Marks reach 3:1 against the surface, text in a chart 4.5:1. Check the finished chart in grayscale and in a color-blindness simulation.
- **The accent budget still applies.** A highlighted series in `primary` is one of the viewport's three accent elements; in a dashboard full of charts, `foreground` is usually the better highlight.

## KPI tiles

- **Three to five in a row,** equal width, the most important first. More than five means nothing has been chosen; the rest move into a table further down.
- **Every figure is compared with something:** last period, a target, a benchmark, in the same unit. A delta is `text-sm` with a drawn arrow, a sign and the comparison ("+12.4% vs last month"); for down-is-good metrics such as churn, the color flips and the arrow does not.
- **The figure leads.** It is the largest, darkest thing in the tile, `tabular-nums`, abbreviated ($84.2K); the label is quiet and the order follows [data-display.md](data-display.md)'s figure-over-label rule.
- **Sparklines** are about 96 × 28px in a tile, or text height inside a table row, with no axes and a dot on the last value only.
- **Tiles are one card recipe.** In product UI they may be `bg-card` tiles with the page's one depth recipe; on a marketing band, a row of stats stays open, as data-display says.

## The dashboard

- **Top to bottom:** the title with its date range and filters (the filters apply to everything below and sit at the top right) → the KPI row → one main chart at full width → supporting charts in a two-column grid → the detail table.
- **Work first, review second.** If people act on the screen today — orders, tickets, stock — the queue that needs action goes first, with the KPIs that drive it beside it, and trend charts move down. If they review it, the order above holds.
- **Group by question, not by data source.** "Is revenue healthy?" puts the revenue figure, its trend and its breakdown together.
- **Dense is allowed here.** Gaps of `gap-4`, tiles at `p-5` to `p-6`, table text at `text-sm`, controls at the compact height from [actions.md](actions.md) — held together by a shared grid and consistent padding rather than by boxes.
- **Show freshness.** "Updated 2 min ago" near the filters; stale data gets a `warning` note with the last good time rather than silence.
- **No primary button is a valid answer.** An overview may have no single next step. If it has one ("Create invoice", "Export report"), that one is filled and the filters are not.

## Widget states

Every widget has its loading, empty, error and stale states at the size of the loaded widget, so the grid never jumps. A skeleton shaped like the coming chart (a few bars, a flat line) in `bg-muted`; an empty widget keeps its frame and faint axes, says why in one line ("No orders between Dec 1–7"), and offers one way out ("Change dates"). A failure stays inside its widget — an icon, what failed, "Try again" — while the rest of the dashboard keeps working. Zero is a value and is plotted at zero; missing data is a gap in the line, never a fake 0. The wider rules for these states are in [feedback-and-states.md](feedback-and-states.md).

## On a phone

- **A scaled SVG scales its text.** A chart drawn in an 800-wide `viewBox` and shown at 360px prints its 12px labels at about 5px. Render the SVG at the container's real width, or draw only the marks in SVG and set the labels as HTML over it. No chart text is under 12px at any width.
- **Simplify, don't shrink.** Three or four ticks, short labels ("Jan"), direct labels on the highlighted series only, a height of at least 200px. Strokes keep their width with `vector-effect: non-scaling-stroke`.
- A chart that still cannot be read at 390px becomes the KPI tiles or the table it summarizes.

## Check

- Each chart answers one question you can name, with the chart type the table gives for it.
- One series or bar is visibly the story; the rest are muted, and labels sit on the data rather than in a legend.
- Gridlines are faint, horizontal and few; bars start at zero; ticks are round numbers; no 3D, shadow or gradient on any mark.
- Series colors come from `--chart-*` tokens, step in lightness, and still separate in grayscale; red and green appear only to mean bad and good, always with an arrow or a word.
- The most important figure is top-left and every KPI carries a comparison; there are five KPI tiles or fewer.
- Every widget has loading, empty and error states at its loaded size, and missing data is never drawn as zero.
- At 360px every chart label renders at 12px or larger, and nothing overlaps.
