# Forms

Fields, choices, the email-plus-button pair, and the sign-in page. The one thing to get right: a site has a single field recipe — one height, one edge, one radius, one focus answer — and every control on every page is that recipe.

**Reach for this when:** a newsletter or waitlist signup, a contact or demo-request form, a search box, a consent checkbox, a plan or billing switch, a select, a sign-in, sign-up or password-reset page, an error or disabled state, choosing between radios, a select, a segmented control, a stepper, a checkbox and a switch, a long or multi-step form, a checkout or card-details form, a settings page with unsaved changes

## The thinking

A form is the moment a visitor stops reading and starts doing, so it is where a site's finish gets tested by hand: they tab through it, mistype, tap it with a thumb, let the browser autofill it. What makes a form feel expensive is restraint: fields are quiet boxes that share the buttons' height and corner, labels are small and dark, and the only loud thing is the submit button.

The second idea is that the browser already knows the state of every control — checked, focused, disabled, invalid. Style from that state in CSS and the form is correct before any script loads, under autofill, and after the owner wires it to a backend you have never seen. A script that toggles classes to mirror state is a second source of truth, and it drifts.

## The field

- **Height and corner come from the buttons.** A field beside a button is the same height (44–48px) and the same radius family: pill with pill, `rounded-lg` with `rounded-lg`. Horizontal padding grows with the radius — about `px-3.5` on a soft corner, `px-5` on a pill — so the text never crowds the curve.
- **Surface one step off its backdrop.** `bg-card` on the background, `bg-background` inside a panel card. Text is `text-foreground`, the placeholder `placeholder:text-muted-foreground/80`. A placeholder is an example value that vanishes on the first keystroke, so nothing the visitor needs lives there.
- **One edge, and it is translucent.** An opaque gray border under a drop shadow goes muddy, because the shadow darkens a line that was already a flat color. `border-border` and `border-border-strong` are low-alpha ink, so they sit cleanly over a shadow. Hairline only, or hairline plus the page's one soft shadow — the same on every control.
- **16px on a phone.** iOS zooms the page when a focused field's text is under 16px. Designs often set fields at 15px for desktop; write `text-base sm:text-[15px]` rather than a smaller size everywhere.
- **Focus hugs the box.** The site-wide ring floats 2px off links and buttons, which is right for them. Around a text field, a select or a textarea that gap reads as a second box, so the field recipe in the global stylesheet pulls the outline in (`outline-offset: -1px`) until it lies over the border. One rule, not a `ring-*` on each input.
- **Width follows the expected answer.** A sign-in column or a lone field is about 20rem (`max-w-xs`); by 24rem an email field looks stretched around its thirty characters. An email-plus-button row can run to about 28rem because two things share it.
- **Short answers get short fields.** A field's width is a hint about how much to type, so a postcode, a CVC or a year set full width looks like it wants a paragraph. Size them in `ch` against the answer plus a little room: a CVC about `w-[8ch]`, an expiry `w-[10ch]`, a postcode `w-[12ch]`, a quantity `w-[6ch]`. Only short fields that belong together share a row — expiry beside CVC, city beside postcode — and they stack below `sm:`.
- **Full borders, never an underline alone.** A field drawn as a single bottom rule reads as text that is already filled in, or as a divider.

## Labels, help and errors

A visible label sits above its field at 14px, `font-medium text-foreground`, 6–8px clear of the box; optional help text goes below the field in `text-muted-foreground` at 13–14px. Placeholder-only fields are acceptable in two places: a single-field pair whose button names the action ("Subscribe"), and conventional address or card groups under a plain block heading such as "Shipping address". In both the control still has a name for assistive technology — an `sr-only` label or `aria-label`.

An error takes the help text's position instead of adding a new line somewhere else, so the layout does not jump. It changes two things: the field's edge and the message color. Color alone is not the signal; the message says what to fix ("Enter a work email"). The red is a role token added to `@theme` (`--color-danger`), and it is driven by state — `aria-invalid:border-danger` or `user-invalid:border-danger` — so the owner's validation only has to set an attribute. Disabled controls drop to `bg-muted` with `text-muted-foreground/80` and lose their hover answer.

## Required, optional and when to validate

- **Mark the exception.** When most fields are required, mark the few optional ones with "(optional)" after the label in `text-muted-foreground`; when most are optional, mark the required ones. A lone email field, a sign-in and a form with no optional fields need no markers at all. An asterisk, if the design uses one, is `text-muted-foreground`, not red, because red already means "wrong".
- **Validate on submit, then live.** Nothing is flagged before the visitor has tried. On submit, every problem shows at once, and on a form longer than a screen a short summary at the top lists them as links that move focus to each field. After a field has shown an error it re-checks as they type and clears the moment it is right. `user-invalid:` follows this timing for free: it ignores untouched fields.
- **Three things are checked as they type from the start:** password rules (each rule ticks off in the help text below the field), a character limit (a live count, "48 / 280"), and a username or handle that may be taken.
- **Prevent before correcting.** A select for a fixed set, separate fields where the data really is separate, "Billing address same as shipping" checked by default, and the browser's `type`, `inputmode` and `autocomplete` do more for accuracy than any error message.
- **Keep what they typed.** A failed submit never clears a field, including the card number. Only a password may be emptied, and then the message says so.

Markup that every control carries: a `name`; a label association, or `aria-label`; the right `type`, `autocomplete` and `inputmode`; and an explicit `type` on every button, `submit` inside the form and `button` for anything else, because a bare button inside a form submits it.

## Selects, checkboxes, radios and switches

All four stay native inputs with `appearance-none`, redrawn with tokens, and every visual state hangs off a CSS variant (`checked:`, `indeterminate:`, `disabled:`, `group-has-checked:`). Add `forced-colors:appearance-auto` so high-contrast mode gets the system control back.

| Control | How it is built | Amounts |
|---|---|---|
| Select | An `inline-grid grid-cols-[1fr_--spacing(8)]` wrapper around the select and a small chevron SVG only, with the label outside it. The select spans both columns with `appearance-none pr-8`; the chevron sits in the second column, `pointer-events-none place-self-center`, stroked in `currentColor`. | Same height, edge and radius as a text field |
| Checkbox | An `inline-grid` box; the input and a check SVG share the one cell. The SVG is `pointer-events-none`, hidden until `group-has-checked`; a second dash path answers `indeterminate`. | `size-5 sm:size-4`, `rounded-[5px]`, checked = `bg-primary` with `stroke-primary-foreground` |
| Radio | Same stack, `rounded-full`, with a dot in place of the check | Dot about 40% of the control, rounded down to a whole pixel so it stays centered |
| Switch | A track that is `has-checked:bg-primary`, a thumb half the track wide (`aspect-square w-1/2`) that moves `translate-x-full`, and an invisible checkbox stretched over the whole thing to take the click and the focus (`has-focus-visible:` on the track) | Track `w-11 sm:w-9`, 2px inner padding; resize by width alone. Timing is a hover-class transition in motion.md |

A top margin that lines a control up with its label breaks when the text size changes. Give the control a wrapper exactly one line tall and center inside it:

```html
<label class="flex gap-3 text-[15px]/6 text-foreground/78">
  <span class="flex h-lh shrink-0 items-center">
    <span class="group inline-grid size-5 grid-cols-1 sm:size-4">
      <input type="checkbox" name="updates" class="col-start-1 row-start-1 appearance-none rounded-[5px] border border-border-strong bg-card checked:border-primary checked:bg-primary disabled:bg-muted forced-colors:appearance-auto">
      <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" class="pointer-events-none col-start-1 row-start-1 size-3/4 place-self-center stroke-primary-foreground opacity-0 group-has-checked:opacity-100">
        <path d="M3 7.5 6 10.5 11 4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </span>
  Send me product updates
</label>
```

The `h-lh` goes on that outer span, not on the grid box, which has to stay square. A checked control spends accent; a form with six checked boxes and an accent button has blown the three-per-viewport budget, so on a long form the checked fill is `bg-primary` with a `stroke-background` check.

## Choosing the control

| The question | Control |
|---|---|
| One of two to about five short options, all worth seeing | Radios stacked vertically, or a segmented control when the labels are one or two words and the choice changes what is on screen (Monthly / Yearly, List / Grid) |
| One of six to about ten | Radios, stacked; a select only where space is tight |
| One of a long list people know (country, time zone) | A select, or a search-as-you-type field once the list passes about fifty |
| A small number, changed by one or two (guests, seats, quantity) | A stepper: − and + beside the value, each a 44px target on a phone; a plain number field for anything larger or arbitrary |
| Yes or no, saved when the form is submitted (consent, "send me updates") | A checkbox, its label phrased so that checked means yes |
| On or off, taking effect the moment it is flipped (a setting, a billing period that rewrites prices) | A switch, with a label that names what "on" does |
| Several independent yes/no choices in a grid (notification channels, permissions) | Checkboxes, never a wall of switches |
| An important choice where each option carries a price, a description or a picture | Option cards: each a `<label>` holding a real radio, the selected card marked by `has-checked:border-primary`; the circle stays visible so single choice is obvious |

- Radios and checkboxes in a group stack one per line. A horizontal row of "○ Email ○ Phone ○ Post" leaves each label floating between two circles.
- A select hides its options and costs two precise clicks, so three options in a select is the wrong control. Quantity in a select is worse: a stepper or a number field.
- Labels on checkboxes are positive: "Send me product updates", never "Don't send me…". A visitor should be able to read the label as "Yes, …".
- When a group allows exactly N picks, say so above it ("Pick three") and show a live count ("2 of 3"). An extra pick gets a quiet note beside the count rather than disabling the remaining options.

## Input and button pairs

The fused pair — a field and a button welded along a shared border, with the inner corners squared off — is the dated version. There are two good ones.

- **Side by side.** A `gap-2` or `gap-3` between two complete shapes of equal height. The input is `min-w-0 flex-1`, the button `shrink-0`. Below `sm:` they stack (`flex-col sm:flex-row`) and the button goes full width.
- **Button inside the field.** The wrapper is the field: it carries the border, surface and radius; the input inside is borderless and transparent with `min-w-0 flex-1`; the button sits at the end with a 4px inset all round and a radius 4px tighter than the wrapper's. Build it as a flex row rather than an absolutely placed button over reserved right padding, because the button label will change and padding sized for "Join" clips the input under "Request early access". Focus belongs to the wrapper: in the stylesheet, outline the wrapper when it `:has(input:focus-visible)` and silence the input's own outline.

Search is the same pair with a magnifier: a `fill-muted-foreground/80` or `stroke-muted-foreground/80` icon inside the leading padding, `type="search"`, and a button that may be icon-only if it has an `aria-label`. Fine print under a pair is `text-muted-foreground` at 13px, and the pair looks finished without it.

## Sign-in and sign-up pages

The layout is a narrow column, optically centered or set slightly above center: brand mark, a short `font-display` heading, the fields, a full-width primary button, then the quiet links. "Forgot password?" sits at the far end of the password label's row, where the eye is when it is needed. An alternative provider goes under a labeled hairline divider as an outlined `border-border-strong` button, never a second filled one.

The backdrop decision matters more here than anywhere, because the page is nearly empty. A bare form wants a committed surface: the page's own `bg-background`, or a full `bg-foreground` page with `text-background`. The in-between tone, `bg-muted`, works only when the form sits on it inside a distinct `bg-card` card with a hairline; bare fields floating on a mid-tone look unfinished. A split layout gives the second half to `bg-foreground` with one testimonial or a drawn product visual, and that half disappears below `lg:`.

Sign-up adds fields, not decoration: the terms sentence sits in `text-muted-foreground` beneath the button with its links in `text-foreground`, and passwords use `autocomplete="new-password"` there, `current-password` on sign-in.

## Longer forms

- **One column.** A second column of fields makes the eye zig-zag and gets one side skipped. The exception is the short related pair above.
- **Fewest fields first.** Every field costs completions. Ask only what the next step needs, ask why where it is personal ("so the courier can reach you"), and turn optional extras into an opt-in: a checkbox "Text me delivery updates" that reveals the phone field when checked.
- **One "Full name" field** (`autocomplete="name"`) unless the data truly needs given and family names apart; split fields fail many naming conventions.
- **Group, then step.** Up to about ten or twelve fields stay on one page, grouped under small headings with more space between groups (`space-y-10`) than between fields (`space-y-6`). Past that, or when an answer changes what comes next, split into steps of about five related questions, easiest first, with "Step 2 of 4" and a segmented bar above the step's heading. Say at the start how long it takes and what to have ready.
- **Moving between steps.** "Continue" is the step's primary, under the last field. "Back" is a ghost link at the top, above the step heading, where it cannot be hit instead of Continue. The last step before anything is charged or sent is a review screen with a "Change" link beside each section.
- **A wide page with a narrow form** puts each group's heading and one line of explanation in a left column (about a third) and the fields on the right, so the fields keep their width and the page does not look empty.
- **Settings that save on submit** show "Unsaved changes" with Save and Discard as soon as something changes (pinned to the bottom on a long page), and warn before the visitor navigates away. Settings that apply instantly use switches, say "Saved" briefly, and need no Save button.

## Card details and checkout fields

| Field | Markup | Width |
|---|---|---|
| Email | `type="email" autocomplete="email"` | sign-in width |
| Card number | `inputmode="numeric" autocomplete="cc-number"`, spaced in fours, card-brand mark inside the field's end | full width of the payment group |
| Expiry | `inputmode="numeric" autocomplete="cc-exp"`, "MM / YY" in the help text | `w-[10ch]` |
| CVC | `inputmode="numeric" autocomplete="cc-csc"`, help "3 digits on the back" | `w-[8ch]`, beside expiry |
| Name on card | `autocomplete="cc-name"` | full |
| Postcode | `autocomplete="postal-code"` | `w-[12ch]` |

Card data is never `type="number"`, which adds spinners and drops leading zeros. A processor's hosted fields replace these inputs in production; the mock still draws them to the same recipe. The structure of the checkout page around them is in [conversion.md](conversion.md).

## Honest forms

A form is where a site asks for something, so it is where trust is won or lost.

- Ask only for what the next step needs: a newsletter is an email address; a demo request does not need a phone number unless someone will call.
- Nothing that costs money or consent is pre-checked. Marketing opt-ins start unchecked.
- The decline option is plain ("No thanks"), never a line written to shame the visitor out of saying no.
- Cancelling or unsubscribing is as easy as signing up, and the button that starts it says so.
- On a payment step, the total, including tax and delivery, is visible before the button, and the button states it ("Pay $48.00").

## In practice

- Design for copy you cannot see: labels, placeholders, button text, help text and fine print may all be longer or shorter than the ones you drew, and a select may have three options or thirty.
- Forms often ship as static markup for someone else to wire up. Give every control a `name` so that wiring is a one-line job, and leave `action` neutral.
- A block can be placed twice on a page, and then `id`/`for` pairs collide. Wrapping the control in its `<label>` needs no id; where an id is unavoidable, derive it from something unique to each instance rather than hard-coding `email`.
- The field recipe (transition, focus offset, wrapper focus) lives once in the global stylesheet beside the site-wide `:focus-visible` rule. If a design's recipe removes the outline on fields, what replaces it must still be plainly visible to a keyboard user — a 3px `primary/10` halo alone usually is not; pair it with a `border-primary` edge.
- No `dark:` layer: a dark design's fields are the same utilities over dark token values. Check that `border-border` is still visible against `bg-card` there; if it is not, the field uses `border-border-strong`.

## Check

- Every field, select and button in a row shares one height and one radius family, on every page of the site.
- Tabbing through the form shows a clear accent (or foreground) outline on each control, tight to the box on text fields, around the whole wrapper on a nested pair.
- At 390px no field text is under 16px, checkboxes and switches are the larger size, and a side-by-side pair has stacked with a full-width button.
- Doubling the button label's length does not clip the input or push the pair off its row.
- No script toggles a class to show a checked, invalid or disabled state; the markup uses state variants only.
- No consent or paid option is pre-checked, no decline option is written to shame, and a payment button states the total it will charge.
- The sign-in page is a bare form on `bg-background` or `bg-foreground`, or a `bg-card` card on a tone — not bare fields on `bg-muted`.
- Short answers (CVC, expiry, postcode, quantity) sit in short fields; no field is drawn as an underline alone.
- Loading the form and tabbing past every field shows no error; submitting it empty shows every error at once, and fixing one clears it as you type.
- Each choice uses the control its question calls for: no select with three options, no switch that waits for a Save button, radios and checkboxes stacked one per line.
- A form of more than about twelve fields is grouped or stepped, in one column, with "Back" at the top and the primary under the last field.
- Card fields carry the right `autocomplete` and `inputmode`, and none is `type="number"`.
