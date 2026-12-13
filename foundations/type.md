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
- Load every weight and style the page uses, the italic included if a heading or a quote uses it. `font-synthesis: none` on `html` stops the browser faking a bold or an italic, which exposes a missing file at once and keeps smeared fake weights off the page.
- A self-hosted face gets a metric-matched fallback: an `@font-face` for the fallback with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override`, so the swap does not reflow the first screen. Preload the one or two files the first screen needs ([performance.md](performance.md)).
- Prefer the real property to a raw feature string where one exists (`tabular-nums`, `font-variant-caps`, `font-kerning`), so features do not overwrite each other.
- Type is never stretched or squashed with a transform, and small caps are the face's own or not used. Decorative type (a giant numeral, a word used as a picture) stays real text.

## Headings

| Role | Size | Leading | Tracking |
|---|---|---|---|
| Hero display | `clamp()` from about 2.5rem to 4.5rem, larger when the headline is a few words (below) | 1.02–1.12 | −0.02 to −0.04em |
| Block heading | one clear step down, usually 2.25–3.25rem on desktop, identical in every block | 1.1–1.2 | about −0.02em |
| Card or item heading, 1.25rem and under | 1.125–1.25rem | 1.3–1.4 | none |

- Weight is 500 or 600 for a sans display, often 400 for a serif. At 60px a 700 weight clots the counters of most text faces and looks clumsy; size is already doing the emphasis. A face drawn for heavy display use (a black grotesk, a condensed poster face, a slab) is the exception, and a design built on one sets it at the weight it was drawn for.
- **Size follows length.** A headline of about twenty characters or fewer can take the full display size (a single word far more); twenty to fifty takes the display size; fifty to ninety drops a step or splits at the sense break; past ninety, rewrite it. A full sentence set at poster size is a tell.
- **Levels are far enough apart to rank.** Each heading level is at least about 1.3 times the one below on desktop (1.2 on a phone). As a working shape: the hero about one and a half times the block heading, the block heading about twice the item title. A block heading under about 36–40px at 1440 on a marketing page is a common reason a page looks unfinished; reading pages and app screens run smaller.
- **Weights sit far apart.** 400 beside 600 or 700 reads as intent; 400 beside 500 reads as indecision. Weights under 400 are for large display sizes only.
- Leading tightens as size grows. A wrapping uppercase heading never goes under 1.0, or ascenders hit the line above; anything that wraps to three lines or more wants 1.1 at least. Line height is unitless and tracking is in `em`, so both follow the size.
- The small end of a display `clamp()` is set by the longest word in the longest heading at 320px, not by taste. Display headings carry `min-w-0` and `wrap-break-word`, so one long word cannot widen the page; a descender is never cut by a tight line box or an `overflow-hidden` wrapper.
- A display size that grows with the viewport has a ceiling: full at about 1440 and held at 1920.
- A condensed or tightly drawn display face skips the negative tracking. Its letters are already close, and tightening further makes pairs collide.
- `text-balance` on every heading evens the lines, which also makes a lone last word rare. `text-pretty` on paragraphs handles the orphan there. `text-balance` is for headings and short lines only: browsers stop balancing after a handful of lines, and balanced paragraphs look ragged.
- Wrap width belongs to the heading itself, in characters: around `18ch` on a display hero, `30–34ch` on a block heading — the full map from size to measure is in `standards/section-openers.md`. A `ch` unit follows the element's own font size, so the cap has to sit on the heading and not on a wrapper set in body size.

## Body and small text

- Body copy is 16px at minimum on a phone and 16–17px on desktop, leading 1.6–1.7, no wider than 65ch. A `ch` is the width of the face's zero, which is wider than its average letter, so `65ch` holds about seventy to seventy-five characters; a target of 60–65ch is right. Running prose under about 45 characters a line is as wrong as prose over 75: a paragraph squeezed beside a visual into a few words per line needs a wider column or a shorter text. A lede runs 18–20px and stays within three lines at 1440.
- Nothing rendered is under 12px, and nothing a visitor is meant to read is under 14px. Body text is never all caps, never justified without `hyphens-auto` and a `lang`, and never tracked wide.
- Light text on a dark ground looks heavier and tighter than the same setting reversed. Give it slightly more leading and a touch of tracking (about 0.01–0.025em), or a weight step lighter on a variable face.
- `text-sm` is a desktop size for supporting copy: card descriptions, footer links, captions, applied from `sm:` upward over a `text-base` default. `text-xs` is for metadata, badges, the legal line and the insides of a drawn product window, never for a sentence a visitor is meant to read.
- Color tier does the ranking inside a block: `text-foreground` heading, `text-foreground/78` body, `text-muted-foreground` support, `text-muted-foreground/80` metadata at 14px or larger.
- Figures in stats, prices and tables take `tabular-nums`. The currency sign and the period (`/mo`) are visibly smaller than the number and share its baseline.

## Eyebrows and labels

An eyebrow has one recipe for the whole page: same size, case, tracking, color and gap to the heading in every block. The odd one out is what a reviewer spots first.

Uppercase suits a monospaced eyebrow, because even letter widths keep caps orderly; add `tracking-wide` (roughly 0.08–0.12em), since capitals set at default spacing look dense. In a proportional sans, small uppercase labels are one of the most recognizable generic tells. Sentence case in `text-muted-foreground` at `text-sm` and weight 500 does the same job. Where a finished design has already chosen uppercase sans eyebrows, keep its choice and mention the tension in your report.

The mono uppercase eyebrow has become as recognizable as the sans one. It is a choice for a design that is technical or instrument-like, where the label marks real data, not the automatic answer. And any eyebrow has to carry something: a fact, a destination or an identifier the heading lacks. One over every block is a tell ([section-openers](../standards/section-openers.md)).

## Small craft

- A single component uses at most about four type sizes.
- To center a label optically in a pill or a button, trim its line box to the letters: `text-box: trim-both cap alphabetic` on a block-level span, where supported; elsewhere the half-pixel nudge still applies.
- Emphasis in a heading comes from a line break or a second line at a second size before it comes from an italic, colored or highlighted word. An italic display style is right when it is the whole system, set on every heading of that level in a true italic. A highlight band sits behind the x-height, not at the baseline, and an underline is 2px or less.
- Faces paired in one line (a serif heading with sans meta beside it) are matched by x-height, not by font size.
- Some display faces ship old-style figures that ignore `lining-nums`; set figures in the text face.
- The wordmark may take a face of its own. A page whose wordmark is the body face at 600 reads as unbranded unless the body voice is the brand.

## In the project

- Base styles often point `h1`–`h4` at the display family, but a heading rendered as a `<p>` or `<div>` gets nothing from that rule. Put `font-display` on every heading element so the face does not depend on the tag.
- Every heading, lede and label will be rewritten by someone. Judge the setting at half and at double the current length. Manual `<br>` breaks and spans wrapped around particular words only work for today's copy; `text-balance` and a `ch` cap work for any. The one exception is fixed copy nobody will edit (a campaign poster line, a logo lockup), where breaks are composition and are then tested at every breakpoint and at 200% zoom.
- Copy that arrives from content or data is usually inserted as plain text, so emphasis inside a heading cannot rely on markup typed into the copy.
- A size, leading or contrast problem that shows in one block usually exists in all of them. Fix the shared recipe or the token in the stylesheet, not the one instance.
- When polishing an existing design, the pairing itself is settled. If it seems wrong, say so in the report and leave it alone.

## Check

- The computed font family on the hero heading and on a paragraph are the loaded faces, not a fallback.
- No more than three font weights appear on the page, they sit visibly far apart, and no text face is set at 700 in a large heading unless the design is built on a heavy display face.
- Each heading level is clearly larger than the next, and the hero's size suits its length: no full sentence at poster size.
- With `font-synthesis: none`, no bold or italic on the page changes appearance, and the headline does not reflow when the web font lands.
- At 320px no display word is clipped or broken mid-word, and no descender is cut.
- Hero leading falls between 1.02 and 1.12 with negative tracking; block headings match one another exactly.
- No paragraph runs wider than 65ch or narrower than about 45 characters, nothing meant to be read is under 16px at 390, and nothing at all renders under 12px.
- No heading ends on a lone word, including after its text is swapped for a longer string.
- Every eyebrow on the page is the same size, case, tracking and distance from its heading.
- No family is declared or loaded that the direction did not name: `grep -rhoE "font-family:[^;]+|family=[^&\"']+" <src> | sort -u` lists the direction's faces and their fallbacks, and nothing else.
