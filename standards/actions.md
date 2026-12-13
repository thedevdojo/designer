# Actions

Buttons and button-like links: the primary call to action, its quieter companions, icon-only controls, small actions inside forms, and the rare destructive one. The thing to get right is rank — in any one view a visitor should be able to point to the single most important thing to press.

**Reach for this when:** a hero or closing call to action, a button pair, a header button, a pricing card's button, an arrow link, an icon-only control, a form's submit and its side actions, a delete or cancel-plan control, tap targets on a phone

## The thinking

A button is a claim about importance. One filled button says "this is the next step"; three say nothing. Most of the work is deciding what each action is allowed to be and demoting the rest — padding and radius come after.

A site also has one button recipe — radius, height steps, how the label sits, the hover answer — decided once and reused from header to footer. A difference between two buttons should mean a difference in rank, not in where the markup was written. When the design comes from a concept picture or a brand board, the radius is read off the buttons in the website mockup itself — not off a UI-kit panel drawn beside it, which often shows pills under a mockup whose buttons are gently rounded. The mockup is the site; one radius, measured there, on every button. More on working from a picture is in [building-from-a-comp](../reference/building-from-a-comp.md).

## Rank

| Rank | Treatment | Used for |
|---|---|---|
| Primary | `bg-foreground text-background`, or `bg-primary text-primary-foreground` when the brand leads with its accent | the one next step in the view |
| Secondary, outline | `border border-border-strong text-foreground hover:bg-muted` | the companion to a primary; most card and header buttons |
| Secondary, soft | `bg-muted text-foreground`, hover a step stronger | toolbars, inline form actions, chips that act |
| Ghost | `text-foreground` or `text-foreground/78`, no box, often with a trailing arrow | "Read the guide", tertiary links beside a pair |

- At most one primary per view. A view is what is on screen together: the first screen of the hero, a pricing row, a dialog. The hero and the closing call to action can both carry the primary because they are never seen at once; the header's button is the quieter one described in `site-header.md`. In a pricing row only the recommended plan's button is filled.
- Which primary a site uses is a brand decision made once. If the accent is the primary fill, that button is one of the viewport's three accent moments. A monochrome brand uses foreground and keeps the accent for a smaller detail.
- Equal choices get equal weight. Two options a visitor is really choosing between ("Monthly" and "Yearly", "For teams" and "For individuals") are two buttons of one rank, not a primary and a secondary. Two filled buttons side by side is a tell.
- An action repeated on every row of a list or table is a ghost or an icon button, not a row of outlined boxes; the row's content is the thing to see.
- A secondary is never the higher-contrast of a pair. A `border-foreground` outline with bold text beside a soft accent fill can outrank the primary by accident; squint at the pair and see which survives.
- If a primary has a border or ring at all, it is the same solid color as its fill (`border-primary` on `bg-primary`). A translucent hairline around a saturated fill turns muddy at the edge. Secondary buttons that carry a soft shadow take `border-border` — already low-alpha ink — rather than an opaque gray stroke, which looks dirty where shadow and border meet. Either way the button follows the page's single depth recipe.

## Size and padding

Two sizes per page is enough, and they should differ by at least 6–8px in height so the difference reads as a decision.

| Size | Typical box | Where |
|---|---|---|
| Compact | 32–36px tall — `px-3 py-1.5 text-sm/5` to `px-3.5 py-2 text-sm/5` | header, cards, inline form actions, inside drawn UI |
| Standard | 44–48px tall — `px-4 py-2.5` to `px-5 py-3`, `text-sm` to `text-base` | hero, closing call to action, form submit |

- Keep horizontal padding near one and a half times the vertical. At two-to-one a button looks inflated, and it eats the row at 390px once an owner lengthens the label.
- Height comes from line height plus padding, not a fixed `h-*`, so the label is centered by construction. Set an explicit line height (`text-sm/5`) and check optical centering with the brand's font — faces with tall ascenders sometimes want 1px more on top.
- With an icon, padding goes asymmetric. An icon carries its own internal whitespace, so the icon side gets less — down to the vertical padding value: `py-2 pl-2 pr-3` for a leading icon, `py-2 pl-3 pr-2` for a trailing one. Icons are `size-4` beside `text-sm`, `shrink-0`, `fill-current` or `stroke-current`, with a `gap-1.5` to `gap-2`.
- Labels do not wrap: `whitespace-nowrap`, with the pair allowed to stack (`flex-col sm:flex-row`) on a phone, where each button usually goes full width.

Inside a form, only the submit is a standard-size primary. Everything else that happens to be a button — upload a file, resend the code, add another row — is compact and secondary, and visibly shorter than the submit so the form still has one obvious ending.

## What the label says

- A verb and what happens, in two to five words: "Start free trial", "Book a table", "Download the report". "Submit", "OK", "Click here" and a reflexive "Learn more" say nothing ([copy](copy.md)).
- One action has one wording everywhere it appears: header, hero and close.
- A line of reassurance may sit under the primary: up to three true facts joined by middle dots, in `text-sm text-muted-foreground` ("14-day trial · No card · Cancel anytime").
- A trailing arrow belongs on a standalone go-somewhere link. An arrow on every button is template punctuation.
- Marketing buttons run 44–52px tall and app controls 32–40px ([app-screens](app-screens.md)); the two ranges do not mix on one page beyond the compact and standard pair below.

## Icon-only and touch

An icon-only control is a square box around a 16–20px glyph: `size-9` to `size-10` on desktop, `size-11` wherever a finger will use it, with `aria-label` and a `hover:bg-muted` fill so the hit area is visible when touched or hovered.

On a phone every action measures at least 44px on its own box — height for text buttons, both dimensions for icon buttons. Put the size on the element itself (`max-sm:min-h-11`, `size-11`) and does not extend the hit area with an invisible overlay child: an overlay spills onto neighboring controls, and review tooling measures the element's box, so it would still report a small target. If a 44px box looks too heavy, keep the box and shrink the visible fill inside it.

## States and danger

Every action has four answers: hover (a fill or color step, 150–200ms), active (`active:translate-y-px`, `active:scale-98` or a darker step — one recipe for every button on the page; see `foundations/motion.md`), a visible focus outline, and disabled (`opacity-50 cursor-not-allowed`, no hover, no press, and its reason in visible text nearby). A button that starts work has a fifth, busy: it keeps its exact width and its label, shows a spinner beside the label, carries `aria-busy="true"`, ignores further presses, and ends in a visible result ([states](states.md)). Focus is defined once in the global stylesheet — a 2px outline in the accent, or foreground on a monochrome brand, offset 2px — so it shows cleanly outside solid fills; do not add per-button `ring-*` utilities. Timing, easing and arrow nudges follow `motion.md`.

Destructive actions are rare on a marketing site (cancel a plan, delete an account, remove a row). They start life as a secondary — outline or soft, with the label or icon in a danger color — so that a dangerous control is never the most inviting thing on a settings page. It becomes a filled primary only in the view whose whole purpose is that action, such as the confirmation dialog, where "Delete account" is the one next step and "Cancel" is the secondary. The danger color is a role token added to the project's tokens (`--color-danger`), not a palette utility.

Friction scales with what can be lost. A reversible action (archive, remove from a list) runs at once and offers Undo for a few seconds, which is better than asking first. An irreversible one keeps a confirmation that names the thing and the consequence, with buttons that say what they do ("Delete project", "Cancel"). The most serious (deleting an account, a workspace) asks the visitor to type the name of what is being destroyed.

## Built for labels that change

Navigation is an `<a>`, an in-page action is a `<button type="button">`, and they share the same classes. Labels are sentence case and name the outcome, and the design has to hold when "Start free" becomes "Start your 14-day trial": no fixed widths, no label-dependent padding. An optional second button may be absent, and the first still sits correctly alone. In a repeated set such as plans, the filled button is chosen by data on the row (a `featured` flag), never by its position in the loop.

Use `text-background` on a `bg-foreground` fill and `text-primary-foreground` on `bg-primary`; `text-white` breaks on brands whose accent is pale.

## Check

- In each viewport-sized slice of the page, and in any dialog, at most one button is filled and no two filled buttons sit side by side; squinting at a pair, the primary is the one that survives.
- Every label says what happens when pressed, and one action has one wording across the page.
- A button that starts work is the same width idle and busy, and a disabled one neither presses nor hides its reason.
- The page uses at most two button heights, at least 6px apart, with one radius and one hover behavior.
- Buttons with an icon have visibly tighter padding on the icon side, and labels are optically centered.
- At 390px every button, arrow link and icon control measures ≥ 44px on its own box, and button pairs stack without clipping.
- Tabbing through the page shows the same focus outline on every action, clear of the fill.
- Any destructive control outside a confirmation view is a secondary; markup contains no palette utilities and no fixed button widths.
