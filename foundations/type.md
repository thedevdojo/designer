# Type

A marketing page is mostly type. Pick one display face with an opinion and one text face that disappears, then apply a small set of sizes, weights and spacings identically in every block. The sameness is what reads as quality.

**Reach for this when:** choosing or loading fonts, setting a hero or block heading, sizing body copy, styling an eyebrow, setting stats or prices, fixing a heading that wraps badly, a page that feels heavy or shouty

## The thinking

Large type and small type want opposite handling. At display sizes the default letter spacing and line height look loose, so a heading is tightened: negative tracking, short leading. At reading sizes the same defaults look cramped, so body copy is given air: generous leading, no negative tracking, a narrow measure. Most type problems on a page are one of these treatments applied at the wrong size.

Hierarchy comes from size and color tier first, and weight last. A page that reaches for bold everywhere has nothing left to emphasize with. Three weights and four text tiers are plenty, and a reviewer can count both.

## Families and loading

A site carries two families, plus a mono if the brand uses one. They live in three tokens and blocks only ever name the token.

| Token | Utility | Carries |
|---|---|---|
| `--font-display` | `font-display` | hero, block headings, big numbers |
| `--font-sans` | `font-sans` | body, nav, buttons, cards |
| `--font-mono` | `font-mono` | eyebrows, labels, code, terminal rows |

- Fonts arrive through one stylesheet `<link>` in the layout's `<head>`, after a `preconnect` to each font host, with `display=swap` and only the weights the page uses. Two weights per family is usual.
- A family named in `@theme` but missing from that `<link>` falls back silently. It looks right on a machine that has the font installed and wrong for everyone else, so confirm the rendered family in the browser, not in the CSS.
- Each token ends in a fallback stack of the same class (a serif falls back to `ui-serif, Georgia, serif`), so the swap is a small shift and not a change of character.
- OpenType and variable-axis tuning sits beside the family in `@theme`: `--font-sans--font-feature-settings: 'cv11', 'ss01';` applies wherever `font-sans` does, and `--font-display--font-variation-settings` does the same for an axis. If Inter is the text face, its character variants are worth switching on; they take the default look off it.
- A family name written into a block (`font-['Oswald']`) breaks the token contract: a block moved to another site would bring the wrong face with it.

## Headings

| Role | Size | Leading | Tracking |
|---|---|---|---|
| Hero display | `clamp()` from about 2.5rem to 4.5rem | 1.02–1.12 | −0.02 to −0.04em |
| Block heading | one step down, identical in every block | 1.1–1.2 | about −0.02em |
| Card or item heading, 1.25rem and under | 1.125–1.25rem | 1.3–1.4 | none |

- Weight is 500 or 600 for a sans display, often 400 for a serif. At 60px a 700 weight clots the counters and looks clumsy; size is already doing the emphasis.
- A condensed or tightly drawn display face skips the negative tracking. Its letters are already close, and tightening further makes pairs collide.
- `text-balance` on every heading evens the lines, which also makes a lone last word rare. `text-pretty` on paragraphs handles the orphan there.
- Wrap width belongs to the heading itself, in characters: around `18ch` on a display hero, `30–34ch` on a block heading — the full map from size to measure is in `standards/section-openers.md`. A `ch` unit follows the element's own font size, so the cap has to sit on the heading and not on a wrapper set in body size.

## Body and small text

- Body copy is 16px at minimum on a phone and 16–17px on desktop, leading 1.6–1.7, no wider than 65ch. A lede runs 18–20px and stays within three lines at 1440.
- `text-sm` is a desktop size for supporting copy: card descriptions, footer links, captions, applied from `sm:` upward over a `text-base` default. `text-xs` is for metadata, badges, the legal line and the insides of a drawn product window, never for a sentence a visitor is meant to read.
- Color tier does the ranking inside a block: `text-foreground` heading, `text-foreground/78` body, `text-muted-foreground` support, `text-muted-foreground/80` metadata at 14px or larger.
- Figures in stats, prices and tables take `tabular-nums`. The currency sign and the period (`/mo`) are visibly smaller than the number and share its baseline.

## The scale

- Every size comes from one short scale, Tailwind's `text-*` steps plus the display `clamp()`. A page whose components use 13, 15, 17 and 19px alongside the scale looks unplanned even when no one can say why.
- The scale is not linear: small steps at the bottom, where the difference between 14 and 16px matters, and big jumps at the top. A ratio helps choose the upper steps: around 1.2 between levels for a dense, information-heavy page, 1.25–1.333 for an ordinary marketing page, more for a page with very little text. Snap each result to the nearest `text-*` step; the smallest sizes stay fixed whatever the ratio.
- Size contrast is decisive or absent. Two headings at 46 and 48px look like a mistake; adjacent levels should differ at a glance, and a hero headline dominates everything near it.
- One component uses four sizes at most. Each level of hierarchy is marked by one to three cues (size, weight, color tier, space, case), applied the same way everywhere; stacking a fourth cue adds noise, not rank.
- The primary element in a card can be smaller but bolder than its supporting text. Size alone makes the primary line too big and the secondary too small; size, weight and color tier together keep both readable.
- Headings are styled for their role, not their tag. A small group title that behaves like a label is set like one, even if it is an `h3`.
- Font sizes are in `rem` (which the `text-*` steps are). `em` sizes compound inside nested components and drift off the scale; `em` is right for tracking and `ch` for measure.
- On a phone the upper steps compress (the low end of the `clamp()`), so a headline wraps to three lines or fewer instead of a tower. Body text stays at 16px or above, and the smallest steps do not shrink at all.

## Leading, measure and size together

Size, leading and line length are one decision: change one and the other two move.

| Text | Leading | Measure |
|---|---|---|
| Display and hero | 1.02–1.12 | about 18ch |
| Block heading | 1.1–1.2 | 30–34ch |
| Card heading, 1.25rem and under | 1.3–1.4 | follows its card |
| Body, lede | 1.6–1.7 | 45–65ch, 65ch at most |
| Small text, `text-sm` and `text-xs` | 1.5–1.6, a little more than feels necessary | short; these are never paragraphs |

- Leading rises as the line gets longer, as the text gets smaller, and with a large x-height or a heavy face. A wide column at 1.5 is hard to track back to the next line.
- Leading falls as size rises. The body multiplier on a 48px heading leaves gaps between its lines wider than the gap above the next block.
- Lines set in capitals can sit tighter than mixed case, having no descenders.
- Bold body text under a bold heading darkens the whole block; open its leading a little so the block does not dominate.
- In Tailwind the pair is set together, `text-base/7`, `text-sm/6`, so the size and its leading cannot drift apart.
- A column narrower than about 40 characters on desktop reads choppy. On a phone 35–55ch is normal and fine; do not shrink the body to reach a longer line. Wider screens get more columns, not longer lines.
- Judge leading by the band of space between lines, not the number. It should be clearly wider than it is anywhere inside the words, and never call attention to itself.

## Weight, tracking and true styles

- Nothing under 400 at text sizes. Thin and light weights are a display-size tool; small text is de-emphasized with a color tier or a smaller size, never a thinner weight.
- Body tracking is 0. Letterspacing lowercase text, or tightening it, damages the spacing the face was drawn with. Only display sizes tighten, and only capitals and small caps open up.
- A text face set large needs tightening; a face drawn for display sizes usually needs less. A display face set small and tracked open to compensate stays hard to read; use the text face instead.
- Very large display lines can take a slightly tighter word space (`word-spacing: -0.02em` or so) along with the tracking, so the words do not drift apart.
- Real cuts only. Load the bold and italic files the page uses and set `font-synthesis: none` on `html`, so a missing weight fails visibly instead of being faked. Never stretch type with `scale-x-*`; use a real condensed or wide cut, or a width axis.
- Variable faces with an optical-size axis adjust themselves when `font-optical-sizing: auto` is in effect (the default); request the `opsz` axis in the font URL so it has something to work with.
- Never swap to a narrower cut or a heavier weight to make one line fit. Rewrite the line.

## Emphasis

- Inside running prose, emphasis is italic. In interface text and anything scanned (a feature list, a spec row), it is weight, at the page's one bold weight.
- One cue per phrase. Bold plus italic plus underline plus capitals on the same words is shouting. Underline means link and is never used for emphasis; neither is switching to another typeface.
- A heading that is not a link is never colored like one or underlined.

## Alignment, rag and fine detail

- Running text is flush left with a ragged right edge. Centered text is for a headline and a short lede, three lines or so; [section openers](../standards/section-openers.md) has the limit. Justified text stays off marketing pages; long-form reading may justify only with `hyphens-auto`, a `lang` on `<html>`, and a measure near 65ch, and never on a phone.
- `hyphens-auto` stays off headings and ragged ledes; a broken word in a headline reads as a bug.
- A ragged edge is worked, not left to chance: `text-pretty` on paragraphs avoids a stranded last word and evens the worst steps.
- Bullets and opening quotation marks hang outside the text edge so the left edge stays one clean line (`hanging-punctuation: first` where supported, or a negative indent on the mark).
- Mixed sizes in one row share a baseline, not a center: `items-baseline` on the flex row that holds a price and its period, a stat and its unit, a heading and a link beside it.
- Numerals: `tabular-nums` wherever figures are compared or update (tables, stats, prices, timers); proportional figures in prose, and `oldstyle-nums` in long reading if the text face has them. A dashboard that bolds or animates values wants a face whose figures keep their width across weights. No `slashed-zero` in running text.
- Small caps only where the face has them (`font-variant-caps: all-small-caps`, or Tailwind's `[font-variant-caps:all-small-caps]`) for acronyms or a byline; capitals scaled down by hand come out too thin.
- Which characters to type (quotes, dashes, ellipses, ×) is [microcopy](../standards/microcopy.md)'s job; this file only sets them.

## Eyebrows and labels

An eyebrow has one recipe for the whole page: same size, case, tracking, color and gap to the heading in every block. The odd one out is what a reviewer spots first.

Uppercase suits a monospaced eyebrow, because even letter widths keep caps orderly; add `tracking-wide` (roughly 0.08–0.12em), since capitals set at default spacing look dense. In a proportional sans, small uppercase labels are one of the most recognizable generic tells. Sentence case in `text-muted-foreground` at `text-sm` and weight 500 does the same job. Where a finished design has already chosen uppercase sans eyebrows, keep its choice and mention the tension in your report.

## In the project

- Base styles often point `h1`–`h4` at the display family, but a heading rendered as a `<p>` or `<div>` gets nothing from that rule. Put `font-display` on every heading element so the face does not depend on the tag.
- Every heading, lede and label will be rewritten by someone. Judge the setting at half and at double the current length. Manual `<br>` breaks and spans wrapped around particular words only work for today's copy; `text-balance` and a `ch` cap work for any.
- Copy that arrives from content or data is usually inserted as plain text, so emphasis inside a heading cannot rely on markup typed into the copy.
- A size, leading or contrast problem that shows in one block usually exists in all of them. Fix the shared recipe or the token in the stylesheet, not the one instance.
- When polishing an existing design, the pairing itself is settled. If it seems wrong, say so in the report and leave it alone.

## Check

- The computed font family on the hero heading and on a paragraph are the loaded faces, not a fallback.
- No more than three font weights appear on the page, and no heading is set at 700.
- Hero leading falls between 1.02 and 1.12 with negative tracking; block headings match one another exactly.
- No paragraph runs wider than 65ch, and nothing meant to be read is under 16px at 390.
- No heading ends on a lone word, including after its text is swapped for a longer string.
- Every eyebrow on the page is the same size, case, tracking and distance from its heading.
- Every font size on the page is a `text-*` step or the shared display clamp, no component uses more than four sizes, and adjacent heading levels differ at a glance.
- Leading falls as size rises and rises as lines lengthen; no heading uses the body's leading.
- Body text has no letterspacing, no weight under 400 appears below display size, and `font-synthesis: none` is set.
- Running text is flush left, nothing longer than a short lede is centered, and nothing is justified outside long-form reading.
- Mixed sizes in a row share a baseline, figures that are compared are tabular, and opening quotation marks hang outside the text edge.
- Emphasis in a phrase uses one cue, and nothing that is not a link is underlined.
