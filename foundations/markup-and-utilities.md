# Markup and utilities

The working habits for writing a block's HTML and its Tailwind v4 classes so the next person — or the next automated pass — can read an element and know exactly what it does. The one thing to get right: each class says something the element needs and nothing else does.

**Reach for this when:** about to edit any block's markup, a class list has grown past the point of being readable, a row overflows or an icon gets squashed, text refuses to truncate, a value seems to need an inline `style`, adding a reusable class to the stylesheet.

## The thinking

A class list is a description of a design decision. When it contains duplicates, defaults restated, or two classes fighting over one property, the decision is no longer legible, and every later edit becomes guesswork about which class is the live one. Clean markup is not tidiness for its own sake; it is what makes a page safe to polish, because a change does what it appears to do.

Most layout bugs on a marketing page are one of two misunderstandings: spacing placed on children instead of on the parent that arranges them, and flex items that will not shrink because nobody told them they may. Both have a one-class answer, covered below.

## Where a class belongs

- Type size and line height go on the block that holds the text — the `<p>`, heading, `<li>`, `<div>` — and inline pieces inside it (`<span>`, `<a>`, `<strong>`, `<code>`) inherit. A font size on an inline element leaves the parent's line box at the old height, which is where mystery vertical gaps come from. Inline elements take color, weight and decoration.
- Spacing between siblings is the parent's job. In a flex or grid container use `gap-*`; a margin on one child is a position-dependent fix that breaks the moment a list gains or loses a row.
- One value per property per element. `border-border border-border-strong` or two outline widths on the same tag means one is dead; delete it. Two values are legitimate only when a variant separates them (`py-3 sm:py-2`).
- Leave out display classes that restate the browser default: `block` on a `<div>` or `<p>`, `inline` on a `<span>`, `inline-block` on a `<button>`. `flex`, `grid` and their inline forms always change something, so they are never noise.
- A `<ul>` or `<ol>` with its markers removed gets `role="list"`. Some screen readers stop announcing a list as a list once its bullets are gone, and nearly every list on a marketing page — nav links, feature rows, footer columns — is styled that way. A list that keeps `list-disc` or `list-decimal` needs nothing.
- The layout sets `antialiased` once on the root element; blocks do not repeat it.

## Writing the utilities

| Instead of | Write | Because |
|---|---|---|
| `h-5 w-5` | `size-5` | one decision, one class |
| `px-6 py-6`, `inset-x-0 inset-y-0` | `p-6`, `inset-0` | split the axes only when a variant touches one: `p-6 lg:px-10` |
| `hidden lg:flex lg:items-center lg:gap-6` | `flex items-center gap-6 max-lg:hidden` | the layout is stated once; the variant only removes it |
| `opacity-0 group-data-open:opacity-100` | `group-not-data-open:opacity-0` | no base value to override; `not-` sits directly before the state it negates, after `group-` |
| `z-[40]`, `bg-primary/[0.05]`, `data-[open]:…` | `z-40`, `bg-primary/5`, `data-open:…` | v4 takes bare values; brackets are for values the scale cannot express |
| `text-[13px]` | `text-[0.8125rem]` | type scales with the reader's settings; pixels stay fine for borders and outlines |
| `grid-cols-[1.05fr_0.95fr]` | `grid-cols-[21fr_19fr]` | whole-number ratios are easier to compare across blocks |
| `min-h-screen`, `bg-gradient-to-r`, `flex-shrink-0` | `min-h-dvh` (or `svh`), `bg-linear-to-r`, `shrink-0` | the older names are v3 leftovers |

- Arbitrary values still speak in tokens. Inside brackets, reach for the theme's variables — `[stop-color:var(--primary)]`, `rounded-(--radius-xl)`, `--spacing(3)` for a spacing amount — not `theme()`, not a `calc()` over `--spacing`, and never a literal color.
- Line height: for fixed-size text use the paired form (`text-base/7`, `text-sm/6`). For fluid display type use a unitless ratio (`leading-[1.06]`) so it tracks the `clamp()`. A named step such as `leading-snug` hides the number a reviewer needs to check.
- Figures that sit in columns or change — prices, stats, table cells, timers — take `tabular-nums` so digits hold their width.
- A static one-off property is an arbitrary property in the class list (`[animation-delay:300ms]`), not a `style` attribute. The `style` attribute is reserved for a number that comes from data, handed over as a custom property and consumed by a class: `class="w-(--fill)" style="--fill: 72%"`. Design values — color, radius, spacing, type — never live there.
- Class names are written whole. Tailwind generates only the classes it can see as complete strings, so `"bg-" + tone` silently produces nothing in a production build. Map data to finished class strings: `{ success: 'bg-success', danger: 'bg-destructive' }[tone]`.
- A few utilities worth knowing: `wrap-break-word` on headings and user-supplied strings so one long word cannot widen the page, `text-balance` on headings and `text-pretty` on paragraphs, `overscroll-contain` on any inner scroller, `scroll-mt-*` on anchored headings (or one `scroll-padding-top` on `html`, not both), `pointer-events-none` on decorative overlays, `isolate` on a block that uses `z-*`, `motion-safe:` in front of anything that travels, `sr-only` for text only a screen reader needs.
- No `!important`, in either spelling (`!` on a utility or in the stylesheet). If a class is losing, find what it is losing to and remove that.

## Flex rows that behave

A flex child will not shrink below the width of its content unless told it can, because its minimum width defaults to `auto`. That single default explains the long headline that pushes a card wider than its column and the `truncate` that does nothing.

- The child that should give way gets `min-w-0`. This is true at every scale: the text block beside an avatar, the label in a nav row, the content column beside a fixed-width rail. `truncate` or wrapping only starts working once it is there. In a grid the equivalent is `minmax(0,1fr)` tracks.
- The child that must hold its shape gets `shrink-0`: icons, inline SVG, avatars, logos, thumbnails, a button at the end of a row. Without it the first thing a long string does is squash the icon into an oval.
- Decide which parts of a row are fixed and which are fluid, and say so: fixed pieces carry a size and `shrink-0`; one fluid piece carries `flex-1 min-w-0`. Two fluid pieces without a basis will split unpredictably as content changes.
- Rows that may not fit on a phone should be allowed to wrap (`flex-wrap gap-x-6 gap-y-2`) rather than shrink their type.

```html
<li class="flex items-start gap-3">
    <svg viewBox="0 0 16 16" class="h-lh size-4 shrink-0 fill-muted-foreground/80" aria-hidden="true">…</svg>
    <p class="min-w-0 text-base/7 text-foreground/78">Invite your whole team and set who can edit, review or only read.</p>
</li>
```

## The document around the blocks

- `<html lang>` matches the language of the copy. The `<title>` leads with the page and ends with the site ("Pricing · Northwind"), and there is a one-sentence meta description in the page's own words.
- `<meta name="viewport" content="width=device-width, initial-scale=1">`, with `viewport-fit=cover` when the design runs under a notch, and never `maximum-scale` or `user-scalable=no`.
- Share tags are part of the design, since the link preview is the first thing many visitors see: `og:title`, `og:description`, `og:image` (1200×630, the page's own type and color, not a stretched logo) and `twitter:card`. `theme-color` matches the header's ground in each theme.
- One `<main>`, landmarks around it, one `h1`, a skip link first ([accessibility.md](accessibility.md)).
- A site that may be translated uses logical utilities for direction-sensitive spacing and alignment (`ms-*`, `pe-*`, `text-start`, `border-s`), leaves room for strings a third longer, and hard-codes no date or number format.

## Reusable styles in the stylesheet

When a recipe repeats enough to deserve a name, define it with `@utility name { … }` instead of a bare `.name` selector, so it composes with variants (`hover:name`, `lg:name`). Use `@variant` inside the block for a responsive or state branch; write media conditions inside the `@utility`, not around it, because a utility cannot be nested in another at-rule. `@custom-variant` covers a state the built-ins lack, such as the `.menu-open` class on the root. Real values stay in `@theme`; a utility refers to tokens.

## In practice

- Color and type utilities are the project's tokens. No raw palette class, hex value or `text-white`; text on the accent is `text-primary-foreground`.
- Focus rings come from the stylesheet's global `:focus-visible` rule. Per-element `ring-*` classes are duplication.
- Behaviour reads its state from `data-*` attributes. A value from data never sits inside an inline script attribute such as `x-data="{ open: … }"` or `onclick`, where one quote in the content breaks the script.
- Text is output escaped. Nothing in a class list may depend on which row is first, last or third today — `gap-*` and `divide-border` handle separators without knowing the count.

## Check

- No element carries two classes for the same property without a variant between them, and none restates its default display.
- Siblings in flex and grid containers are spaced by `gap-*`; no child has a margin doing that job.
- Pasting a sentence three times longer into any row leaves icons and avatars undistorted and the row inside its column.
- Every marker-less list has `role="list"`.
- `grep -n "style=\|!important\|\[#" <block>` shows only data-driven custom properties.
- No data value is interpolated into an inline script attribute.
- Searching the templates finds no utility assembled from a variable fragment.
- The document has a `lang`, a title in the page's own words, a viewport meta without zoom restrictions, and share tags with an image.
