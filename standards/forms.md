# Forms

Fields, choices, the email-plus-button pair, and the sign-in page. The one thing to get right: a site has a single field recipe — one height, one edge, one radius, one focus answer — and every control on every page is that recipe.

**Reach for this when:** a newsletter or waitlist signup, a contact or demo-request form, a search box, a consent checkbox, a plan or billing switch, a select, a sign-in, sign-up or password-reset page, an error or disabled state

## The thinking

A form is the moment a visitor stops reading and starts doing, so it is where a site's finish gets tested by hand: they tab through it, mistype, tap it with a thumb, let the browser autofill it. What makes a form feel expensive is restraint: fields are quiet boxes that share the buttons' height and corner, labels are small and dark, and the only loud thing is the submit button.

The second idea is that the browser already knows the state of every control — checked, focused, disabled, invalid. Style from that state in CSS and the form is correct before any script loads, under autofill, and after the owner wires it to a backend you have never seen. A script that toggles classes to mirror state is a second source of truth, and it drifts.

## The field

- **Height and corner come from the buttons.** A field beside a button is the same height (44–48px) and the same radius family: pill with pill, `rounded-lg` with `rounded-lg`. Horizontal padding grows with the radius — about `px-3.5` on a soft corner, `px-5` on a pill — so the text never crowds the curve.
- **Surface one step off its backdrop.** `bg-card` on the background, `bg-background` inside a panel card. Text is `text-foreground`, the placeholder `placeholder:text-muted-foreground/80`, which still has to reach 4.5:1 on the field's surface. A placeholder is an example value that vanishes on the first keystroke, so nothing the visitor needs lives there, and it never doubles as the label. A floating label that starts life as a placeholder is a tell.
- **One edge, and it is translucent.** An opaque gray border under a drop shadow goes muddy, because the shadow darkens a line that was already a flat color. `border-border` and `border-border-strong` are low-alpha ink, so they sit cleanly over a shadow. Hairline only, or hairline plus the page's one soft shadow — the same on every control. The edge is what tells a visitor this is a field, so it reaches 3:1 against the surface around it, unless the field's fill already differs from that surface by as much: tune `input` or use `border-border-strong`.
- **16px on a phone.** iOS zooms the page when a focused field's text is under 16px. Designs often set fields at 15px for desktop; write `text-base sm:text-[15px]` rather than a smaller size everywhere.
- **Focus hugs the box.** The site-wide ring floats 2px off links and buttons, which is right for them. Around a text field, a select or a textarea that gap reads as a second box, so the field recipe in the global stylesheet pulls the outline in (`outline-offset: -1px`) until it lies over the border. One rule, not a `ring-*` on each input.
- **Width follows the expected answer.** A sign-in column or a lone field is about 20rem (`max-w-xs`); by 24rem an email field looks stretched around its thirty characters. An email-plus-button row can run to about 28rem because two things share it.

## The form as a whole

- **One column.** Fields stack. Side by side is for pairs that are one answer (first and last name, city and postcode, expiry and security code), and they stack on a phone.
- **Spacing shows the grouping.** A label sits 6–8px above its field; fields sit 24–32px apart; groups of fields sit further apart again under a small heading.
- **Ask for less.** Every field removed raises the number of people who finish. An optional field is marked "(optional)" in its label; where nearly everything is required, that is the only marking needed.
- **The submit is never disabled to signal an incomplete form.** It stays live, and a press is answered with what to fix.
- **Never block paste**, in a password, a code or an email confirmation. No second "confirm password" field: offer a show and hide toggle instead.
- **Long forms are split into steps** of related fields, with the step count shown, earlier answers kept through Back and after an error, and a review before anything final.

## Choosing the control

| The answer is | Use |
|---|---|
| one of two to five options, all worth seeing | radios, or a segmented control for two or three short ones |
| one of six to about fifteen | a select |
| one of many, or searchable | a combobox |
| any number of several | checkboxes |
| on or off, taking effect at once | a switch |
| on or off, sent with the form | a checkbox |
| a number in a small range | a stepper or a plain number field; a slider only when the exact value does not matter |
| a date | three plain fields or one typed field for a known date (a birthday); a picker for a date being chosen |

A switch describes its on state and never needs "Save". A segmented control's selected segment is the strong change (a raised or reversed plate); hover is visibly less than selected.

## Labels, help and errors

A visible label sits above its field at 14px, `font-medium text-foreground`, 6–8px clear of the box; optional help text goes below the field in `text-muted-foreground` at 13–14px. Placeholder-only fields are acceptable in two places: a single-field pair whose button names the action ("Subscribe"), and conventional address or card groups under a plain block heading such as "Shipping address". In both the control still has a name for assistive technology — an `sr-only` label or `aria-label`.

An error takes the help text's position instead of adding a new line somewhere else, so the layout does not jump. It changes two things: the field's edge and the message color. Color alone is not the signal; the message says what to fix ("Enter a work email"). The red is a role token added to `@theme` (`--color-danger`), and it is driven by state — `aria-invalid:border-danger` or `user-invalid:border-danger` — so the owner's validation only has to set an attribute. Disabled controls drop to `bg-muted` with `text-muted-foreground/80` and lose their hover answer.

When a field may complain:

- Not while the visitor is still typing it for the first time. Validate when they leave the field or submit; once a field is marked wrong, re-check as they type so the error clears the moment it is fixed.
- On submit with errors, focus moves to the first invalid field. A long form also gets a short summary at the top that links to each one.
- The field carries `aria-invalid="true"` and `aria-describedby` pointing at its message, so the message is read with the field.
- An error never clears what was typed, and help that prevents the mistake ("At least 12 characters") is shown before it, not after.
- Success is shown only after the thing really succeeded, and says what was received and what happens next ([states](states.md)). A form with nothing behind it says so plainly; it never prints a fake "Sent".

Markup that every control carries: a `name`; a label association, or `aria-label`; the right `type`, `autocomplete` and `inputmode` (`autocomplete="email"`, `given-name`, `tel`, `street-address`, `postal-code`, `cc-number`, `one-time-code`; `inputmode="numeric"` for codes and card numbers, `decimal` for amounts), so the browser fills what it knows and a phone shows the right keyboard; and an explicit `type` on every button, `submit` inside the form and `button` for anything else, because a bare button inside a form submits it.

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

## Input and button pairs

The fused pair — a field and a button welded along a shared border, with the inner corners squared off — is the dated version. There are two good ones.

- **Side by side.** A `gap-2` or `gap-3` between two complete shapes of equal height. The input is `min-w-0 flex-1`, the button `shrink-0`. Below `sm:` they stack (`flex-col sm:flex-row`) and the button goes full width.
- **Button inside the field.** The wrapper is the field: it carries the border, surface and radius; the input inside is borderless and transparent with `min-w-0 flex-1`; the button sits at the end with a 4px inset all round and a radius 4px tighter than the wrapper's. Build it as a flex row rather than an absolutely placed button over reserved right padding, because the button label will change and padding sized for "Join" clips the input under "Request early access". Focus belongs to the wrapper: in the stylesheet, outline the wrapper when it `:has(input:focus-visible)` and silence the input's own outline.

Search is the same pair with a magnifier: a `fill-muted-foreground/80` or `stroke-muted-foreground/80` icon inside the leading padding, `type="search"`, and a button that may be icon-only if it has an `aria-label`. Fine print under a pair is `text-muted-foreground` at 13px, and the pair looks finished without it.

## Sign-in and sign-up pages

The layout is a narrow column, optically centered or set slightly above center: brand mark, a short `font-display` heading, the fields, a full-width primary button, then the quiet links. "Forgot password?" sits at the far end of the password label's row, where the eye is when it is needed. An alternative provider goes under a labeled hairline divider as an outlined `border-border-strong` button, never a second filled one.

The backdrop decision matters more here than anywhere, because the page is nearly empty. A bare form wants a committed surface: the page's own `bg-background`, or a full `bg-foreground` page with `text-background`. The in-between tone, `bg-muted`, works only when the form sits on it inside a distinct `bg-card` card with a hairline; bare fields floating on a mid-tone look unfinished. A split layout gives the second half to `bg-foreground` with one testimonial or a drawn product visual, and that half disappears below `lg:`.

Sign-up adds fields, not decoration: the terms sentence sits in `text-muted-foreground` beneath the button with its links in `text-foreground`, and passwords use `autocomplete="new-password"` there, `current-password` on sign-in.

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
- Fields are one column, each with a visible label above it; no placeholder stands in for a label outside the two allowed cases.
- Every field's edge (or fill) reaches 3:1 against its surround, and placeholder text reaches 4.5:1.
- Submitting an empty form moves focus to the first invalid field, each error says what to do, and nothing typed is lost.
- The submit button is live before the form is complete, paste works in every field, and each field has the right `autocomplete` and keyboard.
- The sign-in page is a bare form on `bg-background` or `bg-foreground`, or a `bg-card` card on a tone — not bare fields on `bg-muted`.
