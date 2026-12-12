# Design systems

How to see a site as a small set of parts and decisions instead of a pile of pages, how to take stock of one that has drifted, and how to keep it from drifting again. [One page, one system](../principles/one-page-one-system.md) says every repeated decision on a page is made once; this file stretches that across a whole site and gives the working method. The one thing to get right: every value is decided once, given a name, and picked from the list from then on.

**Reach for this when:** a site has grown past a few pages and its blocks no longer quite match; a request says "set up tokens", "a component library" or "a style guide"; adding a block to a project that already has blocks; a review finds the same thing done two slightly different ways; handing a project to whoever edits it next.

## The thinking

A page is not the unit of work. It is one arrangement of parts the site already has: the same button, the same field, the same block opener, the same card, poured full of different content. A site designed page by page gets a new button every time someone needed one, and after a year it has eleven. Visitors never count them, but they feel the site was assembled.

The fix is to decide in advance and choose afterward. Once the gaps, the type sizes, the radius family, the shadow and the durations are a short named list, nobody has to agonize over 13px versus 14px again, and the consistency arrives for free. The list also makes a wrong value easy to spot: if something looks off, the answer is the next step on the list, never a value in between.

## Five levels of a site

Atomic design splits an interface into five levels. It is a way of looking at a site, not a build order: you work on the parts and the whole at the same time.

| Level | What it is | On a website |
|---|---|---|
| Atoms | The smallest parts, and the base values they are made of | The tokens (color roles, font families, `--radius`, the shadow, the easings); a label, an input, a button, a heading, an icon, an image |
| Molecules | A few atoms doing one job together | A label, field and help line; an email field with its button; a nav link with its caret; an avatar, name and date in a byline |
| Organisms | A distinct section of a page | The site header, a feature grid, a row of pricing columns, a testimonial band, the footer. Most of Designer's [standards](../standards) are written at this level |
| Templates | A page's structure with its content slots labeled, but no content | "Hero: headline ≤ 60 characters, lede ≤ 2 lines, image 16:9; then three to six features, each title ≤ 5 words" |
| Pages | A template filled with real or stand-in content | The test of everything above it |

- **Each molecule does one thing.** A search field is a field and a button. Once it also shows recent searches and a filter, it is two parts that should be built as two.
- **Parts nest, and the small ones are reused inside the big ones.** The primary button in the hero, the pricing column and the closing band is one button. The byline under a post and under a testimonial is one byline. Change it once, and every instance follows.
- **Fix a problem at the lowest level that causes it.** A name wrapping to five lines in a testimonial is a byline bug, not a testimonial bug; fix the byline, and the team page is fixed too. Fixing it only on the page where it was noticed is how a system erodes.
- **Templates name their budgets.** A slot labeled "headline, 37 characters" or "portrait, 1:1, 600px" tells whoever fills it what the design can hold, and it tells you what to test.
- The names are not sacred. Call the levels tokens, elements, components, blocks and pages if that reads better to the people involved; what matters is that small parts sit inside larger ones.

## Tokens are decisions

A token is a design decision with a name. In a Designer project they are the semantic, shadcn-named variables in the stylesheet (`--background`, `--foreground`, `--primary`, `--muted-foreground`, `--border`, `--radius`, the font families), used as utilities (`bg-background`, `text-muted-foreground`, `font-display`), plus whatever the design adds for itself. [Color](../foundations/color.md) and [markup and utilities](../foundations/markup-and-utilities.md) say how they are written.

- **Values live in layers.** The exact value is written once into a token; shared recipes (an `@utility` or one repeated class string) are built from tokens; blocks use the recipes and the token utilities. A block never holds a raw value, so a change to the token reaches every block.
- **Name by role, never by place or by one use.** `--color-sage` or `--radius-card` can serve anything; `hero-blue` and `pricing-gap` cannot, and they are the first step toward a second blue.
- **Every scale is a short list with visible steps.** Spacing comes in Tailwind's steps, type from the scale in [type](../foundations/type.md), durations from the [motion](../foundations/motion.md) timing table, radius from one family in [shape and depth](../foundations/shape-and-depth.md). Adjacent steps differ enough to see, which is what lets you choose by elimination: try a value, compare it with its neighbors, keep the one that wins.
- **Close the list once it works.** A new shade "just for this card" is a fork. If a design genuinely needs something the list lacks, add it as a named token on the same scale and use it everywhere it applies.
- **A value that appears as an arbitrary utility in two blocks is a token that has not been named yet.** Name it, then replace both.
- **Color is a role first.** Each color in the set has one job — the brand color for the call to action and a few accents, foreground for headings, muted-foreground for support, border for hairlines. A color with no stated job is one too many.

## Taking stock: the inventory

For a site that exists, the first step is to see what it already has. Go beyond the home page — the 404, the legal pages, the contact form, the blog post, the thank-you screen are where the strays live.

1. **Collect one instance of every unique version** of each kind of part: buttons, links, block openers and headings, cards and panels, form controls, icons, image ratios and edges, navigation, messages (alerts, toasts, inline errors), colors in use, radii, shadows, durations.
2. **Let the code count for you.** In the source folder, a line like `grep -rhoE "rounded-[a-z0-9-]+" <src> | sort | uniq -c` shows every radius in use; swap the pattern for `shadow-[a-z0-9-]+`, `duration-[0-9]+`, `gap-[0-9.]+` or `text-(xs|sm|base|lg|[0-9]?xl)` for the others. A long tail of values used once or twice is the drift.
3. **Mark each version keep, merge or remove,** and give the survivors structural names ("card", "byline", "block opener"), not names from where they happen to sit.
4. **The result is the recipe list.** Eleven buttons become a primary and a secondary, plus a ghost if the header needs it. That list is what the rest of the work builds from.

For a new site there is nothing to collect. Start with the parts the first pages need, roughly in this order, each finished with its states before anything depends on it: the type roles; the icon; the buttons; a field with its label and help; checkbox, radio, switch and select; a card or panel; an inline message; the header with its phone menu; a dropdown; tabs; a list or table; and the empty, loading and error versions of whatever shows data.

## One recipe per decision

The rule from [one page, one system](../principles/one-page-one-system.md) holds across every page of the site: one recipe for the primary action, one for the secondary, one card, one block opener, one column gap, one depth recipe, one transition per kind of thing.

- **A recipe lives in one place** — the stylesheet, or a single class string repeated exactly. Two copies that are almost the same will be different within a month.
- **When a block seems to need something the recipe does not do, choose deliberately.** If the need is general, change the recipe everywhere. If an existing recipe already serves, use it. If it really is a new variant, add it as a named variant beside the original. Never fork silently by editing one copy.
- **A one-off stays a one-off until it is needed a second time.** Promote it to a recipe then, not before; a system that adds a pattern for every request bloats as surely as one that never adds anything.
- **Retire a recipe by replacing it**, everywhere, in one pass. Two versions living side by side "for now" is the start of the next inventory.

## Test parts with awkward content

A part is not finished when it looks right with the copy it was drawn with. Run each through four kinds of content, using [stand-in content](stand-in-content.md) that is uneven on purpose ([designed for data](../principles/designed-for-data.md)):

| Case | Try | What usually breaks |
|---|---|---|
| Empty | No items in the list, no image, no avatar, a search with no results | A blank hole with no message; a grid that collapses to nothing |
| Long | A headline twice the budget, a 30-character word or a URL, a three-part name, a label in German | Overflow past the container, a squashed icon, a button that wraps to two lines, a row pushed off the phone screen |
| Missing | No description on one card, no price, no subtitle, a field with no help text | Cards of uneven height with their buttons misaligned; a gap left where the missing piece was |
| Many | A fourth plan, thirteen logos, thirty options in a select, a nav with eight items | A last row that looks broken, a dropdown taller than the screen, a header that wraps |

Then the states, side by side: default, hover, focus-visible, pressed, disabled with its reason, loading, error and success, wherever each applies. A part that only has its default state is a picture of a part.

## Documenting a pattern

When the work calls for documentation — a handoff, a project another person will extend, a request for a style guide — each pattern gets one entry, kept next to the code rather than in a PDF that goes stale:

1. **Name** (structural), its level, and whether it is current or being retired, with the replacement named.
2. **What it is for**, in a sentence or two.
3. **A live example** with its content budgets ("headline ≤ 37 characters", "image 1:1"), and a second one filled with awkward content.
4. **Variants and states.**
5. **Content rules**: image ratio, character budget per slot, who supplies the content.
6. **When to use it and when not**, naming the pattern to use instead.
7. **What it contains and where it is used.** This is what tells the next person what to retest after a change.
8. **Behavior**: how it responds across widths, what moves and how, anything keyboard or screen reader users meet differently, each with its reason.
9. **The markup**, or the call that renders it.

Guidelines are written as rules with reasons ("buttons name their outcome, because screen reader users hear them out of context"), never as bare commands. A rule without a reason gets broken the first time it is inconvenient.

## Check

- Every color, radius, shadow, font family and duration in the blocks is a token utility or a named recipe; `grep` finds no hex, no palette utility and no arbitrary value that also appears in another block.
- The radius, shadow, duration and gap counts from the inventory greps are each a handful, and every value maps to a step on its scale.
- The site has one primary and one secondary action recipe, one card recipe and one block opener, and the same part is the same markup on every page that uses it.
- Each part has been seen empty, long, missing and many, and in each of its states, and none of them breaks the layout at 390px.
- A fix found on one page was made in the shared part, and the other pages that use it are still right.
- Where documentation was asked for, each pattern's entry names its content budgets, its states, when not to use it, and where it is used.
