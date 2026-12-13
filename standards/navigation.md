# Navigation

Everything that moves a visitor between pages or views once they are past the header: side menus on docs and legal pages, tabs and pill switchers, category filters, and the previous/next controls under a list. The thing to get right is the current item — marked clearly, and marked quietly.

**Reach for this when:** a docs or help sidebar, a blog category row, tabs over a feature showcase, a monthly/yearly switcher, a table of contents, "you are here" styling, pagination under posts or changelog entries

## The thinking

Navigation is a list of places plus one fact: where you are. That fact should be visible at a glance without becoming the loudest thing in view. The loudest thing is the primary action, so the current item borrows from the quiet end of the palette — darker text, a soft fill, a thin rule — and leaves `bg-foreground` and `bg-primary` to buttons.

The second habit is stability. A menu is hovered constantly, and anything that changes an item's width or height on hover makes the whole list twitch. States are made from color and background, which cost no layout.

The header bar and its phone sheet have their own standard in `site-header.md`.

## Marking the current item

| Pattern | Rest | Hover | Current |
|---|---|---|---|
| Side menu row | `text-muted-foreground` | `text-foreground`, optional `bg-muted` | `text-foreground` on `bg-muted`, or `text-foreground` with a 1–2px `border-primary` rule on the leading edge |
| Underline tabs | `text-muted-foreground` over a shared `border-border` baseline | `text-foreground` | `text-foreground` with a 2px `border-foreground` (or `border-primary` if it is this viewport's accent moment) sitting on the baseline |
| Pill switcher | `text-muted-foreground` inside a `bg-muted` track | `text-foreground` | `bg-card text-foreground` with the page's hairline or soft shadow |
| Table of contents | `text-muted-foreground/80` or `text-muted-foreground` | `text-foreground` | `text-foreground` |

- Weight stays the same in all three columns. Going from regular to medium on the current row widens the word, and in a horizontal set that pushes every sibling sideways. Pick one weight for the component and let color carry the state.
- The current item is told to assistive technology as well: `aria-current="page"` on a link (which is what most "tabs" on a site are: links to pages or URLs), `aria-current="location"` on an in-page section link, and `aria-selected="true"` only on a real `role="tab"` inside a `role="tablist"`, which then owes arrow keys and a roving `tabindex`. Styling off that attribute (`aria-[current]:text-foreground`) keeps the visual and the semantic state from drifting apart.
- A solid accent or foreground block behind the current item competes with the primary button and spends the accent budget on wayfinding.

- In a pill switcher the track has 3–4px of inner padding, segments share one height and a radius concentric with the track, and selected is the strong change (a raised or reversed plate). Hover is visibly less than selected, so hovering the neighbor of the selected segment never looks equal to it.
- An indicator that slides between tabs moves by `translate`, never by animating `width` or `left`.

## Breadcrumbs, and state in the URL

- Breadcrumbs earn their row at three levels or deeper. They are a `<nav aria-label="Breadcrumb">` holding an ordered list, separators drawn by CSS, the current page last, unlinked and `aria-current="page"`, all in the quiet tiers. On a phone they collapse to a single back link to the parent.
- A view a visitor has shaped is in the URL: the selected tab, filters, sort, page number. Then it can be shared and bookmarked, Back works, and a reload keeps it. A tab panel can be linked to directly.
- A table of contents marks the section against one steady reading line near the top of the viewport, so the marker changes at the same scroll position going up and down, not on whichever observer fired last.

## Tabs that show a product

Tabs over a feature showcase reserve the height of their tallest panel, so switching never moves the page. Two to five tabs, every one real; the first is visible without script, and with scripting off every panel shows in order. Panels stay in the DOM. An auto-advancing tour stops for good at the first click or focus, and has a visible pause.

## Side menus

A side menu suits pages with depth — docs, a help center, a long legal set. Groups get a label in the page's eyebrow style; rows are `text-sm` or `text-[0.9375rem]` with `px-3 py-1.5` to `py-2`, so the hover fill has a shape; nesting is shown by indent and a `border-border` guide rather than by shrinking type. Keep the column narrow (14–17rem) and sticky below the header (`sticky top-24`).

On a phone a side menu cannot simply disappear. Below `lg` it becomes a disclosure at the top of the content — a full-width `border-border` button showing the current page's name that opens the same list — or a sheet. The desktop column is `max-lg:hidden`, the phone control `lg:hidden`, and rows in the phone version are ≥ 44px tall on their own box.

## Horizontal sets

Tabs, category rows and pill switchers share one failure: an owner adds two more items and the row bursts out of its container. A horizontal set never wraps to a ragged second line and never widens its parent. Give the row `flex overflow-x-auto` with `whitespace-nowrap` and `shrink-0` on the items, hide the scrollbar if the site does that elsewhere, and let the row bleed to the screen edge on a phone (`-mx-6 px-6`) so a half-visible item signals that there is more. The parent in a grid or flex layout needs `min-w-0`, or the scroll container will refuse to shrink.

A switcher with two or three short options (Monthly / Yearly) can be a fixed pill track, because its length is bounded by design. A category list is unbounded and always gets the scrolling treatment.

Icons in tabs are all-or-nothing, and a data-driven set cannot promise every row has one, so text-only is the default for anything fed by a list of entries.

## Pagination

Two shapes cover marketing sites. Older/newer links alone (blog, changelog) — a pair of secondary buttons or text links at the two ends of a `border-border` rule, each naming its direction. Or numbered pages flanked by previous and next.

- On a phone the numbers go and previous/next stay: `max-sm:hidden` on the number list, with an optional "Page 3 of 12" in `text-muted-foreground` between the two controls. Seven 32px squares are neither tappable nor useful at 390px; two ≥ 44px controls are both.
- The current page number follows the table above — `text-foreground` on `bg-muted`, not an accent block — and carries `aria-current="page"`. Numbers are `tabular-nums` with a fixed square box (`size-9` or `size-10`) so 9 and 10 occupy the same space.
- Long ranges collapse to first, last and a window around the current page with an ellipsis in `text-muted-foreground/80`. A disabled previous on page one stays in place at `text-muted-foreground/80` rather than vanishing, so the control does not shift between pages.

## Built for lists that change

Side menus, category rows and tab sets are almost always a list of entries, so their length and labels belong to whoever edits the content. Branch on data, not on place: a row is a group when it has children (an empty list of children is no group), a tab is current when its key matches state — never because it is first. Tab panels keep their state in `data-*` attributes that a small script reads. Render each list once: the phone version of a menu is the same list restyled with responsive utilities inside a disclosure, not a second copy that drifts from the first. Focus is handled globally by the `:focus-visible` outline in the global stylesheet; do not add per-item rings.

Any transition on a tab indicator or panel swap follows `motion.md` (150–250ms on the ease tokens, resolved under reduced motion).

## Check

- The current item is identifiable in a grayscale screenshot, and it is not the highest-contrast filled shape in the viewport.
- Hovering along a menu or tab row moves nothing; computed `font-weight` is identical across rest, hover and current.
- With three extra items added to a horizontal set, the page has no horizontal scroll at 390px and the row scrolls inside itself.
- A docs or help page at 390px still offers its full menu through a control with ≥ 44px rows.
- Under `sm`, pagination shows previous and next only, each ≥ 44px tall; page numbers are tabular and equal-width.
- The current link carries `aria-current`; `aria-selected` appears only on real tabs inside a `tablist`, and those move with the arrow keys.
- Switching a showcase tab does not change the page's height, and reloading keeps the selected tab, filter and page.
