# Stand-in content, and where it comes from

What fills the gap when real content has not been supplied — faces, names, backdrops, marks, product pictures — and where each one is allowed to come from. [Imagery](../foundations/imagery.md) decides how a picture is framed once it is on the page; this file decides the *source*.

## The source ladder

Work down the list and stop at the first rung that applies. Say which rung you used in your status line or hand-off.

1. **Real assets first.** Anything the owner or the project already has — their logo, their photos, team portraits, files already under `public/` — beats any stand-in. Look before you generate or hotlink.
2. **An image generator, when you have one.** If your session offers an image-generation tool (some load on demand, so search your tool list before concluding there is none), generate the asset instead of hotlinking: portraits, hero and block photographs, backdrops and textures all come out on-brand, in the palette relation and at the slot's ratio. If you have none, do not ask for one and do not stall — go to rung 3.
3. **Public fallbacks, or draw it.** The catalog below, or an asset authored in markup, SVG and CSS.

Whatever the rung: a stand-in is a stand-in. Names suit any face, a generated person is never presented as a real one, and a stand-in never reads as a factual claim — an award, a press quote, a real company's endorsement.

## Hotlink or copy?

| Work | Rule |
|---|---|
| A reusable theme, template or starter that an owner will fill | Avatars may be **hotlinked** from one host in the catalog below (a stable, direct-image endpoint; the owner replaces them anyway). Every other raster is **copied in** to the project's own images folder. |
| A real business's or person's live site | **Never hotlinks.** Invent no stand-in people (no made-up team, reviews or quotes), so no avatar host appears at all; a real person without a portrait gets an initials mark. Photographs are the owner's or generated, resized into the project's own images folder. No `<img>` points at a remote host. |
| A mockup or exploration nobody ships | Hotlink freely. |

## What stands in for what

| Missing | Stand-in | Source |
|---|---|---|
| Product UI — dashboard, inbox, app window | Drawn in markup with token utilities and plausible data, inside a window frame (`bg-card`, `border-border-strong`, the page radius, its one shadow recipe). Sharp at any size, retunes with the tokens, easy to edit. | none — never a screenshot service, never a photo of a laptop |
| The site's own logo | An inline SVG mark using `currentColor` (one or two `<path>`s, legible at 24px) beside the site name set as text; the same mark in header, footer and favicon. An image generator may draft a concept to trace; the raster never ships. | none — never an icon-library glyph, an emoji, or an image-model logo |
| Customer or partner logos | Invented wordmarks set as text in two or three weights with a small geometric SVG mark, all `text-muted-foreground/80` ([Social proof](../standards/social-proof.md)). Names like Looply, Relay, Quirk, Pinelabs, Tidewell, Marrow & Finch, invented fresh for each build: the same handful of names on every page (Acme, Nexus, Axiom, Orbital and their cousins) has become its own tell. Real brand marks (`https://cdn.simpleicons.org/{slug}/{hex}`) only where a real integration is the content ("works with GitHub"), never as social proof. | none |
| Small photos of people | Rung 2: a generated portrait — anonymous head-and-shoulders, plain background, one lighting setup across the set, 1:1 — saved into the project. Rung 3: a hotlinked avatar from **one** host below, a different id per person. | `avatars` |
| Large portraits, interiors, food, product shots, a painted or textured backdrop | Rung 2: generated for this design at the slot's ratio (see Generating images, below). Rung 3: choose a direction that needs no photograph — type, color, drawn detail. Not a stock photo. | `generated` |
| A gradient or haze behind content | CSS first — token gradients, radial layers, an inline-SVG `feTurbulence` grain. Zero bytes, sharp, retunes. A generated raster only when the design needs a texture CSS cannot give. | `drawn` |
| Names for stand-in people | Names that suit any face (list below) | — |
| Headlines, body copy, numbers | Written as shipped product copy (see [Copy](../standards/copy.md) and [Microcopy](../standards/microcopy.md)). No lorem, US dollars, US places. | — |
| Email addresses, URLs, phone numbers | `name@northwind.example`, `https://northwind.example`, a 555 number: the reserved `.example` domain, so nothing points at a real inbox or site | — |

### Names that suit any face

Alex, Avery, Casey, Drew, Emery, Jamie, Jordan, Kai, Morgan, Parker, Quinn, Reese, Riley, Robin, Rowan, Sage, Sam, Skyler, Taylor — with varied American surnames (Rivera, Chen, Whitlock, Patel, Brooks, Nakamura, Alvarez, Hayes, Kim, Ellis). Vary the set between builds. Keep pronouns out of bios and quotes: an avatar id returns an arbitrary face.

## Stand-ins that hold together

- **One world.** One fictional company, team and data set runs through a page: the customer in the testimonial is not the engineer on the team page, and the product mock shows the same account in every block.
- **It adds up.** Totals sum, percentages match their figures, dates run in order ([designed-for-data](../principles/designed-for-data.md)).
- **Odd values inside a drawn product** (38 days, $4,218.60) look real. Nothing in the page's own claims reads as a made-up fact about the company.
- **No apologies on the page.** No "placeholder", "sample image", "your logo here" or ratio notes in anything that ships. What is missing is listed in the hand-off, not printed on the design.
- **The hand-off lists every stand-in**: its slot, its size, what the owner's own picture or fact should be, and the one piece of real material that would most improve the page.

## A real business with missing facts

On a real business's site a stand-in can be mistaken for the truth, so the rules tighten.

- Nothing is invented that a visitor could take as fact: no customers, quotes, reviews, ratings, awards, press, compliance badges, team members, prices, dates, counts or statistics. A block with no honest material is left out.
- A missing fact is a visible blank, not a guess: a short inline span in the muted tier inside a dashed outline, reading "time to be announced" or "price to come", with `box-decoration-break: clone` so it wraps cleanly. It must not look like a link or selected text. Two a page at most, slotting the facts a visitor needs in order to act; a row that would hold only a blank is cut.
- A section the owner named and gave nothing for is its heading, one line and one slot, or it merges into a neighbor.
- A link whose destination is unknown points at the section of this page that does most of the job (`#menu`), never at an invented route.
- A sample may show the shape of the real thing (an example issue, dishes typical of the cuisine) without stating a fact.
- Never recall a real brand's colors or typefaces from memory: read them from its own site or files, or ask.
- A photo id or image URL written from memory is usually wrong. Copy the URL from the source, and open it.

## Generating images

Only when rung 2 applies. Whatever the tool, the working rules that keep a set coherent and cheap:

- If the tool can report a cost, check the per-image cost once and say it before generating a set.
- Write one *style prefix* (camera and lens feel, light, color grade, mood, what is not in frame) and put it in every prompt so the set reads as one shoot. Put the palette into the picture — a terracotta cup, a blue door — so type and image belong together. Photographs stay bright and true-color; never grade them toward the palette in post.
- Generate one image per slot, at that slot's aspect ratio; batch the set if the tool allows it and wait for every job to finish.
- Download into a scratch folder, open every file, and regenerate any slot with visible text, a wrong subject, a face where none was asked for, or a defect. One retry per slot, then design around it.
- Avatars: anonymous, plain background, 1:1. Generated faces are synthetic stand-ins — fine for a template's or mockup's testimonials and team fiction, never presented as a real business's staff.
- **Never generate** a real person's likeness, a logo or wordmark, a sign with a business name, text of any kind, or anything that reads as a factual claim.

## Fallback catalog

Only when rung 3 applies. Every URL is a stable, direct-image endpoint; avoid the retired `source.unsplash.com` random endpoint and anything that needs an API key.

### Avatars

| Need | URL | Notes |
|---|---|---|
| Photographic face — **the house default** | `https://i.pravatar.cc/160?img={1-70}` | Fixed `img` id for a stable face; the size is the path (`/160` covers every avatar up to 80px on screen); also accepts `?u={any-string}` |
| Photographic face (alt) | `https://randomuser.me/api/portraits/{men\|women}/{0-99}.jpg` | 128px, stable per index; `/med/` and `/thumb/` variants exist |
| Initials | `https://ui-avatars.com/api/?name=Alex+Rivera&size=160&background=0f172a&color=fff&rounded=true` | Hex without `#`, read from the design's palette |
| Illustrated / SVG | `https://api.dicebear.com/9.x/{initials\|notionists\|shapes\|thumbs}/svg?seed=Alex` | Deterministic per `seed`; `&backgroundColor=` takes hex without `#` |

One style per page — never photographs and illustrations in the same avatar group — and a different id per person, so a face that appears as a customer in the testimonials is never the engineer on the team page. Request twice the displayed size. Keep the inset edge from [People](../standards/people.md) (`outline-1 -outline-offset-1 outline-border`).

### Marks and logos

No public endpoint serves a convincing fictional logo, so author one (the table above). `https://api.dicebear.com/9.x/shapes/svg?seed={name}` gives a quick abstract SVG mark when a set of many distinct icons is needed fast, outside a shipped design.

### App screenshots

No public service serves a realistic product screenshot. Draw the UI in markup (above). A generated screenshot is acceptable only for a decorative, distant hero image; a neutral labelled frame (`https://placehold.co/1600x1000/f5f5f4/a8a29e?text=Dashboard`) only in a wireframe-stage mockup, never in anything that ships.

### Photographs

For a mockup or exploration only — anything that ships never hotlinks a photograph:

| Need | URL |
|---|---|
| Deterministic photo of a given size | `https://picsum.photos/seed/{word}/1600/900` (`?grayscale`, `?blur=2`; `/id/{n}/` for a specific image) |
| A chosen Unsplash photo | `https://images.unsplash.com/photo-{id}?auto=format&fit=crop&w=1600&q=80` — copy the photo's own `images.unsplash.com` URL, never `source.unsplash.com` |
| A chosen Pexels photo | `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=1600` |

### Backgrounds and wallpapers

Five wallpaper families come up again and again. They are options for a design whose direction names one, not defaults: a soft glow or a multi-hue blend behind a hero is also the most recognized generated backdrop, so each one is chosen, static, and used once ([backgrounds](../foundations/backgrounds.md)). Reproduce them with CSS and SVG first — zero bytes, sharp, and they retune with the palette — and reach for a generated raster only when the design needs a texture CSS cannot give.

| Family | What it looked like | Default |
|---|---|---|
| `blend` | Two or three hues flowing diagonally — slate and mint through cerulean into navy; champagne through apricot into honey | `bg-linear-to-br` with three `from-/via-/to-` token stops |
| `haze` | A soft monochrome fog in one neutral — warm cream, cool blue-grey, mauve, sage, taupe, or their dark twins | Two or three low-opacity `bg-[radial-gradient(...)]` layers over `bg-background` or `bg-foreground` |
| `horizon` | A deep charcoal, navy or umber field with a desaturated glow rising from one edge | `bg-foreground` plus `bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,var(--primary)/25%,transparent)]` |
| `landscapes` | A muted, misty landscape — valley, coast, dunes, forest, meadow, moors — in sage, slate, taupe, dusty rose | Generated at 21:9 (rung 2); otherwise a direction with no scene |
| `silk` | Draped fabric in one saturated hue | Generated (rung 2); otherwise a `conic-gradient` blend in that hue over an inline-SVG `feTurbulence` grain |

Keep type legible on any of them: text on the calmest area, then a scrim on the text's side or a solid text panel when contrast at the worst spot falls under AA.

## Color values

Today's fallbacks want **hex without `#`** (`ui-avatars`, DiceBear, Simple Icons) — read the value out of the design's palette (`0f172a` for `slate-900`) rather than passing a name. This concerns URLs only; palette names never appear as utilities in a block.
