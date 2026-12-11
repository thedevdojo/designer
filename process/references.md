# Working from a reference

What to take from a design somebody points at — a screenshot, a URL, a pinned template, one of this skill's own [examples](../examples/README.md) — and what to leave. The one thing to get right: a reference lends the properties that were asked for, and nothing else moves.

**Reach for this when:** a brief includes "like this", a screenshot or a link; the host pins a reference to the build; someone says "borrow the spacing from X" or "make it feel like Y"; you are about to use one of the annotated examples.

## The thinking

A reference is evidence of a decision that worked somewhere else, for another subject, in another brand. Copying it whole imports that subject and that brand along with the decision. Reading it for one property is how a designer uses it: the reference shows how generous the margins are, and the page in hand keeps its own colours, words and skeleton.

The opposite failure is just as common. Asked to borrow one thing, a model "improves" three others on the way through. The person who said "borrow the spacing" then gets back a page whose colours and layout have also drifted toward the reference, and has to find out by looking.

## Name the transfer

Before touching the page, write one line in the direction note's **Given** field: what is borrowed, and what stays.

| The request says | Borrow | Everything else |
|---|---|---|
| "borrow the spacing, keep my colours and layout" | Block padding, gaps, measure, the density of the type | Unchanged: tokens, faces, composition, copy, imagery |
| "use its type" | The typographic system: scale, weights, leading, tracking, the display/text relationship. The same faces only if they are licensed for this project; otherwise the nearest face doing the same job ([typefaces.md](../reference/typefaces.md)) | Unchanged |
| "this layout, our brand" | The skeleton: what leads, the column structure, the order of blocks | The project's tokens, faces, copy and pictures |
| "the feel of this" (nothing named) | Ask once which property carries the feel if you can. If you cannot, take density and typographic temperament only, and say so | Unchanged |
| A pinned reference with no instruction | Treat it as "the feel of this" | Unchanged |

- A property that was not named is protected. If borrowing the named one cannot work without moving another (the reference's spacing only holds with its much smaller type), say so and make the smallest second change, named in the summary.
- The project's tokens are never flattened to match a reference, and a reference is never flattened to fit a token list. If the borrowed property needs a value the tokens lack, add a variable of the design's own.
- Words are never borrowed. Headlines, product names, testimonials and figures in a reference belong to someone else.

## Reference imagery is not a licence

Pictures seen in a reference show a *kind* of image: its subject, crop, light and how much room it leaves for type. They are never downloaded, traced, regenerated to look the same, or shipped. Write what the reference's image does into a shot spec ([images.md](images.md)) and source a picture of your own through the ordinary ladder.

The same holds for logos, illustrations, icons and fonts found in a reference: they are observations, not assets. Only files that came from the user, the project, a generator the host allowed, or a catalog entry with recorded rights may ship.

## Check

- The direction note names what is borrowed from each reference and what stays.
- Compared with the page before the transfer, only the named properties differ; any second change is stated in the summary with its reason.
- No copy, image, logo, icon or font file from a reference is in the project.
- The project's tokens still hold its own values.
