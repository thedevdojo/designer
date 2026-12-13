# Viewport checks

The widths and conditions to look at before calling a page done, what counts as broken at each, and the fixes that only hide the problem. A lookup for the verify step; the rules themselves are in [layout](../foundations/layout.md) and [accessibility](../foundations/accessibility.md).

## Widths

| Width | Why it is on the list |
|---|---|
| 320 | the narrowest phone, and what 1280 becomes at 400% zoom |
| 390 | the common phone |
| 639 and 640 | either side of `sm` |
| 767 and 768 | either side of `md`; a portrait tablet |
| 820 | a tablet between breakpoints, where layouts are least designed |
| 1023 and 1024 | either side of `lg`; a landscape tablet and small laptop |
| 1280 | a small laptop; also check it 800 tall, for the hero |
| 1440 | the common desktop |
| 1920 | a wide desktop: the 1440 layout with wider margins, nothing stretched |
| 844 × 390 | a phone on its side: sticky bars eat the height |

One pixel either side of each breakpoint is where two layouts disagree: a nav that has neither its links nor its menu button, a grid with one orphan column.

## Conditions

- Keyboard only, from page load.
- 200% zoom, and a larger default font size.
- Reduced motion on.
- JavaScript off: all content is visible.
- Grayscale.
- Images blocked or slow: boxes hold their shape.
- A dark system setting, if the site has two themes; forced colors.
- Every interactive state: hover, focus, pressed, open, error, empty, loading.

## The one measurement

Sideways scroll is the most common break and is easy to miss by eye:

```js
document.documentElement.scrollWidth - document.documentElement.clientWidth // must be 0
```

To find the culprit, list the elements whose right edge passes the viewport:

```js
[...document.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > innerWidth + 1)
```

## Broken, at any width

- The page scrolls sideways.
- Text is clipped, overlaps something, or runs under another element.
- A control is under 24px, or under 44px on a touch layout.
- A button or nav label wraps to two lines.
- A heading breaks in the middle of a word, or leaves one word alone on a line.
- Content present at 1440 is missing at 390 (navigation folded into a menu aside).
- A sticky bar covers the focused element or an anchored heading.
- Body text is under 16px on a phone.
- A picture is distorted, or its subject is cropped out.

## Awkward, and worth fixing

- Three cramped columns between 640 and 1023 that should be two.
- A text block squeezed to a few words per line beside a visual.
- A line of body text past about 75 characters on a wide screen.
- A lone card on the last row of a set you wrote yourself.
- A hero that does not fit 1280×800, or leaves a dead band at 1440×900.
- A grid whose column count jumps at 1920, or type sized in `vw` with no ceiling.

## Fixes that hide instead of repair

- `overflow-x: hidden` on the root. It hides the symptom, can break `position: sticky`, and the content is still cut off. Find the element that is too wide. If a guard is wanted as well, it is `overflow-x: clip`.
- `display: none` on content at a width where it did not fit.
- Shrinking text below its floor until the row fits.
- `zoom` or a `scale()` on a whole section.
- A fixed height on a box whose text grew.
- A fade over text that is being cut off.

## The usual one-line causes

- `w-screen` or `100vw` (it includes the scrollbar): use `w-full`.
- A flex or grid child with no `min-w-0`, holding a long word, a URL or a `<pre>`.
- An arbitrary grid template written with bare `fr` and an image inside: use `minmax(0,1fr)`.
- A fixed width on something that should have had a `max-w-*`.
- A negative margin or a translated decoration reaching past the viewport: clip it on its own section.
- A display heading with one long word: `wrap-break-word`, and a smaller floor on its `clamp()`.
