# Motion

How things move on a page: which direction of change gets which easing, how long an answer may take, how much a surface may deform, how many things may move at once. The durations, easings and the reduced-motion rule are the timing table below; take every value from it. The rest of this file is the judgment that picks among those values. The one thing to get right: motion answers the visitor or introduces the page, and in both cases it is over before they have to wait for it.

**Reach for this when:** adding a reveal, a cascade, a dropdown, a sheet, a toggle, a tab indicator or a hover that moves; a page feels slow although it loads fast; a page feels busy or "animated"; a press gives no feedback on a phone; two blocks animate differently for no reason; something slides under the header or over a dropdown.

## The thinking

Motion on a marketing page has two jobs. It **answers** — the visitor did something, and the page confirms it, at once. And it **introduces** — content arrives in an order that tells the eye where to start. Everything else is decoration: parallax on every block, floating blobs, typewriter headlines, shimmer on buttons, count-ups on every stat, hover effects that move layout, magnetic buttons, cards that tilt toward the pointer, a custom cursor, scroll hijacking, confetti. Most pages have too much motion, and the static answer is usually right: ask of every animation what would be lost if it were instant, and if nothing, cut it.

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
| Scroll reveal | 550–900ms | `--ease-spring` | opacity 0→1, translate 18–24px→0, an optional blur 6px→0. One recipe per kind of content (below), on the blocks that earn it; many pages need none |
| Arrival cascade (hero) | 70ms steps, ≤ 6 steps | `--ease-spring` | `.reveal-1 … .reveal-6` delays |
| Marquee / ticker | 30–60s loop | `linear` | a choice, not a default; a visible pause control when it runs past five seconds, stops on focus; a static wrapped row under reduced motion |
| Number count-up | 900–1400ms | `--ease-out-quart` | only on a signature stat and a real figure, once; final value in the markup, and shown at once under reduced motion |
| Page navigation | 220ms | `ease` | `@view-transition { navigation: auto }` |

Hover intent for menus: open after 50ms, close after 180ms, so diagonal travel into the panel never slams it shut. Click toggles for touch; Escape and outside clicks dismiss; focus inside holds it open.

`prefers-reduced-motion: reduce` removes travel, not meaning: everything is visible and nothing slides, scales, parallaxes or loops, while color and opacity changes that show a state (a hover, a pressed button, a panel fading in, a spinner on something pending) stay, shortened to about 150ms.

Two more curves, for designs that want them named: a move between two on-screen places may use `cubic-bezier(0.65, 0, 0.35, 1)`, and an exit `cubic-bezier(0.55, 0, 1, 0.45)`. Duration also follows size: a tooltip about 150ms, a menu about 250, a dialog or a large panel 300–400. The larger the surface, the smaller its entrance scale and travel should be, and an exit is smaller as well as shorter, at about two-thirds of the entrance.

## Answers are fast, introductions may breathe

- **An answer to a click, tap, key or hover finishes within about 300ms.** Hovers, presses, dropdowns, toggles, tab changes and the page swap all sit well inside that in the timing table. Only a surface that travels a long way — the mobile sheet, an accordion's height — runs to the top of its range, and never past it. If an answer feels weak, make the change clearer, not longer.
- **The slow figures belong to introductions only**: the scroll reveal, the hero's arrival, a count-up on the one signature stat. Never borrow a reveal's duration for something the visitor triggered. A dropdown that opens over 700ms is a dropdown that feels broken.
- **How often it happens sets how much it may move.** What a visitor triggers many times in a visit — crossing the nav, switching tabs, flipping the pricing toggle — gets a color or opacity change at the short end of the table's hover range and no travel. Richness is for what happens once: the hero's arrival, the signature beat, a form's confirmation. A flourish that charms on the first hover is a tax by the tenth.
- **Motion is never the only signal.** Whatever a transition says is still true, and visible in a still frame, once it has finished: the selected plan stays marked, the copied button says so, the open row keeps its turned caret. A state that can only be read while it moves cannot be read under reduced motion at all.
- **A large change that snaps is the opposite failure.** Where content is replaced in view — a tab's panel, the prices under a toggle, a form giving way to its confirmation — a short cross-fade (opacity only, in the hover range) tells the eye that something changed and where. A jump cut of a whole region reads as a glitch.
- **Nothing the visitor needs waits on an animation.** A button is clickable while it is still arriving; text is readable before its cascade ends; the next page's content is not held back for an exit. When in doubt, shorten the travel before the duration: 18px of rise reads as arrival, 60px reads as a slide show.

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
- **Focus rings never animate.** `outline` appears in no transition; the ring is there on the frame focus lands.
- **An icon that changes meaning cross-fades.** Menu to close, copy to copied: both glyphs sit stacked in the DOM, and the state attribute fades one out as the other fades in, with a little scale, inside the hover duration. (A glyph swapping is not a surface deforming, so the 3% limit below does not apply to it.) Toggling `hidden` between them is a jump cut, often the last one left on an otherwise eased page. Plus to minus needs no swap: rotate one bar. A working recipe: both glyphs in one grid cell (`grid` on the parent, `col-start-1 row-start-1` on each), the hidden one at `scale-[0.25] opacity-0 blur-[4px]`.

## Pressed, and how far a surface may deform

- **Every button and button-like link has a pressed state**, and it is physical: `active:translate-y-px`, or a scale a step below rest (`active:scale-98`). On a phone it is the only feedback before the page changes, so a button with hover and no active is unfinished. One recipe per page — all buttons press the same way. A disabled button never presses: write it `enabled:active:scale-98`, or `not-disabled:` on a link styled as one. The press goes in faster than it comes out (about 100ms down, 150–200 back).
- **Hover moves a child, never the hit area.** A link that jumps 4px on hover moves out from under a pointer resting on its edge and flickers. Translate the arrow or the inner surface; the element that receives the hover stays put.
- **Deformation stays within about 3% either way.** Pressed no smaller than 0.97; hovered no larger than the table's 1.02; an opening panel starting from 0.98. Past that the surface stops reading as a solid object and starts reading as a toy. Text inside a scaled element blurs while it moves, which is one more reason to keep it small and short.
- **Overshoot is rare, and it is for objects, never for paint.** A thumb seating in its track, a toast landing, a drawn cursor reaching its target may settle past their mark and back. Opacity, color and blur never overshoot. The table's `--ease-spring` decelerates without passing its target; when a real settle is wanted, use a spring from a motion library (Motion, GSAP) rather than stretching an ease, and spend it once on the page — usually inside the signature moment.

## One thing at a time

- **One element leads at any moment.** The hero's arrival cascade runs, then the signature beat plays, then the page is still. Two entrances competing in the same viewport cancel each other; so does a reveal landing beside a marquee, or a count-up beside a drawing chart.
- **A cascade is felt as its total, not its step.** The table's 70ms step and its limit of six keep the whole run under half a second. With more items than that, stagger rows or groups, not items — a twelve-card grid that ripples in one card at a time makes the visitor wait for the last card. Below the fold, a grid's cards usually arrive together or by row.
- **Order follows reading order**: eyebrow, headline, supporting line, actions, then the visual. A cascade that lands the button before the headline has introduced the page backwards.
- **Once.** A reveal does not replay when scrolled back to; the signature beat resolves and holds. The only loops are the table's marquee, a progress indicator while something is pending, and at most one short loop inside a product visual (2.5–4s, starting and ending on a finished frame) or one slow ambient loop the design names.
- **Loops stop when nobody is looking.** Anything that runs continuously pauses off-screen, in a hidden tab and under reduced motion, and anything that moves for more than five seconds has a visible pause control ([accessibility.md](accessibility.md)). Pausing on hover alone does not count.
- **Not every block reveals.** The same fade-up on every section is one of the most recognized generated patterns. Keep the reveal to the few blocks whose arrival means something; the rest are simply there. Where several do reveal, the recipe follows what the block is made of ([below](#a-reveal-per-kind-of-content)).
- **A budget helps.** A page rarely needs more than three kinds of motion: its reveals, one hover answer, one functional or signature moment.
- **When a layer opens over the page, the page steps back.** The mobile sheet covers it; a `<dialog>` dims it through `::backdrop` in a dark token at partial opacity, fading with the dialog's own timing. A panel floating over a fully lit, fully interactive page has no staging.

## Same kind, same motion

Every button shares one transition; every card-link one; every dropdown one; every reveal of a kind one. Define each once — in the stylesheet, or as one utility string repeated exactly — and never retune it per block. When a new block's hover "needs" 300ms where the rest use 200ms, the block is wrong, not the system. The quick test: search the project for `duration-` and for `transition` in the stylesheet; the distinct values should be countable on one hand and each should map to a row of the timing table.

## Cheap to run

- Animate `opacity`, `translate`, `scale`, `rotate` and, sparingly, `filter`. Those are composited. `width`, `height`, `top`, `left`, `margin` and `padding` lay the page out again on every frame and stutter on a phone; the table's `<details>` recipe is the one sanctioned height animation. `interpolate-size` is not supported everywhere yet: where it is missing the row simply opens without animating, which is fine. For a height animation that works across browsers, wrap the content in a grid and transition `grid-template-rows` from `0fr` to `1fr` with `overflow-hidden` and `min-h-0` on the child.
- A tab indicator or a sliding thumb moves by `translate` and `scale`, never by `width` or `left`.
- Newer features sit behind their own guard so the base page is complete without them: scroll-driven animation inside `@supports (animation-timeline: view())`, cross-document view transitions as an enhancement, `@starting-style` entries degrading to an instant open.
- Blur is the expensive one. Keep it to small elements and short runs, as the reveal does; never blur a full-width band while it moves.
- `will-change` is a fix for a stutter you have watched happen, on the element that stutters, for `transform` or `opacity`. It is not a default and never goes on a whole block or a grid of cards: each one holds a layer in memory, and it creates a stacking context and a containing block for fixed children as a side effect.
- No shadows or filters on items inside a moving marquee. Its track holds the sequence twice and moves from 0 to −50% with fixed item widths, so the seam never jumps; its ends fade with a mask ([decoration.md](decoration.md)); nothing a visitor must read carefully goes in one.

## A reveal per kind of content

One fade-up on every block is the tell; three unrelated entrances is a second site. The middle is a small family, chosen by what the block is made of, with the plan giving each block one of them or none ([page-plans](../reference/page-plans.md)):

| Kind | For | What moves | Timing |
|---|---|---|---|
| Rise | a text group: opener, list, prose | up 18–24px and fades; children 70ms apart, the whole stagger within about 240ms | about 550ms, `--ease-spring` |
| Media | a photograph or product visual | the picture scales from about 1.05 to 1 and fades, inside a frame that never moves | about 700ms, `--ease-spring` |
| Row | a row of cards or tiles | cards rise about 28px, starting from the middle of the row and working outward, 80ms apart | about 700ms, `--ease-spring` |

- The three share one curve and one feel, so they read as one hand. A design that wants only the first is complete with it.
- A block has one kind. A split whose text rises while its picture settles is two blocks' worth of motion in one view; pick the one the block is about.
- Neighboring blocks that both reveal use different kinds, which follows from their content differing ([rhythm-and-variety](../principles/rhythm-and-variety.md)).
- The media kind scales the picture, never its frame: the frame is `overflow-hidden` at its fixed ratio, so nothing around it shifts.

## Reveals that cannot hide content

The resting state in the markup is the finished state. A reveal may hide content only in a way that fails open:

- The hidden-before-reveal style is scoped under a class the script itself adds to the root, and under the motion preference: `document.documentElement.classList.add('js')` inline in the head, then `@media (prefers-reduced-motion: no-preference) { .js [data-reveal] { opacity: 0; translate: 0 18px; } }`. With no script, or reduced motion, the content is simply there.
- One `IntersectionObserver`, not a scroll listener, with `rootMargin: '0px 0px -10% 0px'`, and `unobserve` after the first hit so nothing replays.
- Elements already in view when the script starts are marked visible at once. Reloading halfway down a page must not leave a blank screen.
- A CSS-only fail-safe is cheap: give the hidden state an animation that makes it visible after a few seconds regardless.
- Sturdier still: no hidden state in the stylesheet at all. The script holds at their first frame only the elements that are wholly below the viewport when it runs, and plays each once as it scrolls in. Anything on screen at first paint, and everything when the script never runs, is simply there:

```js
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const held = new WeakMap();
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        held.get(e.target).play();
    }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => {
        if (el.getBoundingClientRect().top < innerHeight) return; // already in view: never hidden
        const a = el.animate(
            [{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }],
            { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' });
        a.pause();
        held.set(el, a);
        io.observe(el);
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) document.getAnimations().forEach(a => a.finish());
    });
}
```
- The hero's main picture is never hidden waiting to animate; it is the largest thing the first screen paints.
- Text is never split into letters. A word-by-word headline reveal is an option for the one signature headline: each word rises 20px over about 800ms on `--ease-spring`, 60–80ms apart, the parent carries the full sentence as its accessible name with the word spans `aria-hidden`, and it never applies to text containing links.

## Richer introductions, when the direction wants one

A design that names motion as part of its idea may spend one of these, once:

- A masked line reveal: each line of the headline rises from behind a clip. Give the mask a little bottom padding so descenders are not cut.
- A slow settle on a picture inside its fixed frame, scale 1.05 to 1 over about a second. The frame does not move, so this is a picture settling, not a surface deforming.
- A scroll-linked moment on something structural: a pinned visual whose steps change as short panels pass, a reading-progress line, one mid-page statement. One per page, never on body text, short, released before the next block, and fully static where unsupported or under reduced motion.
- Parallax, if it is the idea, is under 5% of travel, on backgrounds only, and off under reduced motion.

Motion has a character that matches the design's shapes: a sharp, dense system moves briskly and stops dead; a soft, rounded one may settle gently. Scale the table's durations by one factor for the whole site (about 0.75 for severe, 1.25 for calm), not block by block.

## Looking at it slowly

Seams show at low speed. Slow everything down and watch each transition once:

```js
document.getAnimations().forEach(a => a.playbackRate = 0.1)
```

What to look for: an entrance that replays when its parent re-renders, a cross-fade that dips to empty in the middle, an element that lingers after its container has gone, a color or shadow that snaps at the last frame, text that jumps as a font weight changes.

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
- Under `prefers-reduced-motion` every rule above collapses to: visible, no travel. Color and opacity changes that show a state remain, short; movement, scale, parallax and loops do not. Writing travel behind `motion-safe:` (opt in) is sturdier than undoing it with `motion-reduce:`.

## Check

- Click, tap and hover every control: each answers on the same frame and is finished within about 300ms; nothing the visitor triggered runs on a reveal's duration.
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
- With reduced motion on, every page is fully visible and nothing travels, scales or loops, while hovers, presses and opened panels still show their state.
- With JavaScript off, every heading and block is visible; reloading while scrolled halfway shows the content in view at once.
- Every loop longer than five seconds has a visible pause control and stops off-screen; no fade-up is applied to every block by rote.
- Blocks that reveal use at most three recipes, one per kind of content (text, picture, card row); no block runs two, and a revealing picture scales inside a frame that stays still.
- Hovering the edge of any link or card does not make it flicker, and no disabled button presses.
- At one-tenth speed no transition dips to empty, replays or snaps at its last frame.
