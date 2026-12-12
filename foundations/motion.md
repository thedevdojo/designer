# Motion

How things move on a page: which direction of change gets which easing, how long an answer may take, how much a surface may deform, how many things may move at once. The durations, easings and the reduced-motion rule are the timing table below; take every value from it. The rest of this file is the judgment that picks among those values. The one thing to get right: motion answers the visitor or introduces the page, and in both cases it is over before they have to wait for it.

**Reach for this when:** adding a reveal, a cascade, a dropdown, a sheet, a toggle, a tab indicator or a hover that moves; a page feels slow although it loads fast; a page feels busy or "animated"; a press gives no feedback on a phone; two blocks animate differently for no reason; something slides under the header or over a dropdown; a form submits and the page goes quiet; a region loads or a toast confirms something.

## The thinking

Motion on a marketing page has two jobs. It **answers** — the visitor did something, and the page confirms it, at once. And it **introduces** — content arrives in an order that tells the eye where to start. Everything else is decoration: parallax on every block, floating blobs, typewriter headlines, shimmer on buttons, count-ups on every stat, hover effects that move layout.

The two jobs run on different clocks. An answer is measured against the visitor's patience: it starts on the same frame as the action and is finished before they would think to act again. An introduction is measured against reading: it may take most of a second, because nobody is waiting on it, but it happens once and then the page is still.

Motion is also part of the page's one system. A visitor cannot name a duration, but they feel two buttons that respond at different speeds the same way they feel two grays that almost match.

## The timing table

Every duration and curve on the page comes from this table. Two easing tokens carry it: `--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1)` and `--ease-spring: cubic-bezier(0.16, 1, 0.3, 1)`.

| Moment | Duration | Easing | Notes |
|---|---|---|---|
| Hover color / opacity | 150–200ms | `ease` or `--ease-out-quart` | `transition-colors duration-200` |
| Press (`:active`) on a button or button-like link | 100–150ms | `ease` or `--ease-out-quart` | `active:translate-y-px` or `active:scale-98`, never below 0.97; one recipe for every button on the page |
| Hover transform (lift, arrow nudge) | 200–250ms | `--ease-out-quart` | ≤ 2px lift, ≤ 0.5rem arrow travel, scale ≤ 1.02 |
| Dropdown / popover open | 220–250ms | `--ease-out-quart` | opacity + a few px of translate + scale 0.98 → 1; origin at the trigger |
| Dropdown close | 150–180ms | `ease-in` or same ease | exits are faster than entrances |
| Mobile sheet | 280–320ms | `--ease-out-quart` | translate −8px + opacity; lock body scroll |
| Accordion (`<details>`) | 300–350ms | `--ease-out-quart` | `interpolate-size: allow-keywords` + `::details-content` — the one sanctioned height animation |
| Scroll reveal | 700–900ms | `--ease-spring` | opacity 0→1, translate 18px→0, an optional blur 6px→0 |
| Arrival cascade (hero) | 70ms steps, ≤ 6 steps | `--ease-spring` | `.reveal-1 … .reveal-6` delays |
| Marquee / ticker | 30–60s loop | `linear` | pause on hover; hide under reduced motion |
| Number count-up | 900–1400ms | `--ease-out-quart` | only on a signature stat; final value in the markup |
| Page navigation | 220ms | `ease` | `@view-transition { navigation: auto }` |

Hover intent for menus: open after 50ms, close after 180ms, so diagonal travel into the panel never slams it shut. Click toggles for touch; Escape and outside clicks dismiss; focus inside holds it open.

`prefers-reduced-motion: reduce` short-circuits all of it: everything is visible, still and instant.

## Answers are fast, introductions may breathe

- **An answer starts within about 100ms.** That is the window in which a response still reads as caused by the action; past it the visitor wonders whether the tap landed and taps again. The pressed state is what lands in that window, even when the result itself takes longer: acknowledge now, deliver next (see *Waiting*, below).
- **An answer to a click, tap, key or hover finishes within about 300ms.** Hovers, presses, dropdowns, toggles, tab changes and the page swap all sit well inside that in the timing table. Only a surface that travels a long way — the mobile sheet, an accordion's height — runs to the top of its range, and never past it. If an answer feels weak, make the change clearer, not longer.
- **The slow figures belong to introductions only**: the scroll reveal, the hero's arrival, a count-up on the one signature stat. Never borrow a reveal's duration for something the visitor triggered. A dropdown that opens over 700ms is a dropdown that feels broken.
- **How often it happens sets how much it may move.** What a visitor triggers many times in a visit — crossing the nav, switching tabs, flipping the pricing toggle — gets a color or opacity change at the short end of the table's hover range and no travel. Richness is for what happens once: the hero's arrival, the signature beat, a form's confirmation. A flourish that charms on the first hover is a tax by the tenth.
- **Motion is never the only signal.** Whatever a transition says is still true, and visible in a still frame, once it has finished: the selected plan stays marked, the copied button says so, the open row keeps its turned caret. A state that can only be read while it moves cannot be read under reduced motion at all.
- **A large change that snaps is the opposite failure.** Where content is replaced in view — a tab's panel, the prices under a toggle, a form giving way to its confirmation — a short cross-fade (opacity only, in the hover range) tells the eye that something changed and where. A jump cut of a whole region reads as a glitch.
- **Nothing the visitor needs waits on an animation.** A button is clickable while it is still arriving; text is readable before its cascade ends; the next page's content is not held back for an exit. Input is never blocked by a transition: a second click during one acts at once and turns the motion round, it never queues behind the first. When in doubt, shorten the travel before the duration: 18px of rise reads as arrival, 60px reads as a slide show.

## Waiting is a different job

Some answers cannot be finished in 300ms: a form posts to a server, a region fetches its content. The motion rules above still govern the press; what the visitor sees while they wait depends on how long the wait is. [Feedback and states](../standards/feedback-and-states.md) owns the content of each state; this is its timing.

| The wait | What shows | Why |
|---|---|---|
| Under about 1s | Nothing beyond the pressed state, then the result | An indicator that flashes for a fraction of a second reads as a glitch. If one is wired, start it after a short delay so a fast reply never shows it |
| About 1–10s | For an action: the button keeps its width, its label changes ("Sending…") and a small spinner sits inside it, and repeat presses are ignored. For a region: a skeleton in the shape of what is coming | The visitor knows it heard them and roughly what will arrive; their attention stays on the task |
| Past about 10s | Determinate progress — a bar with a percentage or "Step 2 of 3" — and permission to leave, with a word on how they will hear it is done | Attention is gone by then; an endless spinner looks like a hang |

- **A loading region holds its final size.** The skeleton is drawn at the dimensions of the content it stands for, in `bg-muted` blocks at the page radius, so the content swapping in moves nothing. Its pulse counts as the progress indicator that *Once*, below, allows to loop; keep it slow, about a two-second cycle, so it reads as waiting rather than alarm.
- **The result arrives with the cross-fade above,** not a jump: a form gives way to its confirmation, a skeleton to its content.
- **A toast's clock is the visitor's, not the animation's**: it stays about five seconds, longer with an action such as Undo, and pauses while hovered or focused. What belongs in a toast and what does not is in [feedback and states](../standards/feedback-and-states.md).
- **Failure is plain.** An error is one state change — edge, icon, message — and never a shake loop or a bounce. Celebration, if the page has any, belongs to a success, never to an error, money taken or something deleted.
- Under reduced motion the skeleton holds still and the spinner gives way to the label alone ("Sending…"), which already says everything the spin did.

## Easing follows the direction of the change

| The change | Curve | Why |
|---|---|---|
| Something **enters** — a dropdown opening, a reveal, a sheet, the hero cascade | Decelerate: `--ease-out-quart`, `--ease-spring` | It arrives quickly and settles, so the response is felt at once and the landing is gentle |
| Something **leaves** — a dropdown closing, a sheet dismissed | Accelerate (`ease-in`), and shorter than its entrance | It gets out of the way; nobody watches an exit |
| Something **moves between two places on screen** — a toggle's thumb, a tab indicator, a caret rotating | `ease-in-out`, or the decelerating token | It starts and stops in view, so both ends are eased |
| Something moves **at a constant rate with no start or stop** — a marquee, a progress bar, a spinner | `linear` | Constant speed is the point |

`linear` on anything that starts and stops — a card lifting, a panel sliding — reads as mechanical, and the default `ease` on an entrance wastes its first third barely moving. An entrance set to `ease-in` is the common mistake: it hesitates, then slams.

## States transition, sequences play

- **Anything a visitor can reverse midway is a CSS transition, not a keyframe animation.** A transition interrupted halfway turns round from where it is; a keyframe animation starts again from its first frame — the dropdown that jumps when the pointer leaves and comes back. Hovers, presses, dropdowns, the sheet, toggles, accordions: two states styled from an attribute, with a transition between them. `@keyframes` are for what plays once and is never interrupted — a signature beat, a chart drawing itself — and for the table's loops. (The arrival cascade and the reveals are transitions with delays, which is why they never restart.)
- **Nothing enters from nothing.** A panel scaled up from 0 looks inflated. An entering surface starts near its final size (the table's 0.98), mostly fades, and grows from whatever opened it: `origin-top` under a nav trigger, the corner nearest its button for a popover. A centered dialog is the one thing that grows from its center.
- **A surface travels the way it opens.** A dropdown hangs below its trigger, so it starts a few pixels *above* its resting place and settles down into it: `translate: 0 -3px` closed, `0 0` open. Starting it below (`0 6px` to `0 0`) makes the panel rise toward the bar while it appears, and a menu that drops out of a nav item but moves upward reads as backwards. The same holds in every direction: a popover above its button starts slightly below and rises, a flyout to the right starts slightly left, the mobile sheet comes down from under the header. Keep the distance small — 3 to 8px; the fade does most of the work — and let the exit retrace the same path.
- **An icon that changes meaning cross-fades.** Menu to close, copy to copied: both glyphs sit stacked in the DOM, and the state attribute fades one out as the other fades in, with a little scale, inside the hover duration. (A glyph swapping is not a surface deforming, so the 3% limit below does not apply to it.) Toggling `hidden` between them is a jump cut, often the last one left on an otherwise eased page. Plus to minus needs no swap: rotate one bar.

## Pressed, and how far a surface may deform

- **Every button and button-like link has a pressed state**, and it is physical: `active:translate-y-px`, or a scale a step below rest (`active:scale-98`). On a phone it is the only feedback before the page changes, so a button with hover and no active is unfinished. One recipe per page — all buttons press the same way.
- **Deformation stays within about 3% either way.** Pressed no smaller than 0.97; hovered no larger than the table's 1.02; an opening panel starting from 0.98. Past that the surface stops reading as a solid object and starts reading as a toy. Text inside a scaled element blurs while it moves, which is one more reason to keep it small and short.
- **Overshoot is rare, and it is for objects, never for paint.** A thumb seating in its track, a toast landing, a drawn cursor reaching its target may settle past their mark and back. Opacity, color and blur never overshoot. The table's `--ease-spring` decelerates without passing its target; when a real settle is wanted, use a spring from a motion library (Motion, GSAP) rather than stretching an ease, and spend it once on the page — usually inside the signature moment.

## One thing at a time

- **One element leads at any moment.** The hero's arrival cascade runs, then the signature beat plays, then the page is still. Two entrances competing in the same viewport cancel each other; so does a reveal landing beside a marquee, or a count-up beside a drawing chart.
- **A cascade is felt as its total, not its step.** The table's 70ms step and its limit of six keep the whole run under half a second. With more items than that, stagger rows or groups, not items — a twelve-card grid that ripples in one card at a time makes the visitor wait for the last card. Below the fold, a grid's cards usually arrive together or by row.
- **Order follows reading order**: eyebrow, headline, supporting line, actions, then the visual. A cascade that lands the button before the headline has introduced the page backwards.
- **Once.** A reveal does not replay when scrolled back to; the signature beat resolves and holds. The only loops are the table's marquee and a progress indicator while something is pending.
- **Parts of one change move as one.** A dropdown and its turning caret, a dialog and its backdrop, a toggle's thumb and its track color share one duration and one curve and start on the same frame. Two parts of a single change on two clocks read as two changes.
- **When a layer opens over the page, the page steps back.** The mobile sheet covers it; a `<dialog>` dims it through `::backdrop` in a dark token at partial opacity, fading with the dialog's own timing. A panel floating over a fully lit, fully interactive page has no staging.

## Temperament sets the volume

The timing table is the ceiling, not the target, and the brand decides how close to it the page runs ([brand identity](../reference/brand-identity.md)).

- **A serious or regulated brand** — finance, legal, health — answers with color and opacity only: no hover lift, no count-up, a reveal at the short end of its travel or none.
- **Most sites** run the table as written.
- **A playful brand** spends its extra motion in the signature moment — the one place an object may overshoot — and nowhere else. The answers to clicks stay as short as everyone else's.

In every temperament, motion stays out of errors, payments and anything destructive.

## Same kind, same motion

Every button shares one transition; every card-link one; every dropdown one; every reveal one. Define each once — in the stylesheet, or as one utility string repeated exactly — and never retune it per block. When a new block's hover "needs" 300ms where the rest use 200ms, the block is wrong, not the system. The quick test: search the project for `duration-` and for `transition` in the stylesheet; the distinct values should be countable on one hand and each should map to a row of the timing table.

## Cheap to run

- Animate `opacity`, `translate`, `scale`, `rotate` and, sparingly, `filter`. Those are composited. `width`, `height`, `top`, `left`, `margin` and `padding` lay the page out again on every frame and stutter on a phone; the table's `<details>` recipe is the one sanctioned height animation.
- Blur is the expensive one. Keep it to small elements and short runs, as the reveal does; never blur a full-width band while it moves.
- `will-change` is a fix for a stutter you have watched happen, on the element that stutters, for `transform` or `opacity`. It is not a default and never goes on a whole block or a grid of cards: each one holds a layer in memory.

## Layers

Things that move pass over and under other things, so the order has to be decided rather than discovered.

- The fixed header sits at `z-50`, above everything in the flow. Dropdown panels and the mobile sheet belong to the header and inherit its layer.
- Inside a block, `z-10` and `z-20` order that block's own parts. Give a block that uses them `isolate`, so its numbers stay local and a `z-20` badge can never climb over the header's dropdown.
- A `transform`, `filter`, `opacity` below 1 or `will-change` creates a stacking context — which is exactly what a reveal puts on a block's children while it runs. If a dropdown or tooltip inside a revealed block is clipped or buried, that is the cause; move the overlay out of the transformed element or reveal a wrapper that does not contain it.
- `<dialog>` opened with `showModal()` and the popover API use the browser's top layer and need no `z-index`. Reach for them before inventing `z-[999]`.

## In practice

- Motion is not content. Words, links, images and lists change; durations and curves stay in the stylesheet and the classes, so an edited page moves exactly like the shipped one.
- Motion cannot depend on count or position in a list. A stagger computed from an item's index breaks the moment a seventh row is added or the rows are reordered; use the `reveal-N` classes on the fixed parts of a block (eyebrow, headline, lede, actions) and let a repeated list arrive as one unit or by CSS `nth-child` within a capped range.
- Reveals are set up on load and again whenever new content enters the page without a full load. An observer bound once leaves the second page's content invisible.
- Never make content depend on an animation having played: the resting state in the markup is the finished state. A reveal that fails to resolve hides content from everyone, including an editor and a crawler.
- Content is visible without JavaScript. A reveal's hidden starting state lives under a class the script itself puts on `<html>` — and only after it has checked that `IntersectionObserver` exists and that `prefers-reduced-motion` is `no-preference`. With scripts off, slow or failing, nothing was ever hidden.
- An entrance from `display: none` (a popover, a `<dialog>`) needs `@starting-style` and `transition-behavior: allow-discrete`. A browser without them opens the surface instantly, which is the right fallback; do not add a script to imitate it.
- A script that removes an element after its exit waits on `el.getAnimations()` finishing, not on `transitionend`, which never fires when the duration is zero under reduced motion.
- Scrolling stays native: no scroll-jacking, no library that takes over the wheel or changes scroll speed. Parallax, if any, is a small offset on a decorative layer, and it stops under reduced motion.
- Under `prefers-reduced-motion` every rule above collapses to: visible, still, instant. Pressed and hover color changes remain; movement does not.

## Check

- Click, tap and hover every control: each answers on the same frame and is finished within about 300ms; nothing the visitor triggered runs on a reveal's duration. Clicking again mid-transition acts at once.
- Every button and button-like link visibly presses, all the same way; on a phone a tap shows feedback before the page changes.
- No scale on the page leaves the 0.97–1.03 range; nothing bounces except, at most, one object in the signature moment.
- Run the pointer in and out of each dropdown quickly, and tap the mobile toggle twice fast: the motion turns round from where it was, never jumps or restarts. Nothing scales in from 0; panels grow from their trigger and travel away from it — a dropdown settles downward, never rises.
- In a still screenshot taken after each interaction, its state is readable: what is selected, open or copied. Swapped icons cross-fade; a replaced panel or price fades, it does not jump.
- The nav, tabs and the pricing toggle answer with color or opacity only. No animation runs on `width`, `height`, `top`, `left` or `margin` outside the `<details>` recipe, and `grep -rn "will-change"` finds nothing that was not put there for a stutter someone saw.
- Entrances decelerate, exits accelerate and are shorter than their entrances; `linear` appears only on a marquee, a progress bar or a spinner.
- On load, one cascade runs in reading order and is done in under half a second; then the signature beat; then the page is still. No two entrances compete in one viewport, and nothing replays on scroll-back.
- `grep -rhoE "duration-\[?[0-9a-z.]+\]?" <src> | sort | uniq -c` shows a handful of values, each matching a row of the timing table; all buttons share one, all cards share one.
- Open every dropdown over every block while scrolled: it is never clipped or covered. A block using `z-10`/`z-20` carries `isolate`; no `z-[…]` above 50 exists.
- A dialog, if there is one, dims the page behind it; the mobile sheet covers it and locks scroll.
- Throttle the network and submit each form: under a second nothing flashes; past it the button keeps its width, says what it is doing and ignores a second press; a loading region holds its final size and nothing shifts when content lands.
- A toast stays about five seconds and pauses on hover; no error shakes or bounces.
- The parts of one change — panel and caret, dialog and backdrop — share one duration and start together.
- The motion matches the brand's temperament: a serious site has no lift, bounce or count-up.
- With JavaScript disabled, every page shows all of its content; the wheel and trackpad scroll at the browser's own speed.
- With reduced motion on, every page is fully visible and nothing moves.
