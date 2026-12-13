# Long-form content

Styling HTML you did not write: a blog post rendered from Markdown, a changelog entry, a privacy policy out of a CMS's rich-text editor. The one thing to get right: every element that could arrive is styled from a single wrapper class in the global stylesheet, so an article looks designed whatever its author puts in it.

**Reach for this when:** a blog post body, a changelog or release-notes page, terms and privacy pages, a docs or help article, a case-study body, any container that renders stored HTML from Markdown or rich text

## The thinking

Everywhere else in a design you control each element and its classes. Here you control nothing but the container. The body arrives as bare `<h2>`, `<p>`, `<ul>`, `<pre>` and `<img>` tags, in an order and quantity nobody can predict, and Tailwind's reset has stripped them all to identical unstyled text. So the work is a small stylesheet of descendant selectors, written once, that gives each raw tag the design's voice: its display face, its text tiers, its hairline, its radius, its accent on links.

What makes long text comfortable is mostly three numbers — size, line height and line length — plus a vertical rhythm in which the space above a heading is clearly larger than the space below it, so headings attach to what they introduce. A reader should be able to spend eight minutes in the column and not notice the typography.

## The wrapper

Write one class (call it `.prose`) in the global stylesheet as plain CSS over the theme variables — `color-mix(in srgb, var(--foreground) 78%, transparent)`, `var(--font-display)`, `--spacing(6)`, `--alpha(var(--primary) / 40%)` — and put it on the element that holds the rendered HTML. Skip the Tailwind typography plugin: it brings its own gray scale, its own sizes and its own link color, all of which would have to be overridden back to the tokens. For a one-off, arbitrary variants on the container (`[&_a]:underline [&_h2]:mt-12`) are fine; past three or four of them, move to the class.

Width stays out of that class. The same article styles get used in a 65ch post, a narrower changelog column beside a date rail, and a legal page, so the measure is a utility next to it in the markup:

```html
<div class="prose mx-auto max-w-[65ch]"><!-- the rendered article HTML --></div>
```

65ch is the ceiling from [type.md](../foundations/type.md); 58–62ch suits a 17px body. (A `ch` is wider than an average letter, so these hold about 65–75 characters a line.) Code blocks and tables that want more room scroll inside themselves; the text column does not widen for them.

## Rhythm and body text

- **Body:** 16px or 17px — whichever the site's blocks already use for body copy — in `text-foreground/78` color at a line height of 1.7. Long reading wants the top of the body range; the 1.5 that suits a three-line card paragraph feels dense over forty.
- **One spacing rule does most of the work.** `.prose > * + *` with a top margin of about 1.25em spaces every sibling evenly and leaves no stray margin at the top or bottom of the container, so the block sits cleanly in any block padding.
- **Headings override it upward.** About 2.25em above an `h2` and 1.75em above an `h3`, with roughly 0.75em beneath. The ratio of space above to space below should be near 3:1. A heading directly after another heading drops to the small gap.
- **Bold and emphasis:** `strong` is `var(--foreground)` at 600; `em` stays italic in the body color. No third weight enters through the article.

## Headings and titles

Article subheads use `var(--font-display)` like every other heading on the site, with its tracking and a leading of 1.2–1.3, in foreground. That keeps the title and the subheads in one family; a sans title over serif subheads, or the reverse, reads as two documents stitched together. Step sizes modestly — around 1.75rem, 1.25rem and 1.0625rem for `h2` to `h4` over a 17px body — because in-article headings are signposts, not block openers. Style `h1` through `h6` even if the design only expects two levels; an author will paste an `h4` eventually, and `h5`/`h6` can share the `h4` treatment.

The post title lives outside the wrapper, in the page header, as markup you control. Set it with `text-pretty` rather than `text-balance`: balancing a long three-line title narrows every line to match the shortest, while `text-pretty` leaves the lines full and only rescues a stranded last word. Give each in-article heading a `scroll-margin-top` a little taller than the sticky header so anchor links do not land underneath it.

## The page around the body

The article's body is one column, and the page around it is designed too.

- **The head**: a category or date in the label style, the title, then a deck (one or two sentences at lede size in the body tier) and a byline row with a small avatar, the name, the date and a reading time. Everything shares the body column's left edge.
- **The first paragraph may lead in**: slightly larger, or with a drop cap (`first-letter:` float, about three lines tall, in the display face), one per article, only in a design with that editorial voice.
- **A pull quote** is the display face at about twice the body size, with space above and below, and it repeats a line from the text, so it is `aria-hidden` or marked up as an aside.
- **Wide figures** break out of the column on purpose. Give the article a grid with named lines (a content track of 65ch and a full track) so a figure, a table or a code block can take the wider track while text stays on the measure.
- **Sidenotes**, where a design uses them, sit in the outer margin on desktop and fall inline, in the caption style, on a phone.
- **The end**: an author block, a short list of related pieces by title, and the way back to the index. Not a second hero.
- **Docs are a frame, not a column**: a side menu, the article, and a table of contents for the page, with the article still held to its measure ([navigation](navigation.md)).

## Every element that can arrive

| Element | Treatment |
|---|---|
| `a` | Ink or accent text with an underline offset about 3px (`text-underline-offset`), a thickness of `from-font` or 1px, the underline at reduced alpha and full strength on hover (`@variant hover`). Links in running text stay underlined; color alone does not mark them. |
| `ul`, `ol` | `padding-left` about 1.4em, `disc` and `decimal` restored, markers in `color-mix(in srgb, var(--muted-foreground) 80%, transparent)` via `::marker`; 0.4em between items; nested lists tighten to the item gap. |
| `blockquote` | A 2–3px left rule in `var(--color-border-strong)` or the accent, 1.25rem of padding, foreground text. Italic only if the display face has a real italic. |
| inline `code` | `var(--font-mono)` at 0.9em on `var(--muted)` with a small radius and 0.1em/0.35em padding; no backtick pseudo-elements. |
| `pre` | Its own surface — `var(--foreground)` with `var(--background)`, or `var(--muted)` with a hairline — the design's card radius, 1–1.25rem padding, 14px mono at 1.6, `overflow-x: auto`. Reset the inline-code background for `pre code`. |
| `img`, `figure` | `display: block`, `max-width: 100%`, `height: auto`, the card radius, a hairline border if images may have background-colored edges. `figcaption` is 14px in `var(--muted-foreground)`, 0.75em below. Figures take about 2em above and below. |
| `table` | Follows data-display.md: full width, horizontal hairlines only, quiet single-line heads, tabular figures. Because no wrapper can be added around it, make the table itself `display: block; overflow-x: auto` under the phone breakpoint. |
| `hr` | A `var(--border)` hairline with about 3em either side. |

A transition added here (a link's underline color is the usual one) follows motion.md and joins the reduced-motion block.

## In practice

- The body is the one place unescaped HTML is right: it is the stored article, rendered from Markdown or a rich-text editor and inserted as is. Everything around it — title, date, author, category, cover image, the "back to blog" link — is ordinary markup you control.
- All colors inside the class are token variables. A quote rule or callout that needs a color the token set lacks gets a role-named token in `@theme`, not a literal and not a brand name.
- There is no `dark:` or `@variant dark` layer; a dark design gets a correct article from the same rules because the tokens already carry dark values. Check `pre` there in particular: `foreground` is the light color on a dark design, so a code block may want `bg-muted` plus a hairline.
- The author's content is the longest-lived data on the site. Test the class against a torture post: every heading level, a nested list, a long unbroken URL (`overflow-wrap: anywhere` on the wrapper), a 120-character code line, a wide table, a portrait image, two headings in a row.
- Legal and changelog pages reuse the same class. A changelog adds a date rail or version label outside the wrapper, in `font-mono text-muted-foreground/80`.

## Check

- The text column measures 65ch or less, and the measure is a utility in the markup, not a `max-width` inside the article class.
- Body text is 16–17px at about 1.7, in the body tier (`text-foreground/78`), with links visibly underlined.
- The gap above each subheading is clearly larger than the gap below it, and the first and last child add no margin of their own.
- Title and subheads share the display family; no more than three weights appear on the page.
- A code block and a wide table scroll inside themselves at 390px; the page does not scroll sideways, and a long URL wraps.
- The stylesheet has a rule for every tag in the table above, and none of them contains a hex value or a palette color.
- The title, deck, byline and body share one left edge, and any figure wider than the column is wider on purpose and aligned to the page grid.
