# Accessibility

What a page owes the people who use it without a mouse, without sharp eyesight, at four times the zoom, or with motion switched off. Other files carry pieces of this where they belong (contrast in color.md, the focus ring in interaction.md, alt text in imagery.md); this file gathers the rest and sets the floors. The one thing to get right: a floor here is not a taste call. A design may be loud or quiet, sharp or soft, and still has to clear every line of this file.

**Reach for this when:** starting any page, adding a control, a dialog, a menu or anything that moves by itself, choosing a border or icon color, a review is about to say "looks fine", a design removes an outline, an underline or a label because it is cleaner without.

## The thinking

Accessible and well made are the same job seen from two sides. A page whose buttons rank in grayscale has real hierarchy. A page that reflows at 320px was built from content and not from one screenshot. A control with a name, a visible ring and a state the browser knows about is a control whose markup tells the truth. Nearly every rule below also removes a visible defect for everyone else.

The second idea is that a tool finds only part of it. An automated checker catches a missing `alt` and a failing text pair. It does not catch a focus ring hidden under a sticky header, an input whose edge has vanished, text over a photograph, or a tab order that jumps. Those are found by using the page: once with the keyboard alone, once at 200% zoom, once at 320px, once in grayscale, once with reduced motion.

## Native first

- Anything that goes somewhere is `<a href>`. Anything that acts is `<button>`. Never a clickable `<div>` or `<span>`. A "button" that navigates is a link styled as a button; a "link" that acts is a button styled as a link.
- No ARIA is better than wrong ARIA. A role is a promise of the whole keyboard model: `role="menu"` on site navigation promises arrow keys it will not deliver, and `aria-selected` belongs only to a `role="tab"` inside a `tablist`. Tabs that are really links to pages use `aria-current="page"`.
- One `<main id="main">`, with `<header>`, `<nav>` and `<footer>` around it. Two navs on a page get distinguishing names (`aria-label="Primary"`, `aria-label="Footer"`).
- One `h1`. Heading levels step one at a time and are chosen for structure; size comes from classes. `<html lang>` matches the language of the copy, which also drives hyphenation.
- When a header precedes the content, the first focusable element is a skip link, out of the layout until it takes focus:

```html
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-foreground">Skip to content</a>
```

## Contrast, by which rule applies

| What | Floor | Notes |
|---|---|---|
| Text under 24px (under about 18.66px when bold) | 4.5:1 | includes captions, dates, the legal line, help text |
| Large text: 24px and up, or about 18.66px bold and up | 3:1 | when unsure, treat it as small |
| The edge that identifies a control: an input's border, a checkbox box, a switch's off track, an outlined button | 3:1 against what it sits on | unless the control's fill itself differs from the surround by 3:1 |
| Icons that carry meaning alone, check and dash marks, chart marks, the focus ring | 3:1 | the ring against every color its perimeter crosses |
| Decorative icons, dividers, disabled controls, logos | exempt | |

- Measure what renders, on what it renders on: the nearest ancestor that paints a background, with opacity modifiers and `color-mix()` resolved. `text-foreground/78` is a different color over `bg-muted` than over `bg-background`.
- The usual failures, checked first: placeholder text, input borders, close icons, link color inside running text, text on a pale button fill, secondary text on `bg-muted`, anything on a photograph or a gradient (measure the worst spot under the text, not the average).
- A translucent surface, the scrolled header above all, passes over the lightest and the darkest band that can scroll behind it.
- The ratio misjudges dark themes and saturated fills. Where a pair passes and still looks weak, check APCA as a second opinion: body text Lc 75 at least, 90 preferred.
- **The grayscale test.** With `filter: grayscale(1)` on `body`, the button ranks still rank, the current nav item is still findable, every status still reads and every card is still distinguishable from its ground. Color is never the only cue: status, errors, selection, links in running text and chart series each carry a word, an icon, an underline or a shape as well.

## Keyboard and focus

- Every pointer path has a keyboard path. Tab reaches every control in visual order; Enter and Space activate; nothing traps.
- DOM order is visual order at every breakpoint. No `order-*`, `flex-row-reverse` or grid placement that moves content out of its source sequence; the keyboard and a screen reader follow the source.
- The ring is styled on `:focus-visible`, once, globally. Never `outline: none` without a visible replacement. Under `forced-colors: active` it keeps the system colors.
- Focus never lands under sticky chrome. `html { scroll-padding-block-start: <header height plus a little> }` keeps tabbed-to elements and anchored headings clear of a fixed header; add `scroll-padding-block-end` for a fixed bottom bar. Use this or per-heading `scroll-margin-top`, not both for the same header: they add up.
- Escape closes the most recently opened layer: tooltip, then menu, then dialog. Closing returns focus to whatever opened it.
- A composite control (a real tab list, a menu, a radio group) is one Tab stop with arrow keys inside. No positive `tabindex`; fix the order in the markup.
- A box that scrolls and holds no focusable child (a wide table, a `<pre>`) gets `tabindex="0"`, `role="region"` and an accessible name, so a keyboard can scroll it.
- Decorative layers do not eat clicks: every scrim, glow, grain overlay or full-bleed pseudo-element painted over content takes `pointer-events-none`.

## Names

- An icon-only control is named for its action with `aria-label` ("Close dialog", not "X"); the SVG inside is `aria-hidden`.
- Visible label text appears in the accessible name. A button reading "Send" with `aria-label="Submit message"` breaks voice control, and an `aria-label` on a link whose content is already the wordmark as text replaces a good name with a worse one.
- Headings, links and buttons each make sense read alone as a list, which is how assistive technology offers them.
- Never `aria-hidden` on or above something focusable. Every `aria-describedby` and `aria-labelledby` points at an id that exists.
- Alt text by purpose: decorative or redundant, `alt=""` (present and empty); informative, the meaning the picture adds; functional (the image is the link), the destination; a chart, a short summary with the data nearby. A missing `alt` is worse than an empty one, because the filename gets read.
- A drawn product mock is one picture to assistive technology: `role="img"` with an `aria-label` saying what it shows, so a screen reader does not walk a hundred fake controls.

## Targets

44px is the touch standard this skill uses everywhere. The hard floor for any pointer target is 24×24 CSS px, and a smaller one passes only if a 24px circle centered on it touches no other target. Adjacent touch targets keep at least 8px between them. Whatever looks clickable is clickable across its whole visible extent. Dragging always has a click or tap alternative.

## Zoom, reflow and preferences

- The page reflows at 320px wide with no sideways scroll (which is also 1280px at 400% zoom) and survives 200% zoom and a larger reader font size. Only content that is two-dimensional by nature (a table, code, a map) scrolls inside its own box.
- Containers grow with their text: no fixed `h-*` on a box that holds words, and no `overflow-hidden` that clips them when spacing is increased.
- The viewport meta never carries `maximum-scale=1` or `user-scalable=no`.
- No weight under 400 at body sizes. Long text is left-aligned, never justified. All caps is for labels of a few words.
- `prefers-reduced-motion`: movement goes, meaning stays. See [motion.md](motion.md).
- `prefers-reduced-transparency`: the glass header goes solid. `prefers-contrast: more` may widen the token steps. `forced-colors`: borders and outlines survive, and a surface edged only by a shadow keeps a transparent 1px border underneath, because that mode removes every `box-shadow`.

## Things that move or wait

- Nothing flashes more than three times a second.
- Anything that moves, scrolls or auto-advances for more than five seconds (a marquee, a looping video, a carousel) has a visible pause control, and stops on keyboard focus. Pausing on hover alone does not count: keyboard and touch have no hover.
- Never autoplay with sound.
- What appears on hover or focus (a tooltip, a hover card) can be dismissed with Escape, can itself be hovered, stays until dismissed, and never holds essential information or the only copy of a control.
- A change the visitor did not cause by moving focus is announced without moving focus: `role="status"` for a confirmation or a count, `role="alert"` for an error that is tied to no field, `aria-busy` on a region while it loads. Focus never moves to a toast.

## Dialogs and overlays

Prefer `<dialog>` opened with `showModal()` and the popover API: the page behind goes inert, Escape works, and no `z-index` is needed. A hand-built overlay needs `role="dialog"`, `aria-modal="true"`, a name through `aria-labelledby`, and `inert` on everything behind it. On open, focus goes to the first focusable element (the least destructive action in a destructive confirmation); on close, back to the trigger. The full pattern is in [overlays.md](../standards/overlays.md).

## Check

- Tabbing from page load reaches "Skip to content" first, then every control in reading order, each with a visible ring that is never under the header.
- With the pointer set aside, every menu, sheet, tab set, dialog and form can be completed, and Escape closes each layer and returns focus.
- In grayscale every button rank, state and status is still readable.
- At 320px wide and at 200% zoom nothing clips, overlaps or scrolls sideways; the viewport meta has no `maximum-scale` or `user-scalable`.
- Text reaches 4.5:1 (3:1 when large) and every control edge, meaningful icon and focus ring reaches 3:1, measured as rendered on its real backdrop.
- Every loop longer than five seconds has a visible pause control, and with reduced motion on nothing travels while states still change visibly.
- A search finds no `outline-none` without a `focus-visible` replacement, no clickable `div`, no positive `tabindex`, no `<img>` without `alt`.
