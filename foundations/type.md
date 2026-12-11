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
