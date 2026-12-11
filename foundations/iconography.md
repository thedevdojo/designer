# Iconography

Icons on a page are small inline SVGs from a single family, sized to the text they sit beside and colored by the same tokens as that text. The one thing to get right: an icon is drawn for a size, and it is shown at that size.

**Reach for this when:** adding a checkmark to a feature list, an arrow to a link, glyphs to a nav dropdown or a footer social row, an icon looks too heavy, too thin or a pixel low beside its label, mixing icons from two sources, cleaning up pasted SVG.

## The thinking

An icon is a piece of type. It has a weight, an optical size and a baseline relationship with the words next to it, and it looks wrong for the same reasons a mismatched font looks wrong. Two families on one page — one rounded and 2px, one sharp and 1.5px — read as two designers. One outline icon stretched from a 24-unit grid down to 16px arrives with a hairline stroke beside a neighbor whose stroke is full weight. Most icon problems are consistency problems, and they are solved by choosing a family and a size per context and then not deviating.

The second idea is restraint. An icon earns its place by speeding up recognition — a check in a plan's feature list, an arrow that says "this goes somewhere." It is not decoration for a heading that was fine without it, and it is never an emoji.

## Which family

1. **The project's own set first.** If the site, its framework or its component library already has an icon family, every new icon comes from it, at its stroke and its sizes. Do not add a second family because one glyph is missing; pick the nearest glyph in the set or draw one to match.
2. **For a new site with none, the bundled fallback**: forty [Lucide](../assets/icons/README.md) outlines, pasted inline. Include only the icons the site uses.
3. **Integration marks are not icons.** A real company's logo (GitHub, Stripe, Slack) appears only where that integration is the content, in that company's own mark and within its brand terms, kept visually apart from the UI icons. It is never used to imply a customer, a partnership or an endorsement, and never sits in a "trusted by" row unless the brief supplied that relationship ([social proof](../standards/social-proof.md)).

## One family, drawn for its size

The range is 16–20px at a rendered stroke of about 1.5px, one family, never mixed.

| Context | Size | Grid (`viewBox`) |
|---|---|---|
| Inline with `text-sm` or `text-base` copy: checklists, feature rows, table cells, link arrows, anything inside a drawn product mock | `size-4` | `0 0 16 16` |
| Nav and dropdown rows, a standalone icon leading a feature title | `size-5` | `0 0 20 20` |
| The brand mark in the header, social glyphs in the footer | `size-5`–`size-6` | `0 0 20 20` or `0 0 24 24` |

- A family drawn on one grid for every size, as Lucide is on 24 units, keeps its `viewBox` and sets `stroke-width` per size so the rendered weight stays constant: `2.25` at `size-4`, `1.75` at `size-5`, `1.5` at `size-6`. The table in [assets/icons](../assets/icons/README.md) has the values.
- A family that ships a separate drawing per size (a 16px set and a 20px set) is matched grid to class. A path drawn on 24 units and displayed at 16px with its stroke left alone arrives at two-thirds weight; displayed at 32px it turns clumsy. If an icon feels too small, the answer is the family's larger drawing or a corrected stroke, not a bigger class on the same path.
- Stroke or fill is a family-level choice. Outlines carry `stroke-width="1.5"` with round caps and joins; at 16px many families switch to solid shapes because a 1.5px outline has no room to describe anything. Follow the family: its 16px set at 16, its 20px set at 20. What you avoid is an outline icon and a solid icon doing the same job in the same list.
- Every arrow on the page is the same arrow, the same size. Every check is the same check.
- Icons go beside their text with nothing behind them. A tinted circle or rounded square under each feature icon is one of the quickest ways to make a block look machine-made. If a feature row needs more presence, give it to the title.
- Not every block needs icons. A page where each section opens with a decorative icon, or every feature gets one because features usually do, has spent recognition on nothing. An icon that could be swapped for any other without loss is removed.

## Sitting with text

- Beside a single line, give the SVG `h-lh` along with its size class. The icon's box becomes one line-height tall, so it centers on the first line of text by construction, at whatever type size the parent sets — no `mt-0.5` nudges that break when the font changes.
- Beside a label with a description under it, the row is `items-start`. Centering the icon against the whole two- or three-line group leaves it hanging between the lines; it belongs to the label.
- In any flex row the icon takes `shrink-0`, so a long string wraps or truncates instead of squeezing the glyph.
- Gap to the label: `gap-2` at `size-4`, `gap-3` at `size-5`. Keep it the same across a list.
- On a phone, an icon that is itself the tap target (a social link, the menu toggle) sits in a 44px hit area; the glyph does not grow, the padding does.

```html
<li class="flex items-start gap-3">
    <svg viewBox="0 0 16 16" class="h-lh size-4 shrink-0 fill-muted-foreground/80" aria-hidden="true">…</svg>
    <div class="min-w-0">
        <p class="text-base/7 font-medium text-foreground">Unlimited projects</p>
        <p class="text-base/7 text-muted-foreground">Start as many as you like; archive the ones you finish.</p>
    </div>
</li>
```

## Color

Icons at rest are a tier quieter than their label: `text-muted-foreground/80` beside `text-muted-foreground` or `text-foreground/78` text, `text-muted-foreground` beside `text-foreground`. On hover the icon follows its link to `text-foreground`. The accent is budgeted to three elements per viewport, so a column of accent checkmarks spends it all; use `fill-muted-foreground/80` or `fill-foreground` and keep the accent for the call to action.

There are two correct ways to color an SVG, and one way to get it wrong:

- **Inherit.** Put `fill="currentColor"` (or `stroke="currentColor"`) on the shape and let the text color of the parent drive it. This is the right default for the brand mark, social glyphs, and any icon inside a link or button, because it follows hover and sits correctly on `bg-primary` (`text-primary-foreground`) or `bg-foreground` (`text-background`) without extra classes.
- **Address it directly.** Leave the attribute off and use a token utility on the SVG: `fill-muted-foreground/80`, `stroke-muted-foreground`, `group-hover:fill-foreground`.
- Doing both on one element is the mistake. The class quietly overrides the attribute, the markup now says two things, and the next edit changes the wrong one. If you want inheritance expressed as a class, that is `fill-current` / `stroke-current`.

## SVG hygiene

- Keep `viewBox`; drop `xmlns` (only a standalone `.svg` file needs it), `width`/`height` attributes (the size class decides), editor metadata, empty groups and `id`s nobody references. Duplicate `id`s across repeated icons break gradients and clips.
- No color literals anywhere in the markup — not in `fill`, `stroke`, `stop-color` or `style`. Gradient stops take a token: `class="[stop-color:var(--primary)]"`.
- Decorative icons, which is nearly all of them, get `aria-hidden="true"`. An icon that is the only content of a link or button leaves the SVG hidden and puts the name on the control with `aria-label`.
- State changes come from variants on the class (`group-hover:`, `data-open:`, `aria-expanded:`), not from swapping attribute values in script.

## In practice

- Paths come from the page's one family, pasted inline, unless the project already renders icons through its own component. Only the icons in use ship. The brand mark is the exception: the owner's own, or drawn for this site as in [marks](../reference/marks.md), and the same mark in the header, the footer and the favicon.
- When the SVG itself may be swapped later, size and color classes go on a wrapper you control (`class="size-5 shrink-0 text-muted-foreground/80 [&>svg]:size-full"`), since a replacement SVG will not carry them.
- Icons inside a repeated row must look right for any row count and any label length: alignment by `h-lh` and `items-start`, never by a margin tuned to today's text.
- Inside a drawn product window the same rules hold at the smaller scale: 16px icons, `text-muted-foreground/80` at rest, one family — a mock with mixed icons stops looking like a product.

## Check

- Every icon comes from one family — the project's own where it had one — and shares one rendered stroke weight and corner style; arrows and checks are identical wherever they recur.
- Each SVG's size class equals its `viewBox` (16 → `size-4`, 20 → `size-5`, 24 → `size-6`), or a single-grid family carries the `stroke-width` for its size; nothing in running UI is larger than 20px except the brand mark and social glyphs.
- Beside multi-line text, the icon's center sits on the first line's center.
- No feature icon sits in a tinted circle or tile; no emoji anywhere; no block carries icons only because blocks usually do.
- Any real company's mark names a real integration the brief supplied, and none implies a customer or an endorsement.
- `grep -n 'fill="#\|stroke="#\|xmlns=' <block>` prints nothing, and no element has both `fill="currentColor"` and a `fill-*` class.
- Icon-only controls have an accessible name and a 44px hit area at 390px.
