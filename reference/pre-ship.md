# Pre-ship pass

The last look before work is handed over: a single yes-or-no pass over the rendered page, in order of how much a visitor would notice. Blocking lines must all be yes; polish lines are fixed when there is time and named in the report when there is not. The one thing to get right: every answer comes from the rendered page at a named width and state, or from a calculation, never from reading the source and assuming.

**Reach for this when:** about to say a page, block or change is done; after applying review fixes; handing a template to its owner; reviewing someone else's page and wanting an order to look in

## The thinking

Each file's Check list says what is visibly true when its part is right. This pass does not repeat them. It is the order to run them in and the few questions that cross files: does the page work, does one thing lead, can everyone use it, does it hold when the content changes, and does it look like this product and no other. Where a line points at a file, that file's Check list is the detail.

Look before judging. Render at 390px and at 1440px, tab through it, turn on reduced motion, and take a greyscale screenshot. Code that reads right renders wrong often enough that a pass run from source is not a pass. Where you could not look, write "not verified".

## Blocking

**It works**

- [ ] Every visible control does what it says (remove removes, the filter filters, the tab switches) or is visibly marked as outside this build. ([interaction](../foundations/interaction.md))
- [ ] Every in-page link lands on something visible at every width; no anchor points at content hidden on that breakpoint.
- [ ] With scripts off, all content is visible; a reveal hides content only under a class its script sets. ([accessibility](../foundations/accessibility.md), [motion](../foundations/motion.md))
- [ ] Every press answers on the same frame and finishes within about 300ms; nothing the visitor triggered waits on a reveal's duration. ([motion](../foundations/motion.md))

**One thing leads**

- [ ] Squinting at each view, a clear first, second and third read survives, and the first is what the view is for. ([hierarchy](../principles/hierarchy.md))
- [ ] Exactly one filled button per view, including dialogs; in a pricing row only the recommended plan's. ([actions](../standards/actions.md))
- [ ] The primary names its outcome as a verb and a noun; nothing reads "Submit", "OK" or "Click here". ([microcopy](../standards/microcopy.md))
- [ ] In the hero, headline, lede and call to action read in that order, and the source order matches. ([section openers](../standards/section-openers.md), [accessibility](../foundations/accessibility.md))
- [ ] Destructive actions are secondaries everywhere except their own confirmation view. ([actions](../standards/actions.md))
- [ ] Three accent elements or fewer in any viewport; three font weights or fewer on the page. ([color](../foundations/color.md), [type](../foundations/type.md))

**Everyone can use it**

- [ ] Contrast is calculated for every text and control color on every surface it sits on: `python3 scripts/contrast.py --css <stylesheet>` (and `--theme dark` if the project has one) reports no required failures, and text on photographs is checked at the worst spot. ([scripts](../scripts/README.md), [accessibility](../foundations/accessibility.md))
- [ ] In a greyscale screenshot every status, error, trend, chart series, button rank and current nav item can still be told apart. ([accessibility](../foundations/accessibility.md))
- [ ] Tabbing reaches every control in reading order with the global focus outline visible on every surface; dialogs and the phone menu trap and return focus. ([interaction](../foundations/interaction.md), [accessibility](../foundations/accessibility.md))
- [ ] Heading levels run in order with one `h1`; a skip link reaches `<main>`; meaningful images have `alt`, icon-only controls an `aria-label`. ([accessibility](../foundations/accessibility.md))
- [ ] At 390px the document is exactly 390 wide; at 320px and 200% zoom nothing scrolls sideways outside a deliberate scroller. ([accessibility](../foundations/accessibility.md))
- [ ] At 390px every action measures 44px on its own box, body text is 16px or more, and the call to action is not buried under a tall visual. ([actions](../standards/actions.md), [layout](../foundations/layout.md))
- [ ] Under reduced motion every state still shows and nothing travels; nothing flashes or moves on its own without a pause. ([motion](../foundations/motion.md))

**Forms are honest**

- [ ] Every field has a visible label above it, or is one of the two accepted placeholder-only cases with an accessible name. ([forms](../standards/forms.md))
- [ ] Errors take the help text's place, say what to fix, and change more than color; the error state has been rendered, not imagined. ([forms](../standards/forms.md))
- [ ] Any disabled control shows why beside it. ([accessibility](../foundations/accessibility.md))
- [ ] Nothing that costs money or consent is pre-checked; the decline is plain; a payment button states the total. ([forms](../standards/forms.md))

**Nothing is invented**

- [ ] No review, rating, metric, customer, logo or feature that the brief did not supply; stand-ins are clearly stand-ins, and a real business's site invents no people. ([stand-in content](stand-in-content.md), [social proof](../standards/social-proof.md))
- [ ] Urgency and scarcity are facts or absent. ([microcopy](../standards/microcopy.md))
- [ ] The numbers on the page agree with each other: counts match their lists, totals match their lines, a 4.8 rating is not five full stars, chart bars match their values, status colors match status words.

## Polish

**It holds when the content changes**

- [ ] Doubling the longest headline and halving the shortest description breaks no block; adding and removing one item leaves every grid, divider and button row intact. ([designed for data](../principles/designed-for-data.md), [surfaces](../foundations/surfaces.md))
- [ ] Each component has been seen empty, with long content, with a missing image and with many items, and the empty states point at the next action. ([designed for data](../principles/designed-for-data.md), [restraint](../principles/restraint.md))

**One system**

- [ ] One recipe each for buttons, cards, openers, eyebrows and fields; one left edge from header to footer. ([one page, one system](../principles/one-page-one-system.md), [layout](../foundations/layout.md))
- [ ] Grouping reads from spacing alone, smaller gaps inside groups than between them, every value a Tailwind step; no card sits inside another. ([surfaces](../foundations/surfaces.md))
- [ ] One radius family, at most two shadow values, no thick accent bar around a rounded corner. ([shape and depth](../foundations/shape-and-depth.md))
- [ ] Block markup has no hex values, palette utilities, `text-white` or arbitrary colors. ([color](../foundations/color.md))

**Type and copy**

- [ ] Body text runs 65ch or less, headings and ledes carry their own `ch` measure, no heading ends on a lone word, and a centered lede stays under about 120 characters. ([type](../foundations/type.md), [section openers](../standards/section-openers.md))
- [ ] Numbers in stats, prices and tables are tabular, with smaller, quieter units on the figure's baseline. ([data display](../standards/data-display.md))
- [ ] Curly quotes, real dashes, sentence case, one name per action across the site. ([microcopy](../standards/microcopy.md))

**Character**

- [ ] Five details on the page could only belong to this product. ([stand-in content](stand-in-content.md))
- [ ] You can name the one signature element, and the success message, error messages and 404 each pass the neighbor test. ([restraint](../principles/restraint.md))
- [ ] Running [generic tells](generic-tells.md) against the render finds nothing left that the design did not choose on purpose.
- [ ] No two neighboring blocks share a composition, and padding varies down the page on purpose. ([rhythm and variety](../principles/rhythm-and-variety.md))

## Reviewing someone else's page

The rule for reporting is the one in the skill's "Reviewing with it" section: a finding needs a rule, must show at a named width and state, and gets one correction in the design's own tokens. This order helps you find candidates; it does not lower that bar.

1. **Read the intent first.** What the page is for, who it is for, and its one main action. If nobody said, infer it from the page and state the assumption in one line. A product screen and a marketing page are judged by the same files, with different amounts of character expected.
2. **Look at the real thing.** Render it at 390px and 1440px. Read the actual values from the code (sizes, colors, spacing, radii) rather than estimating from a screenshot; if all you have is an image, say the values are estimates.
3. **First glance.** Squint, and write what is seen first, second and third, then what should be. A mismatch is a finding only when it breaks a rule in [hierarchy](../principles/hierarchy.md) or [actions](../standards/actions.md).
4. **Works before looks.** A control that does nothing, a flow that dead-ends or text nobody can read outranks every visual finding.
5. **The logic pass.** Read the content the way a visitor would: do the numbers agree, does the order serve the task, does each label match what it labels? Visual review misses these.
6. **Missing states.** If you only saw the happy path, list the states you could not see (empty, error, long content, phone) as "not verified" rather than guessing at them.
7. **Then the files.** Walk the Check lists that apply, and this page's blocking lines.

Write each surviving finding as: what you saw and where (element, width, state); the rule it breaks; the one correction in tokens and existing recipes, with the copy rewritten in full when copy is the problem. Order by how much a visitor would notice, lead with the strongest three, and say in a line what works so it survives the fixes. "Nothing to fix here" is a valid result.

## Check

- Every blocking line above was answered yes from a render, a keyboard pass or a calculation, not from reading the source.
- `scripts/contrast.py --css` was run on the project's stylesheet and reports no required failures.
- Anything that could not be verified is named as "not verified" in the report, with the width or state that was not seen.
- Any polish line left as no is named in the report.
