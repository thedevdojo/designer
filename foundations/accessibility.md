# Accessibility

What makes a page usable by someone who cannot see color differences, cannot use a mouse, zooms to 200%, or hears the page through a screen reader. Most of it is decided in other files — contrast in [color](color.md), focus and targets in [interaction](interaction.md), motion in [motion](motion.md) — and this one gathers the floor in one place and adds what the others do not cover. The one thing to get right: nothing on the page depends on a single sense or a single input to be understood or used.

**Reach for this when:** finishing any page or block, setting text on a photograph or a colored band, showing a status, an error, a trend or a chart series, choosing a heading tag, adding navigation that repeats on every page, a page scrolls sideways on a phone, reviewing a page you did not build.

## The thinking

Accessibility is not a layer added at the end; it is most of what "finished" means. The person in bright sun on a cracked phone, the one with a broken wrist using the keyboard, the one zoomed in because the type is small: each meets the same failures as someone using assistive technology, only for a day instead of always. A page that works for them is simply a page that works.

The failures are rarely exotic. They are a gray that passes on the background but not on the card, a red/green status with nothing else to tell them apart, a heading tag chosen for its size, a row that pushes the phone layout wider than the screen. Each has a plain fix, and almost all of them can be measured rather than judged.

## Contrast, everywhere the color sits

- Body and supporting text reach 4.5:1; large text (24px, or about 19px bold) and the parts of a control a person must see to use it — input edges, checkboxes, toggles, meaningful icons, the focus outline — reach 3:1. Decorative marks are exempt.
- Check each pair on every surface the color actually sits on: the background, `bg-card`, `bg-muted`, the flipped `bg-foreground` band, a menu, a photograph. A muted gray that passes on the page can fail on the alternate band. [Color](color.md) has the text tiers; this rule is what makes them hold.
- Calculate it, do not judge it by eye. Hue hides lightness, and people reliably misjudge which of two colors is darker.
- Text on a photograph sits on a scrim, a gradient or a solid panel, and is checked at the worst spot under the text, not the average.
- On a colored panel, secondary text is a lighter or darker step of that panel's own hue, checked, rather than gray or translucent white, which goes muddy and reads as disabled.
- Small text on a tinted badge or status pill is a dark step of the hue on its pale tint. White text on a bright pill usually fails.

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
- **Landmarks are real elements:** `<header>`, `<nav>`, `<main>`, `<footer>`, with an `aria-label` on a second `<nav>`.

## Operable by keyboard and finger

- Everything a pointer can do, a keyboard can do, in a sensible order, with the global `focus-visible` outline from [interaction](interaction.md) visible on every surface.
- A dialog or the mobile menu moves focus inside when it opens, keeps it there, closes on Escape, and returns focus to the control that opened it.
- Targets are 44px on a phone, on the element itself ([actions](../standards/actions.md)), and adjacent targets keep at least 8px between them.
- Nothing is reachable only by hover. A hidden action that appears on hover also appears on focus, and is always visible on touch.
- If a control is disabled, the reason is visible beside it; a disabled button with no explanation is a dead end.

## Zoom, reflow and the phone

- At 390px the document is exactly as wide as the viewport (`document.documentElement.scrollWidth` equals the width). Anything wider makes the phone zoom the whole page out. The usual cause is a flex or grid child holding a long word, a table or a code block without `min-w-0`.
- The page works at 320px wide and at 200% browser zoom without sideways scrolling, except inside a component that is meant to scroll (a wide table in its own `overflow-x-auto` wrapper).
- Type is set in `rem`, so the reader's own font-size setting still applies.

## Motion and time

- `prefers-reduced-motion: reduce` makes everything visible, still and instant ([motion](motion.md)).
- Nothing flashes more than three times a second. Nothing moves on its own for more than five seconds without a way to pause it; a marquee pauses on hover and focus.
- Content never depends on a script to appear. If a reveal's script fails, the content is already visible: hide it for the animation only under a class the script itself sets.

## Check

- Every text and control color passes 4.5:1 or 3:1, by calculation, on each surface it sits on, including `bg-muted`, `bg-foreground` and any photograph.
- In a greyscale screenshot, every status, error, trend, chart series and button rank can still be told apart.
- Links in running text are underlined; no link reads "click here", "learn more" or "read more" alone.
- Heading levels run in order with no skips, one `h1` per page; a skip link reaches `<main>`.
- Tabbing through the page reaches every control in reading order with a visible outline; dialogs trap and return focus.
- At 390px the page is exactly 390px wide; at 320px and at 200% zoom nothing scrolls sideways outside a deliberate scroller.
- Under reduced motion every state still shows and nothing moves; with scripts off, all content is visible.
