# The design note

A short note that says why a design works, so the next edit keeps it. The one thing to get right: it is specific enough that a neighbouring business couldn't use it unchanged.

**Reach for this when:** starting a new site or a substantial new page, picking up a page someone else (or an earlier session) designed, being asked to try a different direction. Not for a button edit or a single section; those follow the existing design.

## Why write it down

A page is rarely finished in one pass. The session that fixes the pricing band next week either reads what was decided or quietly decides again. Most designs get worse in their second and third passes because a later pass didn't know what the first one was protecting.

The second reason is defaults. A page built without a decision is built from them, and every model's defaults are the same: copy on the left, a card on the right, three icon cards, a testimonial row. Naming the decision before the markup is what moves a page off that.

## Where it lives

Use the project's existing design note if it has one (a `DESIGN.md`, a section in its docs, whatever the project already keeps). Otherwise `.designer/direction.md` at the project root is a sensible place. Draft it before the work and update it to match what shipped.

## What goes in it

Five things, a line or two each. "None" and "not supplied" are honest answers.

| Field | What it holds |
|---|---|
| **Audience and task** | Who arrives, what they already know, and what they came to do. |
| **Focal point and composition** | What the eye lands on first, at desktop and phone, and the skeleton of the first screen. If it's copy-left, visual-right, say why this content calls for it. |
| **Primary action** | The one thing the page asks for, in the words of the button. |
| **Real evidence** | What the project can actually show: the product, real photographs, prices, hours, named work, real numbers. Each block pairs something the visitor needs to believe with one of these. A claim with nothing behind it is made smaller or cut. |
| **Preserve** | Three to five things later edits must not undo: the signature element, the hero's composition, a deliberate departure from a standard, anything supplied (logo, colors, a reference and what was borrowed from it). |

An example, for a bicycle repair shop. It shows the level of detail, not a design to reuse.

```markdown
# Design note — Fenn & Daughter Cycles

- Audience and task: commuters a couple of miles away whose bike just let them down, on a phone, wanting it fixed this week.
- Focal point and composition: the turnaround promise set as a job ticket, full width, price list directly under it. Same order on phone.
- Primary action: "Book a repair".
- Real evidence: the fixed price list; "most repairs back in 48 hours"; the owner's photo of the bench. No reviews supplied.
- Preserve: the ticket price list; orange only on the ticket stub and the button; one photograph.
```

## Picking up an existing page

Read the note first. If there isn't one and the work is substantial, write one from what the page already decided before changing anything, and say you did. A request that fits the note is done inside it. A request that changes it ("make it feel more editorial") updates the note first, so the next pass inherits the change.

## A different direction

"Try a different direction" asks for a different design, not a different palette. Change at least two of: what leads the first screen, the skeleton, the order of the story, how imagery is used. Color and typeface may change too, but they don't count.

To check, look at both with color and pictures removed (greyscale the page, hide every image). If the two skeletons are the same boxes in the same places, they're one direction in two paints.

## Check

- A design note exists for substantial new work, in the project's usual place, and matches what shipped.
- Its focal point and composition are what the first screen actually shows, at desktop and phone.
- Every block it lists pairs with real evidence; nothing on the page is invented proof.
- A later edit left **Preserve** intact, or changed the note first and said so.
