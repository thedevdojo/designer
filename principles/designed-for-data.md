# Designed for data

A website is not a picture of a website. It is a layout that its owner will fill with their own words, links, images and lists. Design for the content you cannot see yet.

**Carry this into:** every block that shows text, links, images or a list, which is every block.

## The idea

The default copy in a design is the best case: headlines that break well, three features of equal length, six logos, a testimonial that fits. The owner's content will be none of those. A design that only works for today's words has not been finished.

So every composition gets tested in the head, and ideally in the browser, against the awkward versions of itself: a headline twice as long, a description of one line beside one of five, a fourth plan, a second row of logos with two left over, a navigation item with a long label, a name with no avatar.

## What this changes

- **Widths constrain text, not wrappers.** Give the headline a `max-w-*` and `text-balance`, give paragraphs a measure near 65 characters. A fixed-width wrapper breaks the first time the content changes.
- **Rows align by structure.** Cards in a row share a height through the grid, and their actions sit on a common baseline because the card is a flex column with the action pushed to the end, not because today's descriptions happen to match.
- **Style follows properties of the data, never position.** A nav link gets a caret because it has children. A plan is emphasized because its row says so. The third item is never special for being third; an owner will reorder it.
- **Lists survive their remainders.** Grids look deliberate with one row, two rows, and a last row that is not full.
- **Truncation is a decision.** Where text must not wrap, decide what happens instead. An ellipsis inside a drawn product mock is a bug.
- **Nothing is removed to make a layout work.** Hiding content is the owner's call, not the layout's. A design that needs a piece of content to be missing is the wrong design.

## In the markup

Treat every visible string as content you cannot see: it may be longer, shorter or missing. Every repeated list is rendered from one item pattern, not from hand-written copies that drift apart. Text arrives as plain text, so headlines cannot rely on hand-placed line breaks or inline markup.

## Check

- Doubling the longest headline and halving the shortest description does not break any block.
- Adding one item to each list, and removing one, leaves every grid looking intentional.
- No class or style depends on an index, a count or a literal label.
- Card actions stay aligned across a row when the text above them differs in length.
- Every repeated item renders from one pattern, and no headline depends on a hand-placed line break.
