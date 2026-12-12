# Conversion

The shape of a page that asks for something — a sign-up, a demo request, a purchase, a trial — and of the flow that follows the click. The one thing to get right: at every ask the visitor can see what they get, what it costs them, and the one thing to press, with their doubt answered right beside it.

**Reach for this when:** a landing page or campaign page, ordering the blocks of a home page, writing a call to action and the line beneath it, deciding where proof goes, a sign-up or trial flow, a checkout, a first screen after sign-up, a cancellation flow, anything with a countdown, a discount or "only a few left"

## The thinking

Every ask is weighed in the gut: the benefit as felt against the cost as felt — time, money, fields to fill, the risk of being wrong. Design moves both sides. The benefit grows when it is concrete and shown, and the cost shrinks with every field removed, every surprise taken out, every doubt answered before it is asked. A page that converts is rarely clever; it is clear about the offer and quiet about everything else.

The second idea is honesty as craft. Pressure that relies on a trick — a timer that resets, a pre-checked add-on, a cancel button hidden three screens deep — may lift one number this week, but it is what a visitor remembers. Every persuasive device here has an honest form, and only that form is used.

## The first screen

Within a few seconds of landing, the first screen answers four questions: what this is, who it is for, why this one, and what to do. The type and measure of the hero's stack are in [section-openers.md](section-openers.md); this file is about what it says.

- **Plain category words somewhere in view.** A clever headline needs a literal lede beside it: "Invoicing software for freelance designers". A visitor who has to scroll to learn what the product is has already left.
- **Name the audience.** "For clinics with 2–20 staff" persuades more than a page written for everyone.
- **"Why this one" is a real difference:** a capability, a number of hours or dollars saved, the moment it is for ("Tax season in six weeks?"). Never an invented deadline.
- **Show the product, readable.** A drawn crop of the screen that proves the headline, not the whole app shrunk to a thumbnail ([imagery](../foundations/imagery.md)).
- **Nothing in front of it.** No splash, pop-up or consent wall over the hero, and no slow video that has to load before the headline means anything.

## One ask per view

The rank rules are in [actions.md](actions.md): one filled button per view. On a page that asks for something, that means more.

- **Decide the ask.** A page has one main action, repeated, and every block leads toward it. A secondary for visitors not ready yet is a lower rung of the same ladder ("Watch the 2-minute demo", "See a sample report"), outlined or ghost, never a second, different main ask.
- **Repeat it, word for word.** The main action reappears after the strongest proof and in a closing block that restates the headline's promise, with the same label each time.
- **Fewer exits on a campaign page.** A page bought with ad traffic can trim the header to the brand and the call to action, plus at most a couple of in-page links. A site's home page keeps its full header.
- **Keep the button by what it acts on:** the price, the quantity, the plan. Count the clicks and scrolls between wanting and doing; each one is a cost.

## The words on the ask

- **Verb plus what they get**, two to five words: "Start your free trial", "Book a 20-minute demo", "Get the template". Generic labels follow [microcopy](microcopy.md)'s rule: none.
- **The label is a promise the next screen keeps.** "Start free" that opens a card form feels like a trick; change the label or the flow. Click every call to action and read the screen it opens against its words.
- **Risk reducers sit right under the button,** one line in `text-sm text-muted-foreground`, up to three facts joined by " · ": "Free for 14 days · No card needed · Cancel anytime". Each must be true of this exact flow.
- **Proof answers the doubt where it arises.** A metric or the name strip under the hero, one quote beside the feature it backs, refund terms beside the pricing, one short line beside a sign-up form ("We never share your email"), security and the guarantee beside the pay button. What counts as strong proof is in [social-proof.md](social-proof.md); it is never invented ([stand-in content](../reference/stand-in-content.md)).

## Order of blocks

Each block answers the next question in the visitor's head, in the order they ask it: what is it, is it for me, does it work, what does it cost, what is the risk, how do I start. Pick the order by how much the visitor already knows.

| The visitor | Usually arrives from | Order |
|---|---|---|
| Feels the problem, knows no solutions | content, a cold ad | the problem in their words and the outcome → what it costs them now → the approach → how it works → proof → offer → questions → the ask. Longer; the ask can be a lower rung |
| Comparing tools | a category search | the difference and the product → name strip → features as outcomes → against the usual way → quotes → pricing → questions → the ask |
| Knows the product, deciding | the brand's name, email, a return visit | name, offer and price or trial → strongest proof → pricing → objections → guarantee → the ask. Short |
| Ready | anywhere | straight to pricing or sign-up, not a landing page |

- Features are written as outcomes, with the mechanism in the supporting line: "Get paid in two days, not thirty" over "Automated reminders". How to lay them out is in [feature-sections.md](feature-sections.md).
- A low-cost ask (a newsletter, a free tool) can be a single block: one line of value and one field. The more the ask costs, the longer the page and the more often the ask repeats.

## Sign-up

- **The fewest fields that work.** A newsletter is an email. A free account is an email and a password, or an email and a magic link. A paid plan adds payment and nothing else. Role, team size and company are asked after the first useful moment, one per screen, skippable, with the reason.
- **Passwords** get a show/hide toggle and visible rules in the help text below the field; no "confirm password" field.
- **Say what's coming.** A trial that needs a card says so before the form, along with the charge: "You'll be charged $29 on Jan 23 unless you cancel. We'll remind you three days before."
- The layout of the page itself is in [forms.md](forms.md); beside the form on desktop, one quote or three short benefits, not a second ask.

## Checkout

- **Guest by default** for one-off purchases; an account is offered on the confirmation page ("Save your details for next time — add a password"). For subscriptions the account is the product: email plus payment.
- **Express payment first** (Apple Pay, Google Pay, Link) when the processor supports it, then a labeled divider "or pay with card".
- **Every cost early.** Delivery, tax and fees appear on the product or cart page, not first at the last step. The total, including them, sits right above the pay button, and the button states it ("Pay $48.00", "Start trial · $0 today").
- **The order summary stays visible:** a column beside the form on desktop, sticky as the form scrolls; on a phone a collapsed bar at the top ("Show order summary · $48.00") that expands. Items can be changed without leaving.
- **Trust next to the button, not in the footer:** a small lock icon and "Secure payment via Stripe" (naming the real processor), the accepted cards, and the refund terms in one `text-muted-foreground` line. Only seals the business actually holds.
- **A review step** before charging for multi-item orders; then a confirmation page with the order number, what was charged, what happens next and that an email was sent ([feedback-and-states.md](feedback-and-states.md)).
- Field-level detail (autocomplete, widths, card fields) is in [forms.md](forms.md).

## After the click

- **The first screen after sign-up does something.** It is an empty state whose one action produces the product's core result quickly — the first invoice sent, the first report shown — not a tour of eight tooltips. Hints, if any, appear at the moment of use, three at most, each beside the control it explains.
- **A setup checklist** of three to five tasks with real progress, as in [feedback-and-states.md](feedback-and-states.md); celebrate a real milestone briefly, never in the way of the next task.
- **Leaving is as easy as joining.** "Cancel subscription" is a visible link in settings, leading to one screen: what they lose and when access ends, an optional one-question reason, at most one offer to stay as a secondary, and a primary "Cancel subscription". Then a confirmation and an email.

## Honest pressure

Every pressure device has a version that is true. Use that one or nothing.

| Device | The honest form | Never |
|---|---|---|
| Urgency | a real end date ("Offer ends Jan 31") | a countdown that resets on reload |
| Scarcity | the real stock count, from data | "Only 2 left" that never changes, "14 people viewing" |
| Anchor price | a higher plan people really buy, shown in order | a plan that exists only to make another look cheap |
| Strike-through | a price that was actually charged | an invented "was" price |
| Defaults | the choice most people want, preselected when it costs nothing | pre-checked add-ons, insurance, donations, consent |
| Declining | a plain "No thanks" | a line that shames the visitor for saying no |
| Price | the full price, mandatory fees included, from the first time it is shown | fees that appear at the last step |
| Trials | the charge date stated up front and a reminder before it | a trial that silently becomes a subscription |
| Equal choices | equal visual weight ("Accept all" and "Reject all") | a large button and a gray link |
| Asking again | ask once, respect no, change it in settings | the same modal on every visit |

[Forms](forms.md)'s "Honest forms" and [microcopy](microcopy.md)'s urgency rule are the short versions of this table.

## Testing a page without traffic

- **Five-second test.** Screenshot the first viewport at 1280 × 800 and at 390 × 844. From the image alone, write what it is, who it is for, why this one, and what to press. Any answer that needs the nav, a scroll or prior knowledge sends you back to the hero.
- **Squint test.** Blur the screenshot (`filter: blur(8px)` on `body`) and drop it to grayscale. The two strongest shapes are the headline and the main action; on pricing, the recommended plan.
- **Promise test.** Click every call to action and check the next screen delivers its words and its risk reducers.
- **Objection walk.** List the visitor's questions in order and point to the block that answers each, with proof beside it.

## Check

- The first viewport, at both widths, says in plain words what the product is, who it is for, why this one, and what to press.
- One main action per page, repeated with the same label, each time with a true risk-reducer line beneath it; any secondary is a lower rung of the same ask.
- Every call to action opens a screen that keeps its promise.
- Proof sits beside the doubt it answers, and every piece of it is real or plainly stand-in.
- Block order matches how much the visitor knows; features are written as outcomes.
- Sign-up asks only what the first step needs; a card-required trial names the charge and date before the form.
- Checkout shows every cost before the last step, keeps the summary in view, states the amount on the button, and puts trust marks beside it.
- Cancelling takes no more steps than signing up did.
- Nothing on the page uses a pressure device in a form the table marks "never".
