# Lens: Typography

Fixes how the type reads: which line leads, how long lines run, where they break, and the space around them. It does not rewrite the words, move the layout or change the brand. Keep the [lens contract](README.md).

**Reach for this when:** a page looks heavy or shouty, headings wrap into one-word lines, body copy runs too wide or too tight, block openers differ from block to block, sizes that are nearly the same sit side by side, the spacing above and below headings feels arbitrary.

## May change

| Property | Within |
|---|---|
| Size, on the page's existing scale | Collapsing near-duplicate sizes onto one step; moving an element one step up or down to fix rank |
| Weight | Down to the page's two or three weights; a 700 display heading to 500–600 |
| Leading and tracking | To the ranges in [type.md](../foundations/type.md): tight at display sizes, open at reading sizes |
| Colour tier | Between the existing text tiers (`text-foreground`, `text-foreground/78`, `text-muted-foreground`, `text-muted-foreground/80`), to fix what leads |
| Measure and wrapping | `max-w-[…ch]` on the text element, `text-balance`, `text-pretty`, removing hand-placed `<br>`s |
| Space attached to type | The gap between eyebrow, heading and lede; between a heading and what it introduces; paragraph spacing |
| Consistency | Making every block opener one treatment ([section-openers](../standards/section-openers.md)) |
| Numerals and details | `tabular-nums` in tables and prices, real quotes and dashes, the smaller unit beside a figure |

## Protects

- **The copy.** Not a word is added, cut or rewritten. If a headline cannot wrap well at any sensible measure, report it with a suggested rewrite; do not make the rewrite.
- **The typefaces.** The display and text faces, and anything listed under **Given**. A face that is failing to load is a bug to report and fix at its source, not a reason to pick another.
- **The layout.** Columns, block order, composition, which side a split leans to, block padding.
- **Colour and imagery.** Palette, tokens, pictures, backgrounds.
- **The page's own voice.** An all-caps mono eyebrow, a very large or very small hero, a deliberate tight measure: if the note or the page's consistency shows it is intended, it stays.

## How to work

1. Squint at each capture. Write down what leads each block now and what the direction note says should lead.
2. Collect every text style in use: size, weight, leading, tracking, tier. Near-duplicates (a 17px and an 18px lede, two heading weights) are the first fixes.
3. Check the measure of each heading and lede against the map in [section-openers](../standards/section-openers.md), at 1440 and at 390. Look for one-word last lines, five-line ledes and headings forced into single words on a phone.
4. Check that each heading sits closer to what it introduces than to what came before.
5. Change the smallest thing that fixes each problem: a tier before a weight, a weight before a size.

## Check

- The copy is identical before and after, character for character.
- The same families, tokens, columns and pictures are on the page.
- Every block opener is one treatment; no two text styles differ by a pixel or a single weight step without a reason.
- Headings set in one to three lines and ledes in two to four at 1440; no heading breaks into one-word lines at 390.
- Each change names its viewport and its rule; anything out of scope is in the report, not in the diff.
