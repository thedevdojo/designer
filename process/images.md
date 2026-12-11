# Images: the shot list and where each picture comes from

How a design asks for pictures and how each request is filled. The design describes every picture it needs as a *shot*; the host decides how, and whether, to source it. [Imagery](../foundations/imagery.md) covers how a picture is framed once it is on the page, and [stand-in content](../reference/stand-in-content.md) covers faces, names and other fillers. The one thing to get right: a page is finished with whatever sources it has, including none.

**Reach for this when:** a direction calls for a photograph, illustration or texture; choosing between a supplied file, a generator and a stock picture; an image generator is unavailable, not allowed, over budget or has failed; two sites built this week have the same hero photograph.

## The thinking

"A photo of coffee" is not a request anyone can fill well. A hero that needs a wide café interior with a quiet left third for the headline, and a menu block that needs a tight overhead of one cup, are different jobs, and a picture that suits one ruins the other. So the design writes the job down first, the way an art director briefs a photographer, and only then looks for a file.

Where the file comes from is a separate question with a fixed order, because the sources are not equal. The owner's own photographs are true. A generated picture is original and fits the slot, but it is fiction. A licensed stock picture is real but was taken for nobody in particular. And for some subjects — this dentist, this room, this product — only the real thing is honest.

## The shot list

Write one entry per picture, in the direction note or beside it as `.designer/shots.md`. Every field is filled.

| Field | What it holds |
|---|---|
| **Slot** | Where it sits: `hero`, `menu-detail`, `team-1`. |
| **Subject** | What is in it, concretely: "wide café interior, morning, two empty tables near a window". |
| **Purpose** | The belief it supports from the page story: "it is a place to sit". A picture with no purpose is cut. |
| **Aspect** | The slot's ratio at desktop and at 390px if it changes: `21:9 → 4:5`. |
| **Focal position** | Where the subject sits in the frame, so the crop keeps it: "right third", "centre, upper half". |
| **Negative space** | Where type or UI will overlap, and how calm that area must be: "left 40% quiet and darker", or "none". |
| **Treatment** | Light, colour and finish shared by the set: "daylight, true colour, shallow depth, no people facing camera". |
| **Kind** | One of the three below. This decides which sources are allowed. |

**Kind** is the field that matters most:

| Kind | What it is | Allowed sources |
|---|---|---|
| `real` | Stands for something that exists: this business's staff, premises, dishes, products, work; a named person; an actual screenshot | The owner's or project's own files, or files the owner has verified. Nothing else. |
| `illustrative` | Sets a scene without claiming to be the place: "a café", "hands at a keyboard", a landscape | Project assets, a generator, the licensed catalog |
| `decorative` | Texture, backdrop, pattern, abstract form | Drawn in CSS or SVG first; then a generator; then the catalog |

A product capture, a café interior and a paper texture are three different jobs, and the kind says which is which before anyone opens a search box.

## Filling a shot

Work down the list and stop at the first rung that fits the shot. Record the rung used.

1. **User and project assets.** Files supplied with the brief, already in the project, or offered by the host as brand assets. Look before anything else, and prefer a slightly imperfect real photograph to a perfect substitute. Product UI is not a photograph: it is drawn in markup ([imagery](../foundations/imagery.md)).
2. **An image provider, when one is available and allowed.** For an `illustrative` or `decorative` shot that genuinely calls for an original picture, generate it at the slot's aspect, with the set's treatment in every prompt. "Available and allowed" means the host offers a provider, its image settings permit generation, and the budget covers it ([host-interface.md](host-interface.md)); search the session's tools before deciding there is none. A provider is never required, and never used for a `real` shot, a logo, text, or a person presented as real.
3. **A licensed catalog picture.** When an exact existing picture is wanted, generation is unavailable, not allowed or unsuitable, or a generation failed: pick from the catalog (below), with its source, licence and credit recorded and the file copied into the project.
4. **An honest slot, or a composition without the picture.** When nothing fits, either leave an explicit replaceable slot — a fixed-ratio frame in the page's tokens with a short plain label of what belongs there ("Photograph of the dining room, 3:2"), listed in the hand-off — or recompose so the block works with type, colour and drawn detail. Choose the slot when an owner will supply the picture; choose the recomposition when nobody will. While a slot is empty it is not the page's focal point: the direction note names what leads the first screen until the picture arrives, and the layout must read as finished in that state. A large empty frame in the first screen does not: there, give the space to something true that is already to hand — the hours set as a sign, the price list, a drawn map — composed so the photograph can take its place or sit beside it later, and keep the labelled slot for further down the page or the hand-off note.

Rules that hold on every rung:

- **A `real` shot is filled only on rung 1, or it falls to rung 4.** A generated or stock person is never the dentist; a stock dining room is never this restaurant's. An honest illustrative detail (the instrument tray, the street the practice is on, a drawn map) may take the slot if the caption and context do not claim it is the business.
- **Never fabricate identity or proof**: no generated likeness of a real person, no invented press photograph, no picture of a product feature that does not exist.
- **Do not force a picture because one is to hand.** A weak match is worse than rung 4. A larger catalog only helps if the match is strong.
- **One failure, one retry.** If a generation fails, comes back with text, a wrong subject or a defect, retry once with a corrected prompt. Then fall to rung 3, then rung 4. A build never ends waiting on a provider, and never substitutes a gradient or a grey box without saying so.
- **Three jobs, kept apart.** Photographs for slots (this file), a full-page design mockup used to explore a direction, and logo concepts ([marks.md](../reference/marks.md)) are separate uses of a generator with separate settings. Permission or budget for one is not permission for another, and a mockup is never sliced into shipped assets.

## The asset record

Every raster that ships, and every shot still unfilled, is one object in the array in `.designer/assets.json` (or the host's own manifest), so a later pass can tell what is real, what is a stand-in and what must be credited. One entry:

```json
{
  "slot": "hero",
  "file": "images/hero-room.webp",
  "kind": "illustrative",
  "status": "ready",
  "source": "catalog",
  "id": "cafe-interior-01",
  "origin": "https://commons.wikimedia.org/wiki/File:…",
  "license": "CC0-1.0",
  "credit": "",
  "alt": "A café interior in morning light with empty tables by the window"
}
```

A page with no pictures still has the file, holding an empty array. `source` is `user`, `generated`, `catalog` or `slot`. `status` is `ready` only when a real local file exists at `file`; an unfilled shot stays `needed`, with `source: "slot"`, the `file` path the picture should be saved to and a `spec` field holding its shot spec, and is named in the hand-off. A generated file records the provider and the prompt in `origin`. Published pages reference the local file, never a search result or a provider URL.

## The catalog

One logical catalog with two backings: a small local pack that ships with the skill ([assets/photos/](../assets/photos/README.md)), and whatever API-backed catalog the host connects for broader or more specific queries. Both answer the same query and return the same entry shape, so the design does not care which one served it.

An entry is indexed by what the picture is *for*, not just what is in it:

| Field | Example |
|---|---|
| `subject` | "café interior, empty tables, window light" |
| `use` | What it can honestly illustrate: `["cafe", "restaurant", "coworking"]` |
| `role` | `hero`, `section`, `detail` or `texture` |
| `orientation`, `ratio`, `width`, `height` | `landscape`, `3:2`, 2400, 1600 |
| `composition` | Where the subject and the quiet space are: `subject: right`, `space: left`, `calm: 0.7` |
| `people` | `none`, `incidental`, `anonymous`, or `identifiable` (never used to stand for staff) |
| `tone` | `light`, `mid`, `dark`; `warm`, `neutral`, `cool` |
| `license`, `credit`, `origin` | The rights record. An entry without one is not in the catalog. |

The query is the shot spec: "wide café interior with quiet space on the left", not "coffee".

### Choosing without repeating

Run the picker rather than choosing by eye from a list; it applies these rules in order:

```bash
node scripts/pick-photo.mjs --subject "cafe interior" --role hero --orientation landscape --space left --project .
```

1. **Filter to strong matches first.** Subject and use must match, then role, orientation and where the quiet space is. If nothing clears the bar, the answer is "no match" and the shot falls to rung 4. Rotation never rescues a weak match.
2. **Rotate among the strong ones.** The choice is seeded by the project, so reopening the same project returns the same picture, and a different project draws differently from the same shortlist.
3. **No repeats within a site.** A file used in one slot is not offered for another.
4. **Down-rank what was used recently.** The picker reads `.designer/assets.json` for this project and, where the host keeps one, a usage log across builds; recent and heavily used hero pictures drop to the back of the shortlist.
5. **Copy only what the terms allow.** The picker copies the file into the project and writes the asset record when the licence permits redistribution; otherwise it reports the entry and leaves the copying to the host.

### Proving the catalog

Before adding more pictures, check the selection. `node scripts/contact-sheet.mjs` runs about ten unrelated briefs through the picker and writes one HTML sheet of the results. Look for two things: the same file appearing under different briefs, and the same visual recipe (every hero a dim interior shot from the doorway) even when the files differ. Fix the index or the rules first; buy or add pictures only when a brief has no strong match at all.

## Check

- Every picture on the page has a shot spec with all eight fields, and a purpose that names a belief from the page story.
- Every `real` shot is filled by a file the owner supplied or verified, or is an explicit slot; no generated or stock picture stands for a real person, place or product.
- The build finished without a provider being required; any failed generation was retried once and then replaced by the next rung, and the hand-off says so.
- Every shipped raster is a local file with an entry in the asset record giving its source, licence and credit; required credits appear on the page.
- No picture appears twice on the site, and reopening the project did not change which pictures were chosen.
- Unfilled shots are visible, labelled slots listed in the hand-off, not grey boxes or gradients passed off as finished; the first screen does not open on an empty frame.
