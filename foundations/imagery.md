# Imagery

How a picture is framed once it is on the page: its shape, its edge, its corners, and how a product visual holds up from desktop to phone. Where a picture comes from — what to draw, when a raster is allowed — is the order below; where stand-ins come from is [stand-in-content.md](../reference/stand-in-content.md). The one thing to get right here: the frame is fixed by the layout, and any image that later replaces the one there now still looks placed.

**Reach for this when:** putting a photograph, avatar, thumbnail or product window into a block, a light image is dissolving into a light background, a card grid goes ragged because its images differ in shape, corners look mismatched between an image and its card, a hero mock becomes unreadable on a phone.

## The thinking

The order of preference is the spine of every imagery decision: draw it in markup first, then inline SVG, then a generated raster for photograph-class subjects only, then avatars for small people shots, and text wordmarks for logo strips. The higher a visual sits in that order, the less framing it needs — a drawn window already shares the page's tokens, radius and hairlines. A raster is a foreign object: it arrives with its own colors, edge and proportions, and framing is what makes it look intended.

The other constant is that every raster will be replaced. The photograph in the block today will be replaced by one with a different crop, brightness and subject. So the layout owns the frame — ratio, radius, edge — and the image only fills it.

## What goes in the frame

| Need | Treatment | Framing notes |
|---|---|---|
| Anything a software product shows: dashboard, inbox, terminal, invoice, chart | Drawn in markup with token utilities, SVG for chart paths | A window: `bg-card`, `border-border-strong`, the page's radius and its one shadow recipe |
| Brand mark, icons, rules, patterns | Inline SVG | See iconography.md |
| People, places, food, objects, a painted or textured backdrop | Raster | Aspect box, inset edge, page radius — below |
| Small people shots in testimonials and bylines | Avatar | `rounded-full`, one size per context, same inset edge |
| "Trusted by" strips | Invented wordmarks set as text | No image at all; `text-muted-foreground/80`, to `text-foreground` on hover |

A careless screenshot pasted in as a product visual is not the answer: it blurs when scaled, ignores the palette and cannot be edited. For a template, or a product that does not exist yet, draw it. For a real, reachable product, a real capture is honest and often better, on three conditions: it is taken at twice the displayed size and never upscaled, it is cropped to the part that makes the point and not the whole window, and it sits in the page's own frame (the page radius and the inset edge below). Either way, no drawn browser bar with traffic lights and a URL pill, and one device frame or none.

## Pictures prove, they do not decorate

- **The deletion test.** Take the picture away. If the block says the same thing, the picture is too weak, too small, or only a mood. Every picture carries a fact: this is the room, this is the dish, this is the screen where it happens.
- **Big or not at all.** A photograph spans at least half the container and stands about 440px tall or more, or runs full-bleed. At thumbnail size it reads as clip art. A true set of four or more may run smaller, each with its own fact.
- **One subject per frame**, cropped tight, its weight and any gaze leaning into the page and toward the text, not off the edge.
- **Vary ratio and size down the page**: 4:5 beside text, 16:9 or 21:9 across, 1:1 in a pair. Three equal frames only for a true set.
- **One visual world.** Every photograph on a page shares its light, color and distance; no frame repeats. A product shot fills its frame. The direction names the grade in a line ("warm late-afternoon light, soft shadows, natural saturation") and every picture is made or chosen to it.
- **One crop per set.** Pictures that play the same role share a ratio, and different roles may differ: listings 4:3, places 4:5, people 3:4, articles 1:1. Decide it in the plan, before any picture exists.
- **Not wall to wall.** Below the hero, photographs lead roughly a quarter to a third of the blocks (more on a photographic or portfolio page), and a picture-led block is followed by one carried by type, rules, color or the product.
- **By subject.** Places, food, objects, craft and events are led by photographs. Software is led by the product, with at most a picture or two for the scene. Pages about words carry one at most.
- **A photograph never stands in for a fact**, and a picture of a person never stands in for a customer or a teammate ([stand-in-content](../reference/stand-in-content.md)).
- **Every promise is pictured.** If the copy names three things the visitor gets, the page does not show one object three times.
- **Filler that pretends to be a picture is a tell**: an empty gradient box, a mood photograph (a skyline at night, a laptop on a desk), hand-coded SVG scenery or mascots past icon size, a sparkline or progress ring with no data behind it, CSS bevels and embossing imitating a material that should have been photographed.
- Captions are facts, set as labels beside or under the picture. No text is baked into a picture.

## When an image generator is available

Use it. If the session can generate images, every photograph-class need in the table above — people, places, food, objects, a painted or textured backdrop, a portrait larger than an avatar — is a raster generated for this page, in its palette relation and at the slot's ratio. A token gradient in place of a scene, a team block held to avatar scale, a direction chosen so that no photograph is needed: those are for sessions with no generator, not a way to save the effort when one is there.

- Look before concluding it is missing: tools are often deferred, so search the session's tools before saying no generator is connected. If there is none, do not ask for one and do not stall — fall to the next rung of [stand-in-content.md](../reference/stand-in-content.md).
- It does not reorder anything. Product UI is still drawn in markup, marks and icons are still inline SVG, logo strips are still text. The generator fills the raster rows, and only those.
- Ask for the grade the direction names; where it names none, bright natural daylight, true color and crisp focus. Keep a set coherent with one consistent prompt tail (time of day, lens, treatment), not a filter. No video unless it is asked for by name.
- A subject that must stand in front of type or another layer is a second picture with its background removed by a real tool, never a shape clipped around it ([hero](../standards/hero.md)).
- A generated picture never stands in for interface, an icon, a logo or a diagram of data. Those are drawn.
- Generate at the slot's ratio and for the surface it will sit on — a picture made for a dark band is not reused on a light one.

## Shape

- Give every raster slot an explicit ratio and let the image cover it: `aspect-[3/2] w-full object-cover`. Use a small set of ratios — 16:9 for hero bands and card images, 3:2 editorial, 1:1 avatars and tiles, 21:9 for a full-bleed stage — so the default image fills its slot uncropped.
- One ratio per grid. A row of cards whose images differ in height reads as broken even when everything else aligns.
- Keep `width` and `height` attributes on the `<img>` so the page does not jump while it loads; the ratio class still governs the rendered shape.
- Think about what `object-cover` will cut. For portraits, `object-top` keeps faces when someone uploads a taller photo than the slot.
- Text over a photograph goes on the picture's calmest area first, clear of the subject, the horizon and the brightest patch. Then it gets a guaranteed backdrop, because the next photo may be bright where this one is dark: a scrim on the text's side only (`bg-linear-to-t from-foreground/90 to-transparent` under text at the bottom, or the same from the side the text sits on), a flat `bg-foreground/60` scrim, or a solid caption plate, with `text-background`. Measure contrast at the worst spot under the text, not on a lucky dark patch. Never centered light type over a busy frame.
- Do not tint, desaturate or grade a photograph toward the palette as a way of making it fit; photographs stay bright and true. The exception is a design that declares one treatment for every picture as part of its identity (black and white, a duotone). Then every image gets it, treated and untreated pictures never mix, and frames are chosen with enough tonal range to survive it.
- Set `object-position` per image where the subject is off-center, and use `<picture>` to give a phone its own crop when the desktop crop would lose the subject.

## Edge

A light photograph on `bg-background` or `bg-card` loses its boundary wherever the picture is as pale as the page — a white studio backdrop, a bright sky. The fix is a faint edge, and the right tool is an inset outline, not a border:

```html
<img src="/images/studio.jpg" alt="" width="1200" height="800"
     class="aspect-[3/2] w-full rounded-xl object-cover outline-1 -outline-offset-1 outline-foreground/10">
```

- A border adds to the picture's box, which shifts alignment with neighbors, and draws a hard ring around dark images that never needed one. An outline pulled inward by its own width is painted over the image's outermost pixels: translucent `foreground` darkens a pale edge just enough and nearly vanishes against a dark one. It follows the radius and takes no space.
- Strength is `outline-foreground/5` to `outline-foreground/10` (`outline-border` is the same thing where the `border` token is already low-alpha ink; a site picks one and uses it on every picture and avatar). Because `foreground` is the token, the same class is correct on a dark design, where it becomes a faint light edge that lifts a dark image off a dark background. On a `bg-foreground` band use `outline-background/10`.
- Avatars get the same treatment at `rounded-full`; a pale face against a pale card otherwise bleeds into it.
- Drawn windows do not use this. They are page surfaces and take the real thing: `border border-border-strong` plus the page's shadow recipe.

## Corners

- The page has one radius per level — cards, windows and framed images at the same level share it. An image does not introduce a new one.
- An image that fills the top of a card is clipped by the card (`overflow-hidden` on the card, no radius on the image). An image inset within a padded card takes a smaller radius than the card: roughly the card's radius minus the padding, never less than a visible 4–6px. Equal radii on nested corners look pinched.
- A full-bleed stage has square corners; the viewport is its frame.

## Product visuals across sizes

- A drawn window reads as an object in a room: a frame, plausible content in the `foreground` / `muted-foreground` / `muted-foreground/80` tiers, and one overlapping element — a toast, a terminal, a floating card — breaking its edge.
- Align it to the text column: top edge to the headline's cap height or the group's baseline, not floating at an arbitrary offset.
- On a phone, crop; do not shrink. A three-pane console scaled to 390px is a gray texture. Show one pane, or let the window run off the right edge of the container under `overflow-hidden`, at a type size that is still legible. The hero must still demonstrate the product at 390px.
- An ellipsis inside a mock is a bug, not realism. Size the columns so the sample data fits.
- Show the product whole once, then in parts. One full window early (often two panes: a list and its detail), and after that real fragments at true size: one table, one card, one control, each making one point. A fragment is either clear of its frame by at least 24px or decisively cut by it; a sliver of a few pixels reads as a mistake. A fade over a cut edge covers the last 64px or so and never the point being made.
- One believable fictional account runs through every product visual on the page: the same company, people and figures. Every label and number is a plausible product word, the numbers agree with each other, and one accent appears per fragment.
- A drawn mock is one picture to assistive technology: `role="img"` with an `aria-label` saying what it shows, `pointer-events-none`, and no focusable fake controls.
- If a mock plays, it is three to five steps of a few seconds each, each ending on a complete frame that holds for at least a second, running only while visible, with a pause control when it loops, and a designed still under reduced motion. A sample is labeled as a sample; a demo never fakes speed or results.

## In practice

- The ratio, radius and outline live on the `<img>` element itself, not baked into the file, so they survive when the picture is swapped.
- `alt` describes the picture when it carries meaning. When visible text beside it already names the subject — a testimonial's name next to its avatar, a team card's caption — the image is `alt=""` so a screen reader does not hear the name twice. Decorative backdrops are always `alt=""`.
- `loading="lazy"` below the fold, `fetchpriority="high"` on the hero image. Keep rasters inside a column to about 1600px wide (twice their displayed width) at quality 80, a handful per page; a hero or full-bleed photograph needs about 2400px on its long side to stay sharp on a wide screen. Serve sizes with `srcset` and a `sizes` that matches the layout, modern formats with a JPEG fallback ([performance.md](performance.md)). Avatar hosts, their URL forms and id ranges are in [stand-in-content.md](../reference/stand-in-content.md).
- A gallery or team grid must hold its shape at one item more or fewer; the fixed ratio is what makes that true.
- A collage or irregular gallery is a CSS grid with every box reserved before its picture loads, edges sitting on the page's column lines, and DOM order following the story's order. Arrangements to choose from: one full bleed, a pair, a trio with one large, a strip, a tall beside two small, a wall. It keeps its shape with a picture missing, and captions are reachable on touch and by focus, not on hover alone.
- No inset outline on artwork with a transparent background; the edge is for rectangles of pixels.
- A slot always shows something. No visible placeholder labels or ratio notes ship.
- With an image generator available, photograph-class slots ship with a picture generated for the page (above). With none, choose a direction that needs no photographs. Either way, a gray placeholder in a nice frame is still a placeholder.

## Check

- Every raster sits in a fixed-ratio box; images in the same grid are the same height.
- Each picture file exists, is a real image, and its own proportions match its slot's ratio closely enough that nothing important is cropped; pictures in one set share one ratio and one grade.
- A pale image on a pale surface has a visible but barely-there edge, and that edge is an inset outline in a token color, not a border.
- Image corners match the page's radius at their level; nested corners are smaller inside than outside.
- The product visual is markup (or, for a real product, a capture at twice its displayed size in the page's frame), sharp at 2x, with no truncated text, and it is legible at 390px.
- Removing any picture in your head loses a fact; no two neighboring blocks both lead with photographs; no photograph is shown at thumbnail size alone.
- Text over a photograph sits on a calm area with a scrim or plate and passes 4.5:1 at its worst spot; the subject is uncovered at 1440 and at 390.
- Every product visual shows the same fictional account, and their numbers agree.
- Avatars beside a printed name have empty `alt`; no `<img>` lacks `width`, `height` and `alt`.
- No photograph has been tinted or desaturated to match the palette, unless the design declares one treatment and every picture carries it.
- Where the session had an image generator, every photograph-class slot holds a picture generated for this page — not a placeholder, a gradient standing in for a scene, or a block reshaped to avoid one.
