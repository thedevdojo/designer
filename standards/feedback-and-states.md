# Feedback and states

Everything a design shows besides its best day: empty lists, waits, success, errors, toasts, the undo that saves a mistake, the dialog that asks before something can't be taken back, and the state list every component owes. The one thing to get right: at every moment the visitor can tell what just happened and what to do next.

**Reach for this when:** a list or page with nothing in it yet, a search with no results, a loading screen or a slow button, a "thanks, received" message, a confirmation page, a 404 or an outage page, a toast, deleting or cancelling something, a modal dialog, a mockup whose error or empty state nobody can trigger, reviewing a component for missing states

## The thinking

A design drawn with perfect data is a third of the work. The rest is the states people actually spend time in: the first visit with nothing in it, the second after the click while the request runs, the form that failed, the list that has 400 rows or none. Each of these is a screen someone sees, and each one either says what is going on and offers a way forward, or leaves them guessing.

Two ideas run through all of it. Feedback is immediate and proportionate: every action gets an answer within a moment, and the answer is as loud as the consequence — a saved setting whispers, a declined payment speaks up. And caution is spent where loss is real: most actions should be easy to reverse rather than hard to start, so undo is the default and a confirming dialog is kept for what cannot be undone.

## Every component's states

| State | Visible change | Notes |
|---|---|---|
| Rest | the recipe | |
| Hover | one token step ([interaction](../foundations/interaction.md)) | only on things that act |
| Focus | the global `focus-visible` outline | never removed, never restyled per component |
| Active | the page's one press recipe ([actions](actions.md)) | the only answer on touch |
| Selected / current | `aria-current`, `aria-selected` or `:checked`, styled from the attribute | not color alone: a weight of fill, a mark, a bar |
| Disabled | `opacity-50`, no hover, reason beside it | rare; see [actions](actions.md) |
| Loading | size held, spinner or skeleton, `aria-busy` | below |
| Error | edge and message in `destructive`, message says the fix | [forms](forms.md) for fields |
| Empty | a designed empty state | below |
| Overflow | long text wraps, many items still lay out | [designed for data](../principles/designed-for-data.md) |

Design each state for the content it will really meet: one item, two hundred items, a missing image, a name three times the usual length, a first-time visitor and a returning one.

## Empty states

An empty screen is the first thing a new user sees, so it is designed first, not last.

- **First use.** Hide the filters, tabs and search that have nothing to act on (app-level navigation stays). Show a heading that names the first action ("Create your first invoice"), one line on what it gets them, and one primary button. Above it, a hint of what will appear: two or three ghost rows of the real list in `bg-muted`, or a drawn picture specific to the product — never a generic stock illustration.
- **A sample to start from.** Where setting up takes effort, a quiet secondary ("Try with sample data") lets people see the full screen before committing.
- **No results.** Different from first use: the filters stay, and the message says what was searched and how to widen it ("No invoices match 'Hartley' in December. Clear filters").
- **Cleared.** An inbox emptied by the user deserves a short, calm line, and this is a fine place for the product's one bit of personality ([restraint](../principles/restraint.md)).
- **A checklist for setup.** When getting started takes several tasks, a card titled "Get set up · 1 of 4" lists three to five, each a verb and an outcome linking to where it happens, easiest first. Only tasks truly done are ticked; it can be dismissed and goes away for good when complete.

## Waits

- **Answer within a moment.** Every press gets a visible answer at once — the button's waiting state from [actions](actions.md) — even if the result takes longer.
- **Under about a second,** show nothing more; a spinner that flashes for 200ms is noise. Delay any indicator by about 300ms.
- **One to ten seconds,** a skeleton for content (the final layout's shapes in `bg-muted`, at the final size, so nothing jumps when the data lands) or a spinner for an action.
- **Longer,** a progress bar with real progress, or named steps ("Importing contacts · 2 of 3"), and the visitor can leave and come back.
- **Optimistic where it is safe.** A like, a rename or a reorder shows as done immediately and quietly rolls back with a message if the server refuses.
- Spinners and progress bars move at a constant rate; everything else that animates follows [motion](../foundations/motion.md), and under reduced motion a spinner can become a pulsing dot or static text.

## Success

- **Say what was received and what happens next,** in this product's terms: "Your demo is booked for Tue, Mar 4 at 10:00 AM. The invite is on its way to jordan@…". "Thanks, we'll be in touch" fits every company and tells nothing.
- **A small action gets a small answer:** an inline "Saved" beside the button that fades, or a toast. **A big one gets a page:** an order confirmation with the order number, what was charged, when it arrives, that an email was sent, and one next step.
- Warmth is welcome on success, after the facts, never in place of them.

## Errors

- **Say what happened and how to fix it,** without blame and without jokes; the button names the fix ("Update payment details"), not "OK". Field-level errors follow [forms](forms.md); wording follows [microcopy](microcopy.md).
- **Keep the error where the problem is.** A field's error beside the field, a widget's inside the widget while the rest of the page works, a whole-page failure on the page.
- **Never lose work.** A failed submit keeps every value; a failed save keeps the draft and says so.
- **Error pages.** A 404 says the page is not here, offers search or two or three likely destinations, and keeps the site's header and footer. It may carry the product's personality. A 500 or an outage page is plain: what is down, that it is not the visitor's fault, a status link if one exists, and when to try again. Nothing playful about money, lost work or being blocked.
- Color is never the only signal: an icon and a word come with the `destructive` red.

## Toasts

- **For news that needs no answer:** "Link copied", "Message archived". Anything that needs a decision, or an error the visitor must act on, is not a toast — it goes inline or in a dialog.
- **One place, one recipe.** Bottom center on a phone, a bottom corner on desktop, `bg-card` (or `bg-foreground` on a light site) with the floating elevation from [shape and depth](../foundations/shape-and-depth.md), one line of text and at most one action.
- **Long enough to read.** About five seconds, longer with an action; paused while hovered or focused; dismissible. Rendered in a `role="status"` region so a screen reader announces it.
- New toasts stack, newest nearest the edge, three at most.

## Undo or confirm

Most actions should be easy to reverse rather than slow to start. A confirmation on every action trains people to click through it, so it no longer protects anything.

| What is lost | Treatment |
|---|---|
| Nothing that can't be restored (archive, remove from list, delete a draft) | Do it at once; a toast with "Undo" |
| A little, not restorable | A plain confirmation dialog |
| Real work or money (delete a project, cancel a paid plan) | A dialog whose confirm button is the filled `destructive` primary, with a warning icon and the consequence spelled out |
| Everything, for many people (delete the account or workspace) | The dialog asks them to type the name; pressing the button before it matches shows an inline message rather than a disabled button |

- **Wording.** The title is the question with its object ("Delete 'Q3 report'?"), one line gives the consequence ("Its 14 comments go with it. This can't be undone."), and the buttons are verbs: "Delete report" and "Cancel" — never "OK" and "Cancel", and never "Yes" and "No".
- A reminder-type confirm ("You have unsaved changes") may offer "Don't ask again". A destructive one never does.
- Cancelling a subscription is a single screen in the same spirit: what they lose and when access ends, at most one retention offer as a secondary, and a primary that says "Cancel subscription" ([conversion](conversion.md)).

## Dialogs

- **For a short interruption that needs an answer:** a confirmation, a two-field form, a choice. Long content, a multi-step flow or something people will want to link to is a page instead.
- **Built on `<dialog>` with `showModal()`.** It sits in the top layer, dims the page through `::backdrop`, moves focus inside, closes on Escape and returns focus to the opener ([accessibility](../foundations/accessibility.md)). Its entrance and the backdrop fade follow [motion](../foundations/motion.md).
- **Shape.** `bg-card`, the page's radius and its floating elevation, `p-6` to `p-8`, `max-w-md` for a confirmation, a heading in the page's heading style, one line of body, and the buttons at the end in the site's one order. One filled button per dialog. A close icon button in the top corner for anything that isn't a confirmation.
- **On a phone,** a dialog with more than a confirmation becomes a bottom sheet, full width, with the buttons stacked full width.
- Never a dialog on arrival: no newsletter pop-up before the visitor has read anything, and a consent notice is a bar at the edge, not a modal over the hero.

## When nobody can trigger the state

Mockups, static templates and screenshots have no backend, so an error, an empty list or a slow request never appears for the person reviewing them, and for that reviewer the state does not exist. Show it. Draw the form "submitted once" (the summary plus errors on one or two realistic fields), and the empty and loading versions where the feature has them, either as extra frames beside the default or behind a small switcher (Default · Error · Empty · Loading). The switcher is scaffolding: keep it outside the product frame, label it "Preview states", style it plainly, and leave it out of anything that ships.

## Check

- Every component and widget has its hover, focus, active, loading, error and empty answers, and none changes size between them.
- First-use empty states hide idle filters and lead with one action; no-results states keep the filters and say how to widen the search.
- Nothing shows a spinner for less than a moment; content loads into skeletons at its final size; long waits show real progress.
- Each success message says what was received and what happens next, in words a neighboring product could not reuse.
- Each error says what happened and how to fix it, sits where the problem is, and loses no typed work.
- No toast carries an error or a decision; toasts are announced and stay long enough to read.
- Reversible actions use undo; dialogs appear only for losses that can't be undone, titled as a question with verb buttons.
- Every dialog traps focus, closes on Escape, returns focus, and has one filled button.
- In a static mock, the error, empty and loading states are visible without a backend.
