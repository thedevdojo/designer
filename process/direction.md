# Direction

The decision a design makes before any markup exists: who the page is for, what it asks of them, the one visual idea it is built around, and what it can actually show. It is written down in a short note, saved with the project, and read again by every later pass. The one thing to get right: the note is specific enough that a different site could not use it unchanged.

**Reach for this when:** starting a new page or site, continuing or refining one somebody else (or an earlier session) started, being asked to "try a different direction", two attempts at different briefs came out looking like the same page.

## The thinking

A page built without a decision is built from defaults, and every model's defaults are the same: a centered headline, two buttons, three cards, a testimonial row, a closing band. Each block can pass every Check list in this skill and the page is still nobody's. The standards make a design correct. Only a direction makes it particular.

The second reason to write it down is time. A page is rarely finished in one pass. The session that fixes the pricing band next week, the lens that tightens the type, the reviewer that grades the screenshots: each of them either reads what was decided or quietly decides again. Most designs get worse in their second and third passes because a later pass did not know what the first one was protecting.

## The direction note

Write it before the first line of markup and save it as `.designer/direction.md` at the project root, or wherever the host says such notes live ([host-interface.md](host-interface.md)). Keep it under about 250 words. Every field is required; "none" and "not supplied" are honest answers, a blank is not.

| Field | What it holds |
|---|---|
| **Audience** | Who arrives, from where, and what they already know. One sentence. |
| **Main action** | The one thing the page wants them to do, in the words of the button. |
| **Visual thesis** | One sentence a stranger could picture, naming what leads and how the page feels: "a printed menu on warm paper, the room in one wide photograph, nothing else in colour". Not adjectives ("clean, modern, bold"). |
| **First focal point** | What the eye lands on in the first screen, at desktop and at 390px. One thing. |
| **Composition** | The skeleton of the first screen and of each block, in a few words, and why it suits this evidence. Copy on the left with a card or picture on the right is every builder's default; choose it only when the reason is written here, and otherwise let the evidence pick: a full-width stage, a statement, a ledger, an edge-anchored object. |
| **Page story** | The blocks in order, each as *claim → what shows it* (below). |
| **Type intent** | The display face's job and temperament, the text face, and the one typographic move the page leans on. |
| **Imagery intent** | What kind of pictures, if any, and what they are for; or "none, type and drawn detail carry it". Shot specs follow in [images.md](images.md). |
| **Given** | What the brief, the brand or a reference fixed: colours, logo, tokens, a pinned reference and which of its properties to borrow. These are constraints, not suggestions. |
| **Preserve** | Three to five things later passes must not undo: the signature element, the hero's composition, the opener recipe, a deliberate departure from a standard. |

An example, for a bicycle repair shop. It shows the level of specificity, not a design to reuse; a note is written from the brief in hand, never adapted from this one.

```markdown
# Direction — Fenn & Daughter Cycles

- Audience: commuters within a couple of miles whose bike has just let them down, searching on a phone.
- Main action: "Book a repair".
- Visual thesis: a workshop job ticket — the price list set like a stamped card, one hard-lit photograph of the bench, a single safety-orange mark.
- First focal point: the turnaround promise set as a ticket stub (desktop and 390px).
- Page story:
  1. They can fix it soon → "Most repairs back in 48 hours", with today's next free slot.
  2. I know what it costs → the fixed price list, as a ticket, in full.
  3. They know what they are doing → the bench photograph the owner supplied, and who works at it.
  4. Booking is easy → three fields and the button again.
- Type intent: a condensed grotesque in capitals for the ticket, a plain sans for everything else. The move: prices right-aligned in tabular figures, like a till receipt.
- Imagery intent: one real photograph of the workbench. No stock cyclists.
- Given: the shop's name; the owner's bench photograph; no logo.
- Preserve: the ticket price list; orange only on the stub and the button; one photograph.
```

## Plan around evidence, not sections

A page persuades by showing, so plan it from what the visitor needs to believe and what the page can truthfully put in front of them. Make two lists before choosing a single block:

1. **Beliefs.** The three to five things this visitor must come to believe before they take the main action, in the order they would ask.
2. **Evidence on hand.** What the project actually has for each: the product itself, real photographs, a price list, a process, real numbers, named customers, the place, the people.

Each block is one belief paired with its best evidence, and the block's composition follows from the kind of evidence it is. A project-management tool shows a task moving from blocked to done, drawn in markup, instead of claiming "ship faster" above three icons. A café leads with the room or the menu and a clear way to get there. A solicitor shows who you will speak to and what the first call costs.

- A belief with no evidence is rewritten smaller or dropped. It is not propped up with a stock phrase and an icon.
- A block with no belief behind it (the logo strip because pages have logo strips) is removed. The number of blocks is whatever the story needs; a short honest page beats a long padded one.
- **A drawn product shows only what the brief says the product does.** Sample names, task titles and dates are plausible data and are fine, marked as example data wherever they could be read as real customers or staff; a counter, a channel, an automation or a setting the brief never mentioned is an invented feature, and is left out.
- **Never invent proof.** No made-up reviews, customer names, press logos, partner or integration marks, metrics, awards, certifications or product features. In a template or mockup that an owner will fill, stand-in testimonials and figures are allowed only where they are obviously stand-ins and cannot be read as claims about a real business ([stand-in-content.md](../reference/stand-in-content.md)). For a real business, a missing proof is a missing block.

## Continuing or refining

Read the note first. If the project has none, read the page and write one from what it already decided before changing anything, and say that you did.

- A request that fits the direction is carried out inside it, in its existing recipes.
- A request that changes the direction ("make it feel more editorial") updates the note first, then the page, so the next pass inherits the change.
- A lens or a critique never edits **Visual thesis**, **Given** or **Preserve**. If a fix would need to, it is reported instead of made.

## A different direction

"Try a different direction" asks for a different design, not a different palette. Change at least two of these four, and say which:

| Axis | What changes |
|---|---|
| **Hierarchy** | What leads the first screen: the picture, the headline, the product, a number, the form. |
| **Composition** | The skeleton: centered stack, split, edge-anchored, full-bleed stage, ledger, offset grid ([rhythm-and-variety](../principles/rhythm-and-variety.md)). |
| **Story** | The order of beliefs, or which one opens. |
| **Imagery treatment** | Photograph-led, product-drawn, type-only, illustration; one large image or several small. |

Colour and typeface may change too, but they do not count. Write a new note for the new direction and keep the old one beside it (`direction-a.md`, `direction-b.md`) until one is chosen.

### The structure test

Before showing two directions as different, look at both with colour and pictures taken away: greyscale the page and replace every image with a flat box. A rendering host can do this with one injected style:

```css
* { filter: none !important; }
html { filter: grayscale(1) !important; }
img, picture, video, svg:not([aria-hidden]) { visibility: hidden !important; }
```

If the two skeletons are the same boxes in the same places, they are one direction in two paints; go back and change the hierarchy or the composition. Use the same test across unrelated briefs: a dental practice and a developer tool that reduce to one skeleton were not designed for their subjects.

## Check

- A direction note exists where the host expects it, under about 250 words, with every field filled.
- The visual thesis names something a stranger could picture, and a neighbouring business could not use it unchanged.
- Every block in the page story pairs a belief with evidence the project actually has; no block exists only because pages usually have one.
- Nothing on the page is invented proof: no review, metric, logo, affiliation or feature that the brief did not supply.
- The first screen has the one focal point the note names, at desktop width and at 390px.
- The first screen's skeleton was chosen for this evidence and the note says why; it is not copy-left, visual-right by default.
- A later pass left **Visual thesis**, **Given** and **Preserve** intact, or changed the note first and said so.
- Two directions offered as alternatives still differ with colour and images removed.
