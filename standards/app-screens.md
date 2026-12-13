# App screens

Dashboards, settings, admin panels and any screen someone works in rather than reads. The thing to get right: familiarity is the feature. The tool should disappear into the task, so the design lends its type, palette, density and one signature and leaves layout, navigation and controls conventional.

**Reach for this when:** building a dashboard, a settings page, an admin or account area, a data-heavy tool, or a drawn product visual that has to look like a real one.

## The thinking

A marketing page is seen once and has to persuade. An app screen is seen two hundred times and has to stay out of the way. So several marketing rules step aside here: the hero, the fold, the word budget, section rhythm, stand-in photography, reveals on load, a display face. What replaces them is density, consistency and state.

A person arriving on any screen is asking three things: where am I, what is the main thing here, and what can I do next. A screen that answers those at a glance is well designed before any styling.

## What the design lends, and what it does not

- **It lends** its typeface, its palette, its radius and density, and one signature: the object the tool is known by (the ledger, the timeline, the queue, the board), drawn with care.
- **It does not lend** novelty in layout, navigation or controls. Tabs, breadcrumbs, tables, a command palette and standard form controls beat invented ones.

## The shell

- A top bar by default. A sidebar is earned by more than about seven destinations; it collapses to a menu below about 960px.
- The current location is always marked ([navigation](navigation.md)), and the page title says where you are.
- One primary action per screen, in a consistent place.
- The first read is the tool's main object, not a greeting above four stat cards.
- A second neutral (`bg-muted` or the design's own) carries sidebars, toolbars and panels, so the working surface stays the lightest thing on screen.

## Type, color and density

- A fixed type scale in `rem` at a tight ratio (about 1.125–1.2): for example 12, 13, 14, 16, 18, 24. No fluid headings, no display face on labels, buttons or data. One family is often right.
- The accent marks the primary action, the current selection and state. Nothing else.
- Controls are 32–40px tall with a 44px hit area on touch; marketing controls are 44–52px. Mixing the two ranges on one screen is the defect.
- Tables before cards. A table may run wider than any prose measure.
- More than two elevations are available here if the stacking is real (surface, popover, dialog), each one step lighter on dark.

## Stat tiles

- Anatomy: label first, then the figure, then a change (an arrow, a signed value and what it is compared with: an up arrow icon, then "+4.2% vs last week"), and optionally a sparkline. In a dashboard tile the label leads; the figure-over-label order belongs to marketing stat rows.
- Three to five tiles. A wall of six gauges is the tell. Fewer, truer figures: one lead figure, one supporting chart, one table.
- Where down is good (churn, errors), the color flips and the arrow does not.
- No icon tile, no gradient, no trend arrow that nothing measured. Charts are in [charts](charts.md).

## Tables that are worked in

- A sticky head, sortable columns with `aria-sort`, and one row height per table: about 40px compact, 48 default, 56 roomy.
- Truncation is right here, with the full value reachable by focus as well as hover; long ids truncate in the middle.
- Row actions are visible at rest on touch, and may appear on hover and focus on a pointer.
- Selection, sort, filters, tabs and pagination live in the URL, so a view can be shared and Back works.

## States and motion

Every data region has loading, empty, error and full versions ([states](states.md)). Motion is state only, 150–250ms, nothing orchestrated, nothing on load.

## On a phone

Every control and table works at 390px: the column that names a row and the one that acts on it stay in view, the sidebar is a sheet, and nothing depends on hover.

## Check

- A newcomer can say where they are, what the main thing is and what to do next within a few seconds.
- The screen's first read is the tool's main object, not a greeting or a row of stat cards.
- Controls are 32–40px with 44px touch targets, in one size range across the screen.
- The accent appears only on the primary action, the current selection and state.
- Every table and list has an empty and an error rendering, and sort and filter state survive a reload.
- Each stat tile's change says what it is compared with, and there are five tiles or fewer.
