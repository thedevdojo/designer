# Accessibility

What makes a page usable by someone who cannot see color differences, cannot use a mouse, zooms to 200%, or hears the page through a screen reader. Most of it is decided in other files — contrast in [color](color.md), focus and targets in [interaction](interaction.md), motion in [motion](motion.md) — and this one gathers the floor in one place and adds what the others do not cover. The one thing to get right: nothing on the page depends on a single sense or a single input to be understood or used.

**Reach for this when:** finishing any page or block, setting text on a photograph or a colored band, showing a status, an error, a trend or a chart series, choosing a heading tag, adding navigation that repeats on every page, a page scrolls sideways on a phone, a form's result appears without a page load, a carousel or ticker moves on its own, reviewing a page you did not build.

## The thinking

Accessibility is not a layer added at the end; it is most of what "finished" means. The person in bright sun on a cracked phone, the one with a broken wrist using the keyboard, the one zoomed in because the type is small: each meets the same failures as someone using assistive technology, only for a day instead of always. A page that works for them is simply a page that works.

The failures are rarely exotic. They are a gray that passes on the background but not on the card, a red/green status with nothing else to tell them apart, a heading tag chosen for its size, a row that pushes the phone layout wider than the screen. Each has a plain fix, and almost all of them can be measured rather than judged.

The floor is WCAG 2.2 at level AA. It is cheapest to meet in the shared recipes — the button, the field, the link style, the text tiers — because every instance then inherits it; fixing it page by page in the last week means fixing the same thing forty times.

## Contrast, everywhere the color sits

- Body and supporting text reach 4.5:1; large text (24px, or about 19px bold) and the parts of a control a person must see to use it — input edges, checkboxes, toggles, meaningful icons, the focus outline — reach 3:1. Decorative marks are exempt.
- Check each pair on every surface the color actually sits on: the background, `bg-card`, `bg-muted`, the flipped `bg-foreground` band, a menu, a photograph. A muted gray that passes on the page can fail on the alternate band. [Color](color.md) has the text tiers; this rule is what makes them hold.
- Calculate it, do not judge it by eye. Hue hides lightness, and people reliably misjudge which of two colors is darker.
- Text on a photograph sits on a scrim, a gradient or a solid panel, and is checked at the worst spot under the text, not the average.
- On a colored panel, secondary text is a lighter or darker step of that panel's own hue, checked, rather than gray or translucent white, which goes muddy and reads as disabled.
- Small text on a tinted badge or status pill is a dark step of the hue on its pale tint. White text on a bright pill usually fails.
- The brand color used as text — a link, a price — reaches 4.5:1 like any other text. A light brand (lime, yellow, a pale sky) often cannot: it stays on fills with `text-primary-foreground`, and links take `text-foreground` with an underline. A pale fill on a pale background also needs an edge of 3:1 so the button's shape is visible.
- On a dark or very saturated surface, the WCAG ratio misjudges some pairs (white on orange, for one). The ratio stays the floor; a second, perceptual check such as APCA is worth running there.
- A ratio is not the whole of legibility. Reading text below weight 400 or below the type scale's body size fails in sun and at arm's length even when it passes on paper.
- Texture, grain or a blurred translucent panel behind running text is checked at its worst spot, like a photograph. If the check fails, the texture gets fainter, not the text louder.

## Never by color alone

Up to one man in ten cannot tell red from green reliably, and a greyscale screenshot, a projector or a cheap screen does the same to everyone.

- Every meaning carried by color is carried a second way: a word, an icon, a shape, an underline, a border weight.
- Status gets an icon and a word ("Paid", "Overdue"), not only a colored dot. A trend gets an arrow, not only red or green.
- Chart series differ in lightness, not only hue, and are labelled directly where there is room.
- Links inside running text are underlined. Color alone marks a link only where the context already says everything is a link (a nav, a footer column).
- Button rank survives greyscale: filled, outlined and text-only differ in form, not just color ([actions](../standards/actions.md)).

## Structure a screen reader can use

A screen reader user moves by headings, links and buttons, each heard out of context. The markup has to make sense on its own.

- **Heading tags follow structure, not size.** One `h1` per page, then `h2`, `h3` in order with no skipped levels. Size comes from classes; a small label-like section title can still be an `h2`. A section with no visible title keeps one in the markup (`sr-only`).
- **Headings state the point.** "Open until 4 on weekdays" tells someone scanning the heading list more than "Hours".
- **Link text names its destination.** "See the pricing", not "Learn more" or "Click here"; ten "Learn more" links read as ten identical links.
- **A skip link comes first** on any page with navigation that repeats: visually hidden until focused, landing on `<main>`.
- **Source order follows visual order.** A layout that reorders with `order-*` or grid placement keeps the reading order close to what the eye sees; a small swap is fine, a reshuffle is not.
- **Tables are for tabular data**, with real `<th>` cells and a caption or heading that names them; layout is CSS.
- **Images that carry meaning have `alt`**, decorative ones `alt=""` ([imagery](imagery.md)). An icon-only control has an `aria-label` ([iconography](iconography.md)).
- **Buttons name their outcome**, verb and noun ("Book a repair"), since screen reader users jump straight to the list of buttons ([microcopy](../standards/microcopy.md)). A disclosure says what it opens ("Show all 14 integrations"), not "Show more".
- **Something that changes without a page load is announced.** A form's confirmation or error that replaces content in place sits in a region with `role="status"` (or `aria-live="polite"`); a failure that blocks the visitor uses `role="alert"`.
- **Landmarks are real elements:** `<header>`, `<nav>`, `<main>`, `<footer>`, with an `aria-label` on a second `<nav>`.

## Operable by keyboard and finger

- Everything a pointer can do, a keyboard can do, in a sensible order, with the global `focus-visible` outline from [interaction](interaction.md) visible on every surface.
- A dialog or the mobile menu moves focus inside when it opens, keeps it there, closes on Escape, and returns focus to the control that opened it.
- Targets are 44px on a phone, on the element itself ([actions](../standards/actions.md)), and adjacent targets keep at least 8px between them.
- Nothing is reachable only by hover. A hidden action that appears on hover also appears on focus, and is always visible on touch.
- If a control is disabled, the reason is visible beside it; a disabled button with no explanation is a dead end.
- A small visual can have a large target. An inline icon or a short link grows its hit area with padding or a positioned `after:` layer, not by growing the glyph; in a list of rows, the whole row is the link. The target follows the visible shape where it can, so the visitor can see what they are aiming at.
- The action used often sits large and near; the destructive one sits apart from it, never next to the primary in the same style.

## Zoom, reflow and the phone

- At 390px the document is exactly as wide as the viewport (`document.documentElement.scrollWidth` equals the width). Anything wider makes the phone zoom the whole page out. The usual cause is a flex or grid child holding a long word, a table or a code block without `min-w-0`.
- The page works at 320px wide and at 200% browser zoom without sideways scrolling, except inside a component that is meant to scroll (a wide table in its own `overflow-x-auto` wrapper).
- Type is set in `rem`, so the reader's own font-size setting still applies.

## Low vision and magnifiers

More people use screen magnification than screen readers. A magnified screen shows a small window of the page at a time, so whatever belongs together has to sit together.

- A form's button sits directly under or beside its last field, aligned to the same left edge, not out at the far right of a wide row.
- An error sits at its field ([forms](../standards/forms.md)); a confirmation appears where the action happened, and a toast in a far corner is never its only sign.
- Long text is left-aligned and never justified; the uneven gaps justification makes are harder for dyslexic readers.
- Sentences are in sentence case. Capitals are for short labels — an eyebrow, a badge — letter-spaced as [type](type.md) describes, never for a paragraph or a heading of several lines.
- Placing help on hover or in a tooltip hides it from the magnified view; help that matters is visible.

## Understandable

- Plain words: no jargon the audience would not use, abbreviations written out on first use, the key fact at the start of the sentence.
- One term per concept across the site. If the button says "Sign up", the page it leads to does not say "Register".
- Familiar patterns stay familiar: the logo goes home, the nav sits where nav sits, an underlined word in a paragraph is a link.
- Nothing important is hidden for the sake of minimalism. An action that exists only as an unlabeled icon or behind a hover is, for many visitors, not there.
- Mistakes are prevented before they are reported: the right `type` and `inputmode`, a confirmation or an undo for anything destructive.

## Motion and time

- `prefers-reduced-motion: reduce` makes everything visible, still and instant ([motion](motion.md)).
- Nothing flashes more than three times a second. Nothing moves on its own for more than five seconds without a way to pause it; a marquee pauses on hover and focus.
- Content never depends on a script to appear. If a reveal's script fails, the content is already visible: hide it for the animation only under a class the script itself sets.
- Blinking is for nothing on a marketing page. A carousel or ticker that advances on its own has a visible pause control, and stops while it has focus.
- Nothing times out on the visitor without warning; a form does not clear itself because they paused to find a card.

## Four passes before calling it done

Each takes a few minutes and finds what a screenshot cannot.

1. **Keyboard.** Put the mouse away and Tab from the address bar: the skip link appears first, every control is reached in reading order with a visible outline, Enter and Space act, Escape closes what is open and focus returns to where it was.
2. **Headings and links out of context.** List the page's headings alone (a browser's accessibility panel or a reader's rotor): they outline the page. List the links and buttons alone: each says where it goes or what it does.
3. **Zoom and width.** At 200% zoom and at 320px wide, nothing is clipped, overlapping or hidden, and the button of every form is still beside its fields.
4. **Greyscale.** In a greyscale screenshot, every status, error, trend, chart series and button rank can still be told apart.

## Check

- Every text and control color passes 4.5:1 or 3:1, by calculation, on each surface it sits on, including `bg-muted`, `bg-foreground` and any photograph.
- In a greyscale screenshot, every status, error, trend, chart series and button rank can still be told apart.
- Links in running text are underlined; no link reads "click here", "learn more" or "read more" alone.
- Heading levels run in order with no skips, one `h1` per page; a skip link reaches `<main>`.
- Tabbing through the page reaches every control in reading order with a visible outline; dialogs trap and return focus.
- At 390px the page is exactly 390px wide; at 320px and at 200% zoom nothing scrolls sideways outside a deliberate scroller.
- Under reduced motion every state still shows and nothing moves; with scripts off, all content is visible.
- The brand color, wherever it is text, passes 4.5:1; where it cannot, it is not used as text. Light fills on light backgrounds have a 3:1 edge.
- Small icons and links have a hit area larger than their glyph; rows in a list are whole targets; the destructive action sits apart from the frequent one.
- A result that arrives without a page load is announced through a status region.
- Every form's button sits beside its last field; no help that matters lives only in a tooltip; long text is left-aligned and sentences are not set in capitals.
- One term per concept: the button's label and the page it opens use the same word.
- Nothing advances on its own without a pause control, and nothing blinks.
