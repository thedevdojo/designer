# Labels

Badges, tags and status pills: the small boxed words that annotate something else — "New" beside a feature, "Most popular" on a plan, a category on a post, "Operational" next to a dot. The thing to get right is that a label is metadata, and it should look like it — smaller and quieter than whatever it describes.

**Reach for this when:** a plan's recommended badge, a version or "Beta" marker, category tags on cards, a status indicator, an announcement chip above a hero headline, counts beside a nav or filter item, labels inside a drawn product window

## The thinking

Labels are cheap to add and they accumulate. Each is a small filled shape, and filled shapes pull the eye: a card with three colored pills reads as three alerts and a headline. Decide what the label is for — drawing attention to one thing, or classifying many things — because those want opposite treatments. The one attention badge on the page can afford the accent. Classifying tags, which appear by the dozen, stay neutral and nearly disappear.

Shape matters more than it seems. Fully round pills on every label is a well-worn generic look; a label's corners should come from the page's radius family, a step or two tighter than its buttons.

## Tone

| Kind | Treatment |
|---|---|
| Neutral tag or category | `bg-muted text-foreground/78`, or outlined: `border border-border text-muted-foreground` |
| The one attention badge in view | `bg-primary/10 text-primary` where that pair measures 4.5:1 (many brand colors fail on their own pale tint; then the text takes a darker step of the same hue, or foreground), or `bg-primary text-primary-foreground` if nothing else nearby uses the accent |
| Status | neutral box and text with a `size-1.5 rounded-full` dot carrying the color |
| On a `bg-foreground` band | `border border-background/15 text-background/70` |

- An accented badge counts toward the three accent moments per viewport. On a pricing row that usually means the badge and the featured plan's button are two of the three.
- Status color lives in the dot, and the word says the state as well, so nothing depends on telling green from amber. State colors are role tokens added to the project's tokens (`--color-success`, `--color-warning`, `--color-danger`) — there is no palette green in a block.
- A pill is for a compact status, tag, filter or action. It is not a shape for general content.
- The announcement chip above a hero carries news the headline does not, and links somewhere real. One that restates the headline or the nav is deleted.
- A status dot pulses only when the data behind it is live and changing. A pulsing dot beside static text is a tell, and so is a status pill with nothing behind it.
- Pick one construction per page — filled or outlined — and one corner radius. Mixing both styles in one card looks like two libraries.

## Size and padding

- Type is `text-xs` at medium weight, or the page's mono eyebrow face at 11px uppercase with wide tracking. A label is never larger than the body text beside it.
- The box is 20–24px tall: `px-2 py-0.5` to `px-2 py-1` with an explicit line height (`text-xs/5` or `/4`) so the word is centered by construction.
- With an icon or dot, padding goes lopsided on purpose. The glyph brings its own whitespace, so its side shrinks to match the vertical padding: `py-1 pl-1 pr-2` when the icon leads, `py-1 pl-2 pr-1` when it trails (a dismiss mark, an arrow). Equal padding on both sides makes the text look pushed off center. Icons are `size-3` to `size-3.5`, `shrink-0`, with `gap-1`.
- Labels do not wrap internally (`whitespace-nowrap`); a group of them wraps as a whole with `flex flex-wrap gap-1.5`. Counts use `tabular-nums`.
- Placement follows reading order: a badge sits after the title it qualifies, aligned to the title's first line or centered on its cap height, not floating in a card corner where a longer title will collide with it.

## When a label is a link

A static label has no hover — feedback would promise an action it cannot deliver. A label that filters or navigates (a category tag, the announcement chip above a hero) is an action wearing a label's clothes: it gets a hover step (`hover:bg-muted`, `hover:text-foreground`), the global focus outline, and on a phone a 44px hit box on the element itself — usually by giving the anchor `max-sm:min-h-11 max-sm:items-center` while the visible chip inside stays small.

## Built for labels that change

A label's words come from content: a plan's badge is shown when the row's `featured` flag is on; post tags come from the post. Tone is chosen by data on the item — a value such as `tone: neutral | accent | success` mapped to classes — and never by matching the label's words (if the tag is "New", make it blue) or its position in a loop, since both change with the first edit. Design for a label twice as long as the default and for a card with five tags instead of two. Inside a drawn product mock, labels follow the same recipe at a smaller scale and carry plausible values ("Paid", "Due Oct 3"), never "Tag 1".

## Check

- No label is larger, bolder or higher in contrast than the title or text it annotates.
- Removing any chip or badge would lose information, and no dot animates unless its data changes.
- Text on every tinted badge reaches 4.5:1 by measurement.
- At most one accented badge per view; every other label is neutral, and all labels share one radius and one construction.
- A label with an icon or dot has visibly less padding on that side, and the word looks centered in what remains.
- Status pills state the status in words; their color comes from a role token on the dot.
- Tags in a group wrap as whole units at 390px, none truncated mid-word, and any tappable one measures ≥ 44px on its own box.
- The markup contains no comparison against a label's text to decide its color.
