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

A screenshot pasted in as a product visual is never the answer: it blurs when scaled, ignores the palette and cannot be edited. If the block needs to show the product, draw it.

## Whose pictures

The project's own suitable pictures come first: the owner's photographs, files already in the project. A real business's own people, rooms, dishes and products are shown only in pictures it supplied. A stock or generated picture standing in for them is invented evidence, however good it looks. Without them, choose a composition that works without the picture (type, the real facts, drawn product UI) rather than shipping an empty frame.

## When an image generator is available and allowed

A generator is never required, and it is used only when the user or the project has said to (some hosts pay per image). When it is, use it for photograph-class slots that aren't the business's own people, place or products. With one allowed, every other photograph-class need in the table above — people, places, food, objects, a painted or textured backdrop, a portrait larger than an avatar — is a raster generated for this page, in its palette relation and at the slot's ratio. A token gradient in place of a scene, a team block held to avatar scale, a direction chosen so that no photograph is needed: those are for sessions without one, not a way to save the effort when one is there.

- If the user or project said to use one, look before concluding it is missing: tools are often deferred, so search the session's tools. If there is none, or nobody said to use one, do not stall — fall to the next rung of [stand-in-content.md](../reference/stand-in-content.md).
- It does not reorder anything. Product UI is still drawn in markup, marks and icons are still inline SVG, logo strips are still text. The generator fills the raster rows, and only those.
- Ask for bright natural daylight, true colour and crisp focus, and keep a set coherent with one consistent prompt tail (time of day, lens, treatment), not a filter. No video unless it is asked for by name.
- Generate at the slot's ratio and for the surface it will sit on — a picture made for a dark band is not reused on a light one.

## Shape

- Give every raster slot an explicit ratio and let the image cover it: `aspect-[3/2] w-full object-cover`. Use a small set of ratios — 16:9 for hero bands and card images, 3:2 editorial, 1:1 avatars and tiles, 21:9 for a full-bleed stage — so the default image fills its slot uncropped.
- One ratio per grid. A row of cards whose images differ in height reads as broken even when everything else aligns.
- Keep `width` and `height` attributes on the `<img>` so the page does not jump while it loads; the ratio class still governs the rendered shape.
- Think about what `object-cover` will cut. For portraits, `object-top` keeps faces when someone uploads a taller photo than the slot.
- Text over a photograph needs a guaranteed backdrop, because the next photo may be bright where this one is dark: a `bg-foreground/60` scrim or a solid caption bar, with `text-background`. Do not tint, desaturate or grade the photograph itself toward the palette; photographs stay bright and true.

## Edge

A light photograph on `bg-background` or `bg-card` loses its boundary wherever the picture is as pale as the page — a white studio backdrop, a bright sky. The fix is a faint edge, and the right tool is an inset outline, not a border:

```html
<img src="/images/studio.jpg" alt="" width="1200" height="800"
     class="aspect-[3/2] w-full rounded-xl object-cover outline-1 -outline-offset-1 outline-foreground/10">
```

- A border adds to the picture's box, which shifts alignment with neighbors, and draws a hard ring around dark images that never needed one. An outline pulled inward by its own width is painted over the image's outermost pixels: translucent `foreground` darkens a pale edge just enough and nearly vanishes against a dark one. It follows the radius and takes no space.
- Strength is `outline-foreground/5` to `outline-foreground/10`. Because `foreground` is the token, the same class is correct on a dark design, where it becomes a faint light edge that lifts a dark image off a dark background. On a `bg-foreground` band use `outline-background/10`.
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

## In practice

- The ratio, radius and outline live on the `<img>` element itself, not baked into the file, so they survive when the picture is swapped.
- `alt` describes the picture when it carries meaning. When visible text beside it already names the subject — a testimonial's name next to its avatar, a team card's caption — the image is `alt=""` so a screen reader does not hear the name twice. Decorative backdrops are always `alt=""`.
- `loading="lazy"` below the fold, `fetchpriority="high"` on the hero image. Keep rasters to about 1600px wide as JPEG at quality 80, a handful per page, around 1.5MB in total. Avatar hosts, their URL forms and id ranges are in [stand-in-content.md](../reference/stand-in-content.md).
- A gallery or team grid must hold its shape at one item more or fewer; the fixed ratio is what makes that true.
- With an image generator allowed, photograph-class slots ship with a picture generated for the page (above). With none, choose a direction that needs no photographs. Either way, a gray placeholder in a nice frame is still a placeholder, and so is an empty labelled frame waiting for a photograph: compose without it until the photograph arrives.

## Check

- Every raster sits in a fixed-ratio box; images in the same grid are the same height.
- A pale image on a pale surface has a visible but barely-there edge, and that edge is an inset outline in a token color, not a border.
- Image corners match the page's radius at their level; nested corners are smaller inside than outside.
- The product visual is markup, sharp at 2x, in the page's tokens, with no truncated text, and it is legible at 390px.
- Avatars beside a printed name have empty `alt`; no `<img>` lacks `width`, `height` and `alt`.
- No photograph has been tinted or desaturated to match the palette.
- No stock or generated picture stands for a real business's own people, place or products.
- No first screen opens on an empty or placeholder frame.
- Where an image generator was allowed, every other photograph-class slot holds a picture generated for this page — not a placeholder, a gradient standing in for a scene, or a block reshaped to avoid one.
