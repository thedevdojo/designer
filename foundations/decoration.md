# Decoration

The finishing techniques a design may choose: edge fades, gradient borders, lit edges, rails, brackets, hatches, grain, progressive blur, cut corners. This is a recipe shelf. The one thing to get right: everything here is off by default. A technique is used when the direction names it, at one level of the hierarchy, and it is the page's flourish or part of its depth recipe, not an extra on top of them.

**Reach for this when:** a direction calls for a specific finish and you need the working CSS, a marquee or scroller needs soft ends, a design's lineage is print, film, blueprint or hardware, a review has to decide whether a decorative layer has a job.

## The thinking

Decoration earns its place when it is part of the idea: grain on a page that borrows from risograph printing, rails on a page built like a technical drawing. Added to a page that "felt plain", the same techniques are how a design becomes a pile of effects, because each one is cheap and none was chosen.

So there is a gate. Before using anything in this file:

1. The direction names it ([choosing-a-direction](../principles/choosing-a-direction.md)).
2. It appears at one level only: page frame, or hero object, or primary control. Not all three.
3. The layout reads the same with it removed.
4. Its values are tokens in `@theme`, not literals scattered through blocks.
5. It is `pointer-events-none` when it overlays anything, and `aria-hidden` when it is an element.

Never stack them. Blur, glow, gradient border, shadow and noise on one component is the generated look in a single element.

## Edge fade

A mask hides alpha, so it works over any background, where a gradient overlay painted in the page color only works over that color.

```css
.fade-x { mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent); }
```

For a marquee's ends, a sideways scroller, or a long mock running off its frame. Not for text that has to be read at the edge.

## Gradient border

On a solid surface, two backgrounds do it:

```css
.rim {
  border: 1px solid transparent;
  background:
    linear-gradient(var(--card), var(--card)) padding-box,
    linear-gradient(135deg,
      color-mix(in oklab, var(--foreground) 34%, transparent),
      color-mix(in oklab, var(--primary) 36%, transparent),
      color-mix(in oklab, var(--foreground) 8%, transparent)) border-box;
}
```

On a translucent or pictured surface the first layer would tint it, so use a masked pseudo-element instead: `::before` with `absolute inset-0`, `border-radius: inherit`, `padding: 1px`, the gradient as background, `mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); mask-composite: exclude;` and `pointer-events: none`.

- 1px. 2px only on a large hero panel.
- Stops run neutral highlight, one accent, neutral fade, most under 40% alpha. No rainbow.
- One level at a time: the primary card, or the selected plan, or the hero panel.
- Static. If the design animates the rim, it runs only on hover or keyboard focus, and it is never the only focus signal.
- Tune light and dark separately; the same alpha rarely works for both.

## Lit edge

Light comes from above, so a raised physical surface has a bright top edge and a darker lower one, over a faint vertical gradient:

```css
.lit { box-shadow: inset 0 1px 0 color-mix(in oklab, white 20%, transparent),
                   inset 0 -1px 0 color-mix(in oklab, black 24%, transparent); }
```

On a dark card the top highlight alone at 5–7% white is often the whole recipe. Pressed reverses it: the element drops 1px and the highlight goes. One material per component, less of it on small controls, never mixed with glass on the same element.

## Rails, corner marks and brackets

- **Rails** are 1px vertical lines on the content container's two edges: `border-x border-border` on the shared container, so rail and content edge are one decision. Page level or major-section level only, one weight and one position down the whole page. On a phone, padding stays between the line and the content.
- **Corner marks** are 4–8px squares centered on real intersections of those lines (`-translate-x-1/2 -translate-y-1/2`), a step stronger than the rail.
- **L brackets** need no markup: eight `linear-gradient(C, C)` background layers, `18px 1px` and `1px 18px` at each corner with `no-repeat`, over the surface color. One bracket size on every frame; frames stay square or barely rounded.

These mean "drawn to measure". A guide should disappear before it competes with a label.

## Hatch, dots, halftone

```css
.hatch { background-image: repeating-linear-gradient(135deg, transparent 0 11px, var(--foreground) 11px 12px); opacity: 0.04; }
.halftone { background-image: radial-gradient(var(--foreground) 1.5px, transparent 1.5px); background-size: 12px 12px; }
```

Large surfaces and plate fills only, at or under about 5% strength where anything sits over them, never under body text. If text gets easier to read with the texture off, lower it.

## Grain

Raw `feTurbulence` at low opacity is a haze nobody sees. A color matrix turns it into discrete specks:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
  <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/>
  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 9 -4"/></filter>
  <rect width="100%" height="100%" filter="url(#n)"/>
</svg>
```

Inline it as a data URI on an `::after` of an `isolate` parent. For white specks on a dark ground, the first three rows become `0 0 0 0 1`.

- Opacity is a token: 0.08 or less page-wide, up to 0.15 scoped to one plate or card, 0.05 or nothing under running text.
- Static, never animated. No image request.
- One texture family per page: grain, or halftone, or scanlines, or a paper wash.
- Contrast is measured on the textured result.

## Progressive blur

A blur that strengthens toward an edge, in place of a hard-edged glass bar. Stack several `absolute inset-0` layers in a `pointer-events-none` box; layer *i* has `backdrop-filter: blur()` doubling from 0.5px (0.5, 1, 2, 4, 8, 16…), each masked to its own band so the bands overlap toward the blurry edge. It needs real content behind it and does nothing over a flat fill. It is heavy to paint: use fewer layers on a phone, and ship a near-solid fallback where `backdrop-filter` is missing.

## Cut corners

```css
.chamfer { --cut: 12px; clip-path: polygon(var(--cut) 0, 100% 0, 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, 0 100%, 0 var(--cut)); }
```

Cuts of 6–10px on controls, 12–18 on cards, 20–32 on large panels, one scale throughout, in mirrored pairs. A border is a wrapper with the same polygon, 1px of padding and the line color as its background. `clip-path` also clips shadows and the focus outline, so the focus ring goes on an unclipped wrapper. Do not mix with pill shapes.

## Glass

Translucent fill, `backdrop-blur` with a little added saturation, and a 1px lit top edge. It needs something real passing behind it, which is why it suits a scrolled header and almost nothing else. Always ship the fallback: with `backdrop-filter` off, or under `prefers-reduced-transparency`, the fill goes near-solid and the text still reads over the busiest band.

## Check

- Each decorative layer can be named in the design's stated direction, and its author can say its job in a clause.
- With each one switched off in dev tools, hierarchy and grouping are unchanged.
- No element carries more than one of blur, glow, gradient border and texture.
- No gradient border, rail or bracket appears at more than one level of the hierarchy in a view.
- No decorative layer intercepts a click or a text selection, and none animates at rest.
- Text over any texture passes contrast measured on the composite, and the page has one texture family at most.
