# Charts

Bars, lines, sparklines and the small graphics that sit in stat tiles and product mocks. Tables and plain stats are in [data-display](data-display.md). The thing to get right: a chart answers one question, and one series carries the answer while everything else recedes.

**Reach for this when:** drawing a chart on a marketing page, inside a drawn product visual or on a dashboard, choosing between a chart, a figure and a table, a sparkline in a tile, coloring series.

## The thinking

A chart is an argument: this went up, this is the largest, these two diverge. Decoration (gradients, glows, 3D, a rainbow of series) weakens the argument by making everything equally loud. The best-looking charts are the plainest ones with one thing emphasized.

Charts in a drawn product mock follow the same rules. They are where a mock most often gives itself away: bars with no baseline, six colors for six unlabeled series, numbers that do not add up.

## The form follows the data

| The data is | The form is |
|---|---|
| one value | a large figure with a worded qualifier, never a one-bar chart or a gauge |
| two to five values to compare | a stat row, or horizontal bars sorted by size |
| a series over time | a line; a sparkline when it sits inside another component |
| parts of a whole | one stacked horizontal bar, in preference to a pie or donut |
| more than about seven categories | a table |

## Drawing it

Inline SVG, drawn for the data, in the page's tokens.

- **One series leads.** It takes the accent; the rest are neutral (`muted-foreground` strength), still at least 3:1 against the ground. Several series that all matter are a lightness ramp on one hue, and are told apart by more than hue: direct labels, position, or a dash pattern.
- **Label directly.** The series name sits at the end of its line or on its bar. A legend is the fallback, not the default. Text never wears the data color: identify a series by a swatch beside a `text-foreground` label.
- **Bars start at zero**, are sorted unless the order is time, are about 24px thick at most with small gaps, and are square or rounded only at the data end by 2px.
- **Lines** are about 2px, with markers only at the points being talked about.
- **Gridlines** are three to five horizontal hairlines in `border`, solid, with round tick values (0, 25, 50, not 0, 23, 46). The axis is the first gridline, not a heavier stroke. No vertical gridlines unless the chart is read down.
- **One y-axis.** Two units are two small charts.
- No shadows, 3D, glow or gradient fills in marks. A sparkline's fade toward the baseline is the one exception.
- Figures use tabular numerals, and a true minus sign (−) for negatives.

## Sparklines

About 80–120px wide and 24–32px tall, no axes, no grid, one color. It shows shape, not values, and sits beside the figure it explains.

## Size and stroke

Chart text is never under 12px as rendered. An SVG that scales with its container scales its text and strokes with it: a `viewBox` drawn at 800 wide and shown at 320 turns 12px labels into 5px. Either draw at the size shown, or keep strokes steady with `vector-effect: non-scaling-stroke` and set labels in HTML over the SVG.

On a phone the chart simplifies rather than shrinks: fewer ticks, fewer series, the leading one kept.

## Honest

A truncated axis says so in a note. Sample data in a drawn product reads as real data would: totals sum, dates run in order, the chart matches the figure beside it. A chart in a mock is never presented as evidence of results.

## For assistive technology

A chart that carries information has `role="img"` and an `aria-label` stating its conclusion ("Revenue rose from $1.2M to $1.9M over 2026"), with the underlying figures available as text or a table nearby. A decorative one is `aria-hidden`.

## Dark

Marks get lighter and less saturated than their light-theme values, gridlines are checked against the raised surface the chart sits on, and any fade fill drops to about half strength.

## Check

- Each chart's question can be said in a sentence, and exactly one series carries the accent.
- Every bar chart starts at zero, and no chart has two y-axes.
- Series are labeled directly or by a swatch beside neutral text, and are distinguishable in grayscale.
- No chart text renders under 12px at 390px.
- No mark has a shadow, a glow, 3D or a decorative gradient.
- In a product mock, the chart, the figures and the table beside it agree with each other.
