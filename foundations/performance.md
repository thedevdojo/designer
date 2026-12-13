# Performance

The part of speed that is a design decision: how heavy the pictures are, whether the page jumps while it loads, how fast it answers a press. The one thing to get right: nothing moves after it has appeared. A layout that shifts as fonts and images arrive looks broken however good the finished frame is.

**Reach for this when:** adding an image, a video, a web font, an embed or anything that loads late, a hero picture, a page that jumps while loading, a control that feels slow.

## The thinking

A visitor's first impression of a design is its loading. A hero that paints as a gray box, a headline that reflows when the font lands, a button that moves just as a thumb reaches it: each is a visible defect that no screenshot shows. Most are prevented by telling the browser sizes in advance and loading in the right order.

## Reserve every box

- Every `<img>` and `<video>` has `width` and `height` attributes (or a fixed `aspect-*` on its frame), so its space is held before the file arrives.
- Embeds, ads, maps and anything injected by script sit in a box with a set size or ratio.
- Content that arrives later (a banner, a cookie notice) overlays or is given its space up front; it never pushes the page down.
- A skeleton has the final size of what replaces it ([states](../standards/states.md)).

## Images

- Serve the size that is shown. `srcset` with width descriptors and a `sizes` that matches the layout (`50vw` for a half-width picture, `100vw` for a full bleed); `<picture>` when a phone needs a different crop, not just a smaller file.
- Modern formats first (AVIF or WebP) with a JPEG fallback.
- A full-bleed or hero photograph needs about 2400px on its long side to stay sharp on a wide screen; a picture inside a column needs about twice its displayed width. Avatars and thumbnails are requested at twice their size and no more.
- The largest picture in the first screen is never lazy: `fetchpriority="high"`, no `loading="lazy"`. Everything below the fold is `loading="lazy"` with `decoding="async"`.
- A handful of rasters per page. A background video is a few megabytes at most, `muted playsinline` with a `poster`, and is not the first thing the page waits for.

## Fonts

- Two families, only the weights and styles used, as variable files where the face offers one.
- `font-display: swap`, and preload the one or two files the first screen needs.
- Give the fallback matching metrics (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` in the fallback's `@font-face`) so the swap does not reflow the headline. See [type](type.md).

## Answering quickly

- A press is acknowledged in the same frame: the pressed state is CSS, not something that waits on a script.
- Animate `transform` and `opacity`; leave layout properties alone ([motion](motion.md)).
- Heavy effects cost on every scroll frame: large `backdrop-filter` areas, big blurred shadows, fixed backgrounds, many stacked filters. Budget them like any other decoration.
- `content-visibility: auto` on long below-the-fold sections lets the browser skip them until needed.

## The numbers to hold

| Measure | What it is | Good |
|---|---|---|
| Largest contentful paint | when the first screen's main element appears | under 2.5s |
| Cumulative layout shift | how much the page moves while loading | under 0.1 |
| Interaction to next paint | how long a press takes to show | under 200ms |

## Check

- Reloading with the network throttled, nothing on the page changes position after it first appears.
- Every `<img>` has `width` and `height` or sits in a fixed-ratio frame.
- The first screen's main picture has `fetchpriority="high"` and no `loading="lazy"`; pictures below the fold are lazy.
- The headline does not visibly reflow when the web font arrives.
- No picture is served at more than about twice the size it is shown.
