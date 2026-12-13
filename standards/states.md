# States

Everything a block looks like when it is not showing its best-case content: empty, loading, failed, succeeded, disabled, partly loaded. The thing to get right: these are designed before the block is called done, each one in the same box as the loaded version, so nothing jumps and nothing is ever blank.

**Reach for this when:** a list, table, feed or dashboard region fed by data, a form's submit, a button that starts work, a search with no results, a first-run screen, a toast, a skeleton, a disabled control, a review of a static page where no state can be triggered.

## The thinking

The default state is the one that gets designed, and it is the one a visitor sees least at the moments that decide whether they trust the page: the first visit, when the list is empty; the slow connection, when the content has not arrived; the mistyped card number. A hand-tuned hero over a stock "Something went wrong" tells a visitor exactly how deep the care went.

So list the states before styling. A block fed by data has: loading, empty, error, one item, a typical set, a set long enough to scroll or paginate, and partly loaded. A control has: rest, hover, focus, active, disabled, loading where it starts work, selected where that applies, invalid for an input. A component is unfinished until each state that can occur has been looked at.

## Empty

Empty states come in kinds, and they are not interchangeable.

| Kind | What it says | What it offers |
|---|---|---|
| First use, nothing yet | what will appear here and why it matters | the one action that creates the first item; a preview of the real thing helps (two or three ghost rows of the list, or a drawing from the product's world) |
| No results | why: the query or filter that produced nothing ("No orders between Dec 1–7") | one way out: "Clear filters", "Change date range" |
| Cleared by the visitor | a light confirmation | an easy way to add again |
| No permission | why | how to get access |
| Failed to load | what happened | retry |

- One emphasized action, and no inert controls: filters, sort and tabs over zero items are hidden until there is something for them to act on.
- Never a blank region, and never a bare "No data".
- Nothing a visitor needs later lives in an empty state; it vanishes when content arrives.
- A real zero is shown as 0. Missing data is a gap or an em dash, never a zero.

## Loading

| The wait | Show |
|---|---|
| Under about a second | nothing. Delay any indicator about 300ms so a fast response never flashes one |
| One to ten seconds | a skeleton shaped like the coming content for a region; a spinner inside the control for a button |
| Longer | real progress when it exists, and a way to leave. Never invented progress, and never a completion held back to stage a flourish |

- A skeleton reserves the final size, so nothing moves when content lands: one neutral `bg-muted` block per element, a slow opacity pulse (about a 2s cycle, down to 0.6), static under reduced motion, `aria-busy="true"` on the container.
- Loading text names the real operation ("Loading your projects…").
- **A busy button keeps its exact width and its label.** The spinner sits beside the label or replaces the icon; a bare spinner cannot say which button is busy. It ignores further presses and carries `aria-busy="true"`. Prefer `aria-disabled="true"` with presses ignored over the `disabled` attribute while it works, because `disabled` drops keyboard focus to the page. It ends in a visible success or error, never silently back at rest.
- One failed or slow region does not hold the rest of the page hostage.

## Errors

An error answers three things in order: what happened, why when that is known and useful, and how to recover.

- It sits beside its source: under the field, inside the region that failed. A persistent problem is an inline banner near the cause. A toast never holds the only copy of an error.
- It is an instruction, not a verdict: "Enter a date as DD/MM/YYYY", not "Invalid date"; "Payment failed" with "Update payment details" on the button.
- No blame, no "Oops", no internal codes as the main message, no cause the system cannot know. No jokes about money, lost work, privacy or being locked out.
- It never wipes what the visitor typed.
- Color is not the only signal: the edge changes and a message or icon says so.
- It stays until fixed or dismissed.

Form-specific timing (when a field may complain, where focus goes) is in [forms.md](forms.md).

## Success

Confirm what was received and what happens next, on or near the thing that changed. "Thanks, we'll be in touch" fits every company there is; "Your table request is in. We reply within a day." fits one. Routine success is brief; celebration is proportional to the effort and how rarely it happens. A success state appears only after the thing has really succeeded: no script writes "Thank you" on submit while the request is still out.

## Toasts

A toast is for one job: a brief confirmation of an action that already completed.

- `role="status"`, never takes focus, enters from the edge it rests on and leaves faster.
- Visible at least five seconds, longer when it carries an action; pauses while hovered or focused.
- After a reversible destructive action it offers Undo ("Project archived · Undo"), which is better than having asked first.
- An error that needs fixing is not a toast.
- If the result is already visible on screen (the row appeared, the label now says "Copied"), no toast is needed. A celebratory toast for something the visitor can see is noise.
- An optimistic update changes the row at once and sends the request behind it; on failure it rolls back and says so, with "Try again".

## Disabled

- A disabled control looks disabled (`bg-muted`, a quieter text tier, no hover answer) and reads differently from read-only.
- It is never the only explanation. The reason, or the missing step, is written in visible text beside it ("Add a payment method to publish"). A tooltip on a disabled control never opens for keyboard or touch.
- A submit button is not disabled to signal an incomplete form. It stays live and the press is answered with what to fix.
- When several states apply, the order of precedence is disabled, loading, active, focus, hover, rest.

## Long and partial content

Wrap before truncating. Where a value must truncate, the full value is reachable by pointer and keyboard: an expand control, a detail view, or a tooltip that also opens on focus. A hover-only `title` does not count. In authored marketing copy a live ellipsis is still a defect ([designed-for-data](../principles/designed-for-data.md)); in an app table of user data it is correct, with the way back.

## In a static deliverable

A state nobody can trigger does not exist for a reviewer. When the page ships as static markup, show the states: the form a second time in its submitted-once error state, the empty list beside the full one, the button in its busy form. Fixture data looks like the product (real-shaped names, amounts, timestamps, realistic counts); three rows of "Test item" make every state look fine.

After changing how one state looks, look at all of them again. A fix for one often breaks another.

## Check

- For each data-fed block you can show loading, empty, error and long versions; none leaves a blank region or relies on color alone.
- The loading version occupies the same box as the loaded one, and nothing shifts when content arrives.
- Every empty state says what goes there and offers exactly one action; no inert filter or tab sits over zero items.
- Every error names a way out, sits beside what failed, and leaves typed values intact.
- Clicking a submit twice fast sends one request, and the button is the same width idle, busy and done.
- Every disabled control has its reason in visible text beside it, and no submit is disabled merely because the form is incomplete.
- No success message appears before the action has really succeeded.
