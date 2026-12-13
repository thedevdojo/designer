# Overlays

Anything that opens above the page: dialogs, menus, popovers, tooltips, sheets, a command palette. The thing to get right: an overlay is a small page with a way in and a way out. Focus goes into it, Escape leaves it, and focus comes back to where it started.

**Reach for this when:** a confirmation, a form in a modal, a dropdown or account menu, a tooltip on an icon, a phone sheet, a date picker, a search or command palette, anything positioned over other content.

## The thinking

An overlay interrupts. That is its cost and occasionally its point. So it is the last answer, after doing the thing in place (inline editing, a disclosure, a new page) has been considered and found worse. A settings form in a modal is usually a page that was not given one.

When an overlay is right, most of the work is already in the platform. `<dialog>` and the popover API bring the top layer, the backdrop, Escape and focus handling. Hand-built overlays spend their effort re-creating those and usually miss one.

## Which one

| Need | Use |
|---|---|
| A decision or short task that must finish before anything else | a modal dialog |
| A confirmation that something already happened | a toast ([states](states.md)), not a dialog |
| A persistent message about the page | an inline banner, not an overlay |
| A list of actions or destinations from a button | a menu (popover) |
| Extra detail or a few controls tied to one element | a popover |
| The name of an icon-only control | a tooltip |
| A filter set, a cart, navigation on a phone | a sheet from an edge |

## Dialog

- Native `<dialog>` opened with `showModal()`. The page behind is inert, Escape closes it, and `::backdrop` is the scrim.
- Widths by job: about 384px for a confirmation, 512 for a short form, 640–768 for anything with real content. Never wider than the viewport minus a 16px margin; `max-h-[min(80dvh,40rem)]` with the body scrolling inside and the action row fixed outside the scroll.
- A title that names the task, a visible close control, and actions at the trailing end with the primary last. Buttons are verbs with their object ("Delete project", "Cancel"), never "Yes" and "No".
- Focus lands on the first field, or on the least destructive action in a destructive confirmation. On close it returns to the trigger.
- Closes on Escape, the close control and a backdrop click, except where a click outside would lose typed work.
- Enters with the scrim fading and the panel scaling from about 0.96 to 1; leaves faster. Never opens another modal on top of itself.

## Menus and popovers

- The popover API (`popover` on the panel, `popovertarget` on the button) gives light dismiss, Escape and the top layer. The trigger carries `aria-expanded`.
- The panel is anchored to its trigger, opens toward the room available and flips before it would touch a viewport edge (keep about 8–16px clear).
- It grows from the trigger's side: `origin-top-right` under a right-aligned button.
- An overlay must escape any `overflow-hidden` or `overflow-auto` ancestor. The top layer does that; a hand-positioned panel inside a clipped card does not.
- Menu rows are at least 36px tall on a pointer and 44px on touch, with destructive items last and separated.
- A real action menu uses arrow keys between items; site navigation in a dropdown is a list of links with Tab, not `role="menu"`.

## Tooltip

- Opens on hover after a short pause (about 300–500ms, so passing over does not trigger it) and immediately on keyboard focus. Once one has shown, neighbors open without the pause.
- Stays while the pointer moves onto it, and closes on Escape.
- Holds a name or a short hint. Never the only copy of a fact, never interactive content, never on a disabled control as its explanation.
- Does not open on touch by itself, so anything a touch user needs is visible text.

## Sheet

- Slides from the edge it belongs to: the bottom or a side on a phone, the trailing side on desktop.
- `overscroll-contain` so the page behind does not scroll; `max-h-dvh`; padding that includes `env(safe-area-inset-bottom)`.
- The action row sits outside the scrolling area so it is always reachable.
- It is a dialog underneath: same focus, Escape and return rules.

## Command palette

Opens at once on its shortcut, the input keeps focus throughout, the highlighted row moves and the rows do not, and results never animate while the visitor types.

## Entering and leaving

`@starting-style` with `transition-behavior: allow-discrete` animates a native dialog or popover in and out without script:

```css
[popover], dialog { opacity: 0; scale: 0.97; transition: opacity 150ms, scale 150ms, overlay 150ms allow-discrete, display 150ms allow-discrete; }
[popover]:popover-open, dialog[open] { opacity: 1; scale: 1; }
@starting-style { [popover]:popover-open, dialog[open] { opacity: 0; scale: 0.97; } }
```

Durations follow size: a tooltip about 150ms, a menu about 200–250, a dialog or sheet about 300–400. Under reduced motion the travel goes and a short fade stays. Layer order is in [motion](../foundations/motion.md).

## Check

- Tab never leaves an open dialog, Escape closes every overlay, and focus returns to the control that opened it.
- No overlay is clipped by a parent, and none touches the viewport edge at 390px.
- A tooltip appears on keyboard focus as well as hover, and nothing essential lives only in one.
- A dialog's buttons name their actions, and its action row is visible without scrolling at 390px.
- The page behind an open dialog or sheet does not scroll or take focus.
- No dialog is doing a job a toast, an inline message or a page would do better.
