# Responsive

One set of content, one grid and one set of components, re-composed for every width from a 320px phone to a wide desktop. [layout.md](layout.md) sets the rules for the container and the phone-to-desktop basics; this file goes deeper into how each kind of thing adapts. The one thing to get right: design the smallest screen first and set each width's values by hand, because type, spacing and components do not scale down in proportion.

**Reach for this when:** a desktop design is being made to work on a phone, choosing where a breakpoint goes, headings that wrap to four lines at 390px, buttons that feel zoomed rather than small, a wide image that turns to mush on a phone, content that might be hidden on small screens, checking a page across the whole range of widths.

## The thinking

A small screen forces the question a big one lets you skip: what matters most? Answer it at 390px, with one column and a thumb, and the desktop layout becomes a matter of adding room. Go the other way and the phone gets whatever is left after the desktop composition is squeezed: columns too thin, a sidebar crushed into a strip, nav out of line with content.

Nothing scales linearly. A headline that is 2.5 times the body on a desktop is four lines of shouting on a phone at the same ratio. A button with padding in `em` just looks zoomed when it gets smaller. Margins that are generous at 1440 eat a third of a phone. So each breakpoint is a set of decisions, not a multiplier. And it is one system throughout — same tokens, same faces, same recipes — so the phone and the desktop are recognizably the same site.

## Content first

- Rank the content before laying anything out. Read the page as a single column top to bottom: that is the phone view, and it should be the order of importance.
- Source order is visual order at every width. Stacking position comes from the markup, not from `order-*` or `flex-col-reverse` that make the screen and the screen reader disagree. If the phone wants a different order than the desktop, the markup follows the phone and the desktop arranges it with grid placement.
- Hide only what genuinely doesn't fit, and only secondary material. Core content is reordered or folded into a disclosure, not removed. When something is hidden below a width, that is a decision written into the markup (`max-md:hidden`), not an accident of overflow.
- Keep important actions visible. People don't use what they can't see.
- Design for long and missing content at every width: the headline twice as long, the optional image absent, the list of two and of nine.

## Where breakpoints go

- Tailwind's `sm:` `md:` `lg:` `xl:` are where to look first, but the real breakpoint is where the content breaks: lines get too long, cards get too wide, a row runs out of room. If a block needs a change at a width the defaults miss, use the nearest default or a container query, not a bespoke pixel value per block.
- Device widths are sanity checks, not targets. Drag the window slowly across the whole range; most layout bugs live between the named sizes.
- At each breakpoint restate the values that change — column count, gap, block padding, heading size, component padding — rather than deriving them from the step below.

## Type across widths

[type.md](type.md) owns the sizes; these are the rules for how they move.

- Big type shrinks faster than small type. The ratio between headline and body is smaller on a phone than on a desktop. Display sizes use `clamp()` or per-breakpoint sizes, never a multiple of the body size.
- Body copy does not shrink on a phone (16px at minimum, as type.md says), and labels and captions stay at their size. Only headings take the reduction.
- Confirm the longest real headline wraps to two or three lines at 390px. If it can't, the phone size is too big for the content, not the other way around.
- Sizes are in `rem` so the reader's font setting and zoom still apply; breakpoints are still set by hand.
- On a phone, body copy at 16px on a 390px screen gives around 40 characters a line. That is fine; don't shrink the type to chase a desktop measure.

## Spacing and components across widths

- Outer spacing shrinks more than inner spacing. Block padding and grid gaps step down on a phone (the ranges are in [rhythm-and-variety](../principles/rhythm-and-variety.md)); the gap between a title and its text, or a label and its value, stays the same.
- Component padding is set per size, not in `em`. A small button is not a large button zoomed out; it has its own tighter padding from the scale.
- Things with an ideal width — a sign-in card, a form, a pricing pair, an article column — get a `max-w-*` and shrink only when the screen is narrower than that. A column span makes them wider on a tablet than on a desktop.
- Things with a fixed job — a rail, an avatar, a sidebar — get fixed widths on wide screens and move, not shrink, on narrow ones.
- Wide screens are not a reason to fill them. Content that needs 600px gets 600px; narrow content on a wide screen gets a second column for supporting text rather than being stretched.
- Narrow screens kill the contrast between text and margin. Keep some of it on purpose: a lede held to a shorter measure than the body, a rule or a small mark in the leftover space.
- Reusable pieces respond to their slot with container queries, as [layout.md](layout.md) describes; page structure responds to the viewport.

## Navigation across widths

- Show the links when they fit. Collapse to a menu button only when they don't; the sheet itself is in [site-header](../standards/site-header.md).
- The close control sits exactly where the open control was, so the second tap lands where the first did.
- Each pattern needs its own small-screen answer, decided when it is designed: tabs become a scrolling row or a select, a breadcrumb shows its last two steps, a carousel becomes a swipeable strip, a lightbox goes full screen.
- A horizontal strip on a phone lets the next item peek past the edge. A row clipped exactly at the screen edge looks complete, and people miss the rest. Use `snap-x snap-mandatory` with each item `snap-start` and a width under 100%, such as `w-[85%] shrink-0`.

## Input across widths

- Touch has no hover. Anything that appears on hover also appears on focus and is visible without either on touch; wrap hover-only refinements in `@media (hover: hover)` (Tailwind v4's `hover:` already does this).
- Frequent actions are large and near the thumb; dangerous ones are smaller and further away.
- On a phone, a pair of buttons stacks full width with the most important on top, unless the pair fits side by side at 44px with room to spare. Sizes and target rules are in [actions](../standards/actions.md).
- Tiny controls get replaced, not shrunk: stacked spinner arrows become separate − and + buttons at full target size.
- Link text names its destination. "Click here" is wrong for touch, keyboard and voice alike.

## Images across widths

[imagery.md](imagery.md) sets ratios and edges; these are the width-specific parts.

- Don't shrink a detailed screenshot or a drawn product window until its text is a few pixels tall. Use a smaller layout of the same UI, a crop of the important part, or a simplified drawing at 390px.
- A wide scene whose subject dies at phone width gets a separate phone crop through `<picture>` with a `<source media>`; a single-subject image gets one crop and `srcset`/`sizes` for resolution.
- Icons and logos are drawn for their size. A mark scaled up from 16px looks chunky; one scaled down from 128px turns to mush.
- Images below the first screen take `loading="lazy"`; every image keeps `width` and `height` so nothing jumps.

## In the project

- Phone classes are the unprefixed ones; prefixes only add. A block whose unprefixed classes describe the desktop and whose `max-sm:` classes patch the phone was designed the wrong way round.
- Owners add content after you leave. Check each block at 390px with the longest headline, the most list items and the missing optional parts, not only with today's copy.
- Test in a real browser at random widths, at 320px, and at 200% zoom; then on a real phone for legibility, targets and the keyboard covering fields.

## Check

- At 390px the page reads in order of importance, and nothing essential is missing that the desktop shows.
- The DOM order matches what is seen on screen at every width; no `order-*` reshuffles meaning.
- Dragging the window slowly from 320px to 1600px, no layout breaks between breakpoints.
- Headlines are visibly closer to body size on a phone than on a desktop, and body text is the same size at both.
- Ideal-width elements use `max-w-*` and are never wider on a tablet than on a desktop.
- Horizontal strips show part of the next item at the edge.
- No information or action is reachable only by hover.
- No screenshot or drawn window renders text too small to read at 390px.
