# Interaction

What a page does under the cursor and the thumb: which elements respond, how they respond, and how a visitor can tell before trying. The one thing to get right is honesty — everything that reacts can be used, and everything that can be used reacts.

**Reach for this when:** adding a hover to a card, link, row or logo, a page feels dead under the cursor, a page feels twitchy because everything lights up, deciding whether a whole card or only its link is the target, adding any `transition-*` class, checking states on a phone where hover does not exist.

## The thinking

A hover state is a promise. When a surface brightens as the pointer crosses it, the visitor learns "this does something," and clicks. If nothing happens, the page has lied, and they stop trusting its other signals. The opposite failure is just as real: a link that gives no answer feels broken even though it works, and a page that is dead under the cursor feels unfinished. So the rule runs both ways: the set of interactive elements is exactly the set that responds.

Feedback is proportionate. A text link changes color, a button shifts a step in tone, a card that is one large link may lift a pixel or two and nudge its arrow. Nothing on a marketing page needs to bounce.

## What responds

| Element | Responds? | The answer |
|---|---|---|
| Links, buttons, nav items, dropdown rows, `<summary>`, form controls | Always | hover, `active`, and the global `focus-visible` ring |
| A card that is wholly a link | Yes, as one unit | the card is the `group`; its border, surface or arrow answers — not three children independently |
| A card that merely contains a link | Only the link | the card stays still; a hovering card with one small live target inside is the classic false promise |
| Wordmarks in a logo strip | Only if they link somewhere | `text-muted-foreground/80` to `text-foreground`; if they are not links, they rest |
| Static content: stat tiles, feature rows, testimonial cards, images, table rows that go nowhere | No | nothing — no tint, no lift, no pointer cursor |

If a static card feels lifeless, the cure is in its content or composition, not a hover that pretends it is a control. A drawn product mock is the one place non-functional UI appears: its buttons and rows are pictures, so they take no hover and no pointer cursor.

## Looking clickable before the hover

Hover is a confirmation, not the discovery mechanism — on a phone it never fires. A visitor should be able to pick out the live elements in a still screenshot.

- Links inside running text are distinguishable at rest by underline or by `text-foreground` weight against `text-foreground/78` copy, not by color shift on hover alone.
- A standalone text link carries an arrow or sits where a link is expected (nav, footer column, end of a card). The arrow is the same glyph and size everywhere.
- Things shaped like buttons are buttons or links. A pill-shaped label that is only a tag should not share the button recipe; give it `bg-muted`, `text-muted-foreground`, a smaller size, and no hover.
- When a whole card is the target, stretch one real link over it (`after:absolute after:inset-0` on the title's anchor, `relative` on the card) so there is one focus stop and the card's accessible name is its title.
- Tap targets are 44px on a phone, reached with padding on the control, not larger type.

## States

- **Hover** is a one-step move within the token set: `text-muted-foreground` to `text-foreground`, transparent to `bg-muted`, `border-border` to `border-border-strong`, `bg-primary` to `bg-primary/90` or, better over mixed grounds, to a darker shade the design derives once ([color.md](color.md)). Hover raises contrast, never lowers it. One signal per element: a color step, or a small lift on a control that keeps its color, not a tint and a lift and a shadow and a zooming picture together. The accent is budgeted; hover is rarely where to spend it beyond link color.
- **Active** is the pressed answer, usually a half step further than hover or a return toward rest. It matters most on touch, where it is the only feedback before navigation.
- **Focus** comes from the stylesheet's single global `:focus-visible` rule; blocks neither remove it nor restate it with `ring-*`. Check it on `bg-foreground` and `bg-primary` too.
- **Current and open** states (`aria-current="page"`, `aria-expanded`, `data-open`) are styled from the attribute, so script only flips the attribute and the look cannot drift from the semantics.
- **Disabled** controls lose their hover answer along with their contrast, and their reason is in visible text nearby ([states](../standards/states.md)).
- **Loading, selected, invalid** are states too. A control is finished when every state it can be in has been looked at.

## Pointer, touch and keyboard

- **Hover exists only where hover exists.** Tailwind's `hover:` already applies only on devices that can hover; hand-written `:hover` rules go inside `@media (hover: hover)`, or they stick after a tap.
- **Anything revealed on hover is visible at rest on touch**, and reachable by focus: row actions, a card's secondary link, a caption over a picture. Nothing essential is hover-only.
- **The tap flash is themed or removed** (`-webkit-tap-highlight-color: transparent`) only when the control has its own pressed state.
- **Custom touch controls survive real gestures.** A slider or a swipe row sets `touch-action` so the page does not scroll under it, handles `pointercancel`, and has a click or key alternative for everything a drag does.
- **Every pointer path has a keyboard path**, and focus is always visible ([accessibility.md](accessibility.md)).

## Transitions

Timing, easing and travel limits are set in the timing table in [motion.md](motion.md); use it and do not invent values here. How to choose among them — which curve for which direction, how fast an answer must be, how a press should feel — is there too. What this file adds is scope:

- Hover changes are eased, plain color changes included — the timing table gives them a short duration so the page settles instead of flickering.
- Name the properties that change: `transition-colors`, or `transition-[translate,fill]` for an arrow that moves and darkens. `transition-all` animates things you did not mean to, including layout on resize.
- Movement on hover uses `translate` and stays within the timing table's small limits; it never changes layout, so neighbors do not shift.
- A transition sits only on elements that have a state to move between. A `transition-*` class on static content is residue from a copied block; remove it.
- Under `prefers-reduced-motion` travel stops and color and opacity changes stay, short; a stylesheet that declares transitions carries that guard.

## In practice

- Whether a card is a link is decided by whether it has a destination: a card with one renders as an anchor and gets the hover; a card without one renders as a plain element and gets none. Put the hover classes on the anchor, not on a shared wrapper, so a card whose link is removed does not become a hovering dead card.
- Hover targets in repeated rows cannot depend on position or count. Use `group` on the row and `group-hover:` on its parts.
- Dropdowns and the mobile sheet share one script mechanism per page (hover intent, click for touch, Escape, outside click — see [motion.md](motion.md)). Do not add a second; state a script needs lives in `data-*` attributes it reads.
- Hover colors are token utilities like everything else: `hover:bg-muted`, `hover:text-foreground`, `group-hover:fill-foreground`.

## Check

- Moving the pointer across the page, every element that changes can be clicked, and every link, button and summary changes.
- In a still screenshot with no pointer, a newcomer can point to every link and button.
- No stat tile, testimonial, static feature card or mock UI shows a hover effect or a pointer cursor.
- Tabbing through the block shows a visible ring at every stop, one stop per card, in reading order.
- `grep -n "transition-all" <block>` prints nothing, and each `transition-*` class is on an element with a hover, open or active state.
- At 390px every target is at least 44px and nothing is reachable only through hover: actions revealed on hover on desktop are visible at rest on touch.
- No element answers a hover with more than one signal, and no picture zooms or rotates inside its card on hover.
