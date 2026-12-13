# Backgrounds

What sits behind the content: the grounds a page moves between, and the gradients, glows, patterns and textures a design may put on them. The one thing to get right: a background has a job (to mark a chapter, to show light or material, to carry the brand) or it is flat.

**Reach for this when:** deciding how many band colors a page has, a section needs presence, a brief names a gradient, a glow or a texture, a page "feels flat", a hero wants a backdrop, text has to sit on something that is not a plain fill.

## The thinking

A flat ground with good type on it is never the problem. Pages feel flat because nothing on them has weight ([composition](composition.md)), and a gradient under a thin block is still a thin block. So the background is the last thing reached for, not the first.

When a background does carry something, it works the way light and material work: it has a source, it is consistent across the page, and it stays behind. The moment a visitor is looking at the background, it has stopped being one.

## Three grounds

A page moves between at most three: the main ground (`bg-background`), the alternate (`bg-muted`), and one flipped or deep ground (`bg-foreground`, or the design's own named field color).

- Grounds change at a block's edge, edge to edge, never partway through a block.
- The change is one of the ways a page marks its chapters; spend it where the story turns, not on every other block by rote.
- At most two blocks on a page get a special ground (a picture, a gradient, a pattern), and only one of them is loud.

Ways to give a band presence, lightest first: more space, a change of ground, a hairline or a full-bleed rule, a large type moment, a picture, and only then an effect.

## Gradients

Use a gradient when it is doing one of three jobs. Otherwise the fill is flat.

| Job | Example |
|---|---|
| Light or material | a soft falloff across a surface, a lit studio sweep behind a product, a sheen on a physical-looking control |
| Data | a heat scale, an area chart's fade to the baseline |
| A brand asset | the brand actually owns a gradient, and the brief says so |

- Keep the hues close: within about 30° of each other, or one hue moving in lightness. Two unrelated hues in a two-stop linear fill is the generated look.
- Interpolate in a perceptual space so the middle does not go gray: `bg-linear-to-b/oklab`, or `linear-gradient(in oklch, …)`.
- No more than three stops. Large soft gradients band on many screens; a faint grain over them hides it ([decoration](decoration.md)).
- Not on text. Gradient-filled headlines are among the surest generated tells. Not on buttons, unless it is the lit-edge material recipe of a design that means it.

## Light has a source

A glow reads as light when it comes from one place: a corner, the lower edge, behind the product. It comes from the design's own color at low strength and never brightens the area directly behind text.

Shapes that work, as a vocabulary: a studio sweep (a broad vertical falloff, lighter at the top), a corner glow, a spotlight on the floor under an object, a horizon rising from the bottom edge, a soft haze of one hue. Use one on a page, static, on the hero or the close.

Evenly scattered blurred blobs, an aurora or mesh wash, and a radial spotlight centered behind the headline are the most recognized generated backdrops. They belong only where the brief names them.

Effects follow the subject. Glows, shader fields and a dark stage belong to things made of light: software, games, audio, film. A cafe, a bakery, a salon or a local shop is a place in daylight, and gets photographs on flat grounds.

## Patterns and texture

- A pattern is low in contrast and built from one element: a dot, a line, a cross, or the brand's own mark repeated. It sits behind nothing that is read: no body copy, forms, tables or product UI over a pattern.
- A grid or dot field means "measured space". It suits a canvas, a map or a drawing tool, and is decoration on a page with nothing to measure.
- Fade a pattern out toward the content with a mask rather than letting it run under the text.
- Texture (grain, halftone, paper) belongs to designs whose lineage is print or film. Recipes and budgets are in [decoration](decoration.md).

## Text on a background

Anything read on a non-flat ground is measured at its worst spot, not its average ([accessibility](accessibility.md)). If the worst spot fails, the answer is a calmer area, a scrim on the text's side, or a solid plate, in that order.

On a colored field, secondary text is a tint of the field's own hue, not gray: `text-muted-foreground` on a saturated band goes muddy. A button on a colored band is never the band's own color.

## Check

- The page uses at most three grounds, each changing at a block's edge, and at most two special ones.
- Every gradient can be named as light, data or a brand asset; no headline or body text is gradient-filled.
- A glow has one source and is not centered behind the text; nothing in the background moves.
- No pattern or texture sits under body copy, a form, a table or product UI.
- Text over any non-flat ground passes contrast at its worst spot.
- With every background effect switched off in dev tools, the page's hierarchy and grouping are unchanged.
