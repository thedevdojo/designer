# Designed for data

A website is not a picture of a website. It is a layout that its owner will fill with their own words, links, images and lists. Design for the content you cannot see yet.

**Carry this into:** every block that shows text, links, images or a list, which is every block.

## The idea

The default copy in a design is the best case: headlines that break well, three features of equal length, six logos, a testimonial that fits. The owner's content will be none of those. A design that only works for today's words has not been finished.

So every composition gets tested in the head, and ideally in the browser, against the awkward versions of itself: a headline twice as long, a description of one line beside one of five, a fourth plan, a second row of logos with two left over, a navigation item with a long label, a name with no avatar.

## What this changes

- **Widths constrain text, not wrappers.** Give the headline a `max-w-*` and `text-balance`, give paragraphs a measure near 65ch. A fixed-width wrapper breaks the first time the content changes.
- **Rows align by structure.** Cards in a row share a height through the grid, and their actions sit on a common baseline because the card is a flex column with the action pushed to the end, not because today's descriptions happen to match.
- **Style follows properties of the data, never position.** A nav link gets a caret because it has children. A plan is emphasized because its row says so. The third item is never special for being third; an owner will reorder it.
- **Lists survive their remainders.** Grids look deliberate with one row, two rows, and a last row that is not full.
- **Truncation is a decision.** Where text must not wrap, decide what happens instead. An ellipsis inside a drawn product mock is a bug, and so is a live ellipsis in authored marketing copy. In an app table of user data truncation is correct, provided the full value can be reached by keyboard as well as pointer.
- **Missing is designed too.** Zero items, one item, a field left blank, a failed load: each has a rendering ([states](../standards/states.md)).
- **Nothing is removed to make a layout work.** Hiding content is the owner's call, not the layout's. A design that needs a piece of content to be missing is the wrong design.

## The stress list

Before calling a component done, put the awkward versions through it:

- empty; one word; three times the expected length;
- one unbreakable 60-character string (a URL, a product code);
- accented and non-Latin characters, and an emoji in a name;
- zero items, one item, ten times the expected count;
- a 320px container, and 200% zoom;
- a translation: German and Finnish run a third longer than English, so a button that only just fits "Sign up" will not fit its translation;
- every state the component can be in.

## Invented content has to add up

Stand-in content is read by real people in reviews, and one impossible detail breaks the page's credibility. Give it a logic pass:

- Numbers agree: the total is the sum of its rows, the percentage matches the two figures beside it, the chart matches the table.
- Dates run in order and fall on plausible days; a "3 min ago" row is above a "2 h ago" row.
- One fictional company, team and data set runs through the whole page.
- Five details specific to this product (its real nouns, its real units, a believable edge case) do more than fifty generic rows.
- On a real business's site nothing is invented that a visitor could take as fact. A missing fact is a visible blank ([stand-in-content](../reference/stand-in-content.md)).

## In the markup

Treat every visible string as content you cannot see: it may be longer, shorter or missing. Every repeated list is rendered from one item pattern, not from hand-written copies that drift apart. Text arrives as plain text, so headlines cannot rely on hand-placed line breaks or inline markup.

## Check

- Doubling the longest headline and halving the shortest description does not break any block.
- Adding one item to each list, and removing one, leaves every grid looking intentional.
- No class or style depends on an index, a count or a literal label.
- A 60-character unbroken string, a name with accents, and a label a third longer each leave their component intact.
- In any drawn product or sample data, totals sum, dates run in order and the same fictional account appears throughout.
- Card actions stay aligned across a row when the text above them differs in length.
- Every repeated item renders from one pattern, and no headline depends on a hand-placed line break.
