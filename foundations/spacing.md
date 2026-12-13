# Spacing

The distances between things. Space is the first tool for grouping ([restraint](../principles/restraint.md)) and the one most often set by nudging until it looks about right. The one thing to get right: distance means relationship. Things that belong together sit closer to each other than to anything else, at every level of the page, and the gaps come from one short scale.

**Reach for this when:** choosing any gap, padding or margin, a block looks cramped or looks empty, a heading floats between two paragraphs, a card's inside is roomier than the grid it sits in, a phone layout feels both crowded and wasteful.

## The thinking

A reader works out structure from distance before reading a word. A caption 8px under its figure and 32px above the next paragraph belongs to the figure without a border saying so. When every gap on a page is 24px, nothing belongs to anything and boxes get drawn to do the job space should have done.

The second idea is that near-misses read as mistakes. 16 beside 24 is a decision. 16 beside 18 is a slip, and a page with a dozen of them looks unfinished without anyone being able to say why. So gaps move in whole steps on a scale whose steps are far enough apart to be seen.

## One scale

Tailwind's spacing units are 4px each. Use a short run of them, wider apart as they grow:

| px | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96 | 128 |
|---|---|---|---|---|---|---|---|---|---|---|
| class step | 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16 | 24 | 32 |

- To change a gap, move a whole step. `gap-5` beside `gap-6` on sibling blocks is a slip, not a refinement.
- A design may add steps of its own (20 for control padding, 40 or 80 for sections). It adds them once, by name, and uses them everywhere that job recurs.
- Two or three optical nudges off the scale per page are normal (an icon that needs 1px, a cap-height correction). Twenty is no scale.

## Space grows from the inside out

| Level | Usual distance |
|---|---|
| Inside a text group: eyebrow to headline, headline to line, label to field | 4–12px |
| Between the parts of a component: text to button, icon to text block | 16–24px |
| Padding inside a card or panel | 16–32px, up to 40 in a roomy marketing block |
| Between sibling items in a grid or list | 24–48px |
| Between an opener and its block's body | 40–64px |
| Between page blocks | 96–128px on desktop, 64–80 on a phone, varied on purpose ([rhythm-and-variety](../principles/rhythm-and-variety.md)) |

- **Each level is clearly larger than the one inside it.** The gap between two groups is at least twice the gap within them. A card's padding is not larger than the gutter between cards, or the grid reads as one slab with lines in it.
- **A heading sits closer to what it heads.** At least twice the space above it as below. A heading halfway between two paragraphs belongs to neither.
- **Nothing touches a drawn edge.** Text and icons sit at least 12px inside any border, fill or image edge, and 16px inside the viewport on a phone.
- **Equal things get equal space.** If three sections are siblings, their top and bottom padding match, or the difference is large and means something (a band, a climax, a short strip).
- **Space is earned by mass.** A 128px gap frames a tall, full block and reads as a hole under a heading and one line. When a page looks empty, the fix is a bigger heading, a bigger visual or a fuller block, not a smaller gap and not more words.
- **Start loose, then tighten.** It is easier to see what can come closer than to see what is suffocating.

## Small controls and tight rows

- Neighboring bordered controls sit about 8–12px apart. Icon-only controls with no border need about 24px between the glyphs, since the invisible hit areas do the touching.
- In a dense row (a toolbar, a table), keep the inner padding and cut the outer gaps first.
- Section padding follows the amount of reading in the section: a long block of prose wants more air around it than a logo strip.

## From phone to desktop

Outer space shrinks faster than inner space. Between desktop and phone, block padding may halve (112 to 56) while card padding barely moves (24 to 20) and the gap inside a text group does not move at all. Scaling everything by one factor gives a phone layout whose groups have dissolved.

## In the project

Gaps belong to the parent (`gap-*`, `space-y-*`), not to the children as margins, so a missing or extra item never leaves a hole. Use the scale's classes; an arbitrary `mt-[22px]` is either a deliberate optical nudge with a reason or a slip.

## Check

- Cover the text: groups are still readable from distance alone, with no border needed to show what belongs together.
- Every heading is nearer to the content it heads than to what precedes it.
- No card's padding exceeds the gutter between it and its sibling cards.
- Sibling blocks share one vertical padding, and any that differs differs by a full step or more.
- No text or icon sits closer than 12px to a border, fill or image edge, or closer than 16px to the viewport edge at 390px.
- Listing every gap value on the page gives a short list drawn from one scale, with no pairs one unit apart.
