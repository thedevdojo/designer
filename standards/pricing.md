# Pricing

A row of plans a visitor compares at a glance and chooses from. The thing to get right is the comparison: every plan is built from the same parts at the same heights, so the eye can travel sideways and the only thing that changes is the offer.

**Reach for this when:** laying out plan tiers, marking one plan as the recommended one, setting a price figure, lining up buttons or feature lists across columns, adding a monthly and yearly switch, deciding how many plans to show, an enterprise or custom tier, a feature comparison under the cards, pricing questions, a signed-in visitor's current plan

## The thinking

A pricing block is a table that happens to be drawn as cards. People read it across, not down: price against price, then the feature lists against each other. Anything that breaks the horizontal lines — a button that floats higher in one column, a badge that shoves one plan's name down, a card in a different color — turns one comparison into several separate reads.

The recommended plan therefore wins by a small margin, not by costume. It stays in the row with its siblings, on the same surface, and earns attention through the one filled button on the row and a short label. That is enough; the visitor's eye finds a single solid button among outlined ones in well under a second.

## The offer

- **Three plans is the usual answer.** Two when the product has one real upgrade; a free tier on top of three only when free users are a real audience of their own. Past four, a comparison table serves better.
- **Each plan says who it is for** in one line under its name ("For freelancers billing a few clients"), so the visitor chooses themselves rather than a price.
- **Order low to high,** left to right, the same way everywhere on the site, so the recommended plan reads against a real plan on either side. The higher plan must be one people actually buy; a tier that exists only to make the middle look cheap is a trick ([conversion.md](conversion.md)).
- **Show a price.** "Contact us" on every plan hides the fact the visitor came for. Publish at least a "from" figure someone really pays.
- **Enterprise is a row, not a card.** A custom tier without a public price sits under the grid as one full-width line — the name, what it adds ("SSO, an SLA, invoicing"), and an outlined "Talk to sales" — rather than a fourth card whose price slot says "Custom". It gets a card only when it has a figure.

## Emphasis

- The recommended plan carries the filled button (`bg-primary text-primary-foreground`, or `bg-primary text-primary-foreground` on a monochrome brand). Every other plan gets the outlined recipe (`border border-border-strong text-foreground`). One filled button per row also keeps the accent inside its budget of three per viewport.
- Its label ("Most popular", "Best for teams") sits on the same line as the plan name, pushed to the right, in the design's eyebrow style — `font-mono text-xs text-primary`, or a small `bg-primary/10` chip. Placed above the name it would push that card's name, price and list one line lower than its neighbors.
- The card keeps the `bg-card` of its siblings. A `border-border-strong` edge or a slightly deeper version of the page's one shadow is the most it needs. Flooding it with `bg-foreground` or the accent splits the row into one object and some leftovers, and spends the page's dark moment on a card.
- It stays a child of the same grid. Pulled out into its own block above or beside the others, it stops being comparable.

If the design wants the recommended plan to stand taller than the rest, give the grid thin spacer rows and let that card span them, while the others sit in the middle row. Negative margins collide with whatever sits above the block, and `scale-105` blurs text and knocks hairlines off the pixel grid.

```html
<ul role="list" class="grid lg:grid-flow-col lg:auto-cols-fr lg:grid-rows-[1.5rem_1fr_1.5rem]">
  <li class="flex flex-col justify-between bg-card p-8 lg:row-start-2"> … </li>
  <li class="flex flex-col justify-between bg-card p-8 lg:row-span-full"> … </li> <!-- recommended -->
  <li class="flex flex-col justify-between bg-card p-8 lg:row-start-2"> … </li>
</ul>
```

Drop the last spacer row to let it rise at the top only. This applies at the breakpoint where all plans share one row; below it the cards simply stack.

## Alignment across columns

- Each card is `flex flex-col justify-between` with exactly two children: one wrapper holding name, price, description and features, and one holding the button. Cards in a grid row are already equal height, so every button lands on the same line however long a feature list runs.
- When descriptions differ in length, the feature lists start at different heights. If that shows, make the cards subgrids (`row-span-4 grid grid-rows-subgrid` inside a parent that defines the rows) so name, price, description and list each share a track across the row.
- Feature rows are `flex items-start gap-3`. The check icon is 16px wide in a box one line tall (`w-4 h-lh shrink-0`), which centers it on the first line and keeps it there when a feature wraps to two.
- Checks are `text-muted-foreground` or `text-foreground`. A column of accent checks is eighteen accent elements in one viewport.
- Card padding, the gap between parts, and the divider above the list are identical in every card, including the recommended one.

## The price

| Part | Treatment |
|---|---|
| Figure | `font-display`, `text-4xl`–`text-5xl`, `text-foreground`, `tabular-nums`, tight tracking |
| Currency sign | roughly half the figure's size, `text-muted-foreground`, aligned to the top of the figure or sharing its baseline — clearly subordinate either way |
| Period ("/mo", "per seat, per month") | `text-sm text-muted-foreground`, on the figure's baseline |
| A word instead of a number ("Custom", "Free") | same face and size as a figure, no sign, no period |
| Billing note ("billed yearly") | `text-sm text-muted-foreground/80`, under the price, present in every card or none so the rows hold |

- **The billing switch** sits above the cards, aligned with them, and starts on the period most customers actually choose. When yearly is shown as a monthly figure, the billing note gives the real charge ("billed $288 yearly").
- **One way of saying the saving,** everywhere on the page: "Save 20%" in the switch and in every note, not "20% off" in one place and "two months free" in another. The figure is computed — (12 × monthly − yearly) ÷ (12 × monthly) — and rounded down.
- **A struck-through price** appears only when the higher price is one actually charged.

Tabular figures matter most with a monthly and yearly switch: both prices occupy the same width, so nothing in the card shifts when the figure changes. Render both values and show one; keep the transition inside motion.md's vocabulary.

## Under the cards

- **A comparison table follows the cards, never replaces them.** Rows are grouped under plain headings, the rows where plans differ come first, and after about fifteen rows the rest sit behind a descriptive expander ("Compare all 42 features"). Its build — row headers, drawn checks and dashes, the tinted recommended column — is in [data-display.md](data-display.md); its head row, with plan names and buttons, stays in view while the table scrolls.
- **Pricing questions come right after,** five to eight of them, in the buyer's words and about cost and risk: cancelling, refunds, what happens after the trial, what counts as a seat, changing plans, getting data out.
- **One line of terms** under the block's lede or under the grid ("14-day free trial on every plan · Cancel anytime"), not repeated in every card.

## Plan states

A pricing block in a product, or one drawn for a signed-in visitor, has states beyond the resting row.

- **Current plan:** the card's button is replaced by a quiet "Current plan" label in the button's slot, so the row still aligns, and the plans above it say what upgrading adds. A disabled button reading "Current plan" looks broken.
- **Hover:** a card that is wholly a link answers as one unit ([interaction](../foundations/interaction.md)); otherwise only its button responds. Focus sits on the button, never on the card alone.
- **Waiting:** the pressed button keeps its width and says "Opening checkout…" ([actions.md](actions.md)); the other plans' buttons stay usable.

## On a phone

Plans stack in the owner's order — no CSS reordering to float the recommended plan up, because the order is theirs to set. Buttons run full width at 44px or taller. The spacer-row and subgrid arrangements switch on only at the breakpoint where the plans sit side by side. Price figures can drop one step; currency and period keep their proportions.

## In practice

Plans and their features will be added and removed, so the layout has to hold for two plans or five and for a list of three features beside a list of fourteen. Let the column count come from the content — `grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]`, or the `grid-flow-col` row above — instead of a fixed `grid-cols-3`. Past four plans a comparison table serves better, but the grid still must not break.

Every plan is built from the same parts: name, price, period, description, an optional badge, the button, and the feature rows. Whether a plan is the recommended one is a property of that plan, never of its position in the row. Keep the figure and the dollar sign in separate elements, and print the sign only when the price is a number, so "Custom" stands clean. Stand-in prices are US dollars, written `$29`, `$1,240`. The billing switch is a `role="switch"` button whose guarded script rewrites `[data-price]` spans from `data-monthly`/`data-annual` attributes.

## Check

- Exactly one filled button in the row; every other plan's button is outlined, and all of them share a baseline.
- Plan names sit on one line across the row, with or without a badge.
- Currency sign and period are visibly smaller and quieter than the figure; figures are tabular.
- The recommended card has the same surface, padding and radius as its neighbors.
- Adding a fourth plan, or six more features to one plan, leaves buttons aligned and nothing overlapping.
- At 390px the cards stack cleanly with full-width buttons and no horizontal scroll.
- Plans run low to high, each says who it is for, and every plan shows a price or sits in the enterprise row beneath the grid.
- The billing switch starts on the common choice, the yearly billed total is shown, and the saving is worded one way and computed correctly.
- Any comparison table sits under the cards with the differences first, followed by questions about cost and risk.
- A signed-in visitor's current plan shows a label in the button's place, not a disabled button.
