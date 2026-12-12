# The working product

**Answers the brief:** software whose value is a visible change in state. The visitor has seen a hundred landing pages that promise speed; they want to see the thing work.

## Beliefs and evidence

| The visitor needs to believe | The page shows |
|---|---|
| I understand what this does | The product's main object, drawn in markup, in a real state |
| It changes something I care about | The same object before and after: blocked, then done |
| It fits how my team already works | The two or three integrations that actually exist, named |
| It is safe to try | The price, and what happens when the trial ends |

## Skeleton

```text
DESKTOP 1440
┌──────────────────────────────────────────────────────────────┐
│ mark  Name            Product  Pricing  Docs    [Start free] │
├──────────────────────────────────────────────────────────────┤
│ Headline, left, 2 lines, says what it does                   │
│ One-line lede                          [Start free]  See how →│
│                                                              │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ BLOCKED          IN PROGRESS         DONE                │ │
│ │ ┌───────────┐    ┌───────────┐       ┌───────────┐       │ │
│ │ │ Task A    │    │ Task C    │       │ Task B  ✓ │ ←one  │ │
│ │ │ waiting on│    │           │       │ 2 days    │  card  │ │
│ │ └───────────┘    └───────────┘       └───────────┘  lifted│ │
│ └──────── drawn window, runs to the container edges ───────┘ │
├──────────────────────────────────────────────────────────────┤
│ Step 1 (text left)        │  the SAME task card, blocked     │
│ Step 2 (card left)        │  text right: what unblocked it   │
│ Step 3 (text left)        │  the same card, done, with time  │
├──────────────────────────────────────────────────────────────┤
│ Works with: three named tools, as a plain sentence           │
│ Pricing: two plans in a ledger, the trial terms in one line  │
└──────────────────────────────────────────────────────────────┘

PHONE 390
┌──────────────────┐
│ Headline         │
│ Lede             │
│ [Start free]     │
│ ┌────────────────┼──  ← window cropped to ONE column
│ │ DONE           │     (the last), running off the
│ │ ┌───────────┐  │     right edge; type still legible
│ │ │ Task B  ✓ │  │
│ └────────────────┼──
│ Step 1 text      │
│ its card         │  ← steps stack text-then-card
└──────────────────┘
```

## Why it works

The hero is the demonstration. One task is followed down the page, so the story is "watch this one thing get unstuck" instead of a tour of features. Because the product is drawn in markup, it is sharp, in the page's own tokens, and tells the truth about what the interface contains. The claims are small and each one sits beside the thing that proves it.

## Borrow

- One object followed through a change of state, as the spine of the page.
- The product drawn, not screenshotted, with one element lifted or overlapping to give it depth.
- Integrations and pricing stated as plain facts, late and briefly.

## Do not copy

- The kanban board. Follow whatever this product's own object is: an invoice being reconciled, a build going green, a route being replanned.
- Three steps. Use as many states as the real change has.
- The window sitting under the headline; it may sit beside it or be edge-anchored.

## Fails when

- The product has no visual state to show (an API, a compliance service). Lead with a request and its response, or with one plain sentence about what it does and a list of real work.
- The drawn UI would show features that do not exist. Draw only what ships.
- The change takes a paragraph to explain; then the object is wrong, pick a simpler one.

## Before and after

**Before.** "Ship faster, together." centered over a tilted dashboard screenshot with a purple glow. Then "Everything you need" over six icon tiles, a row of invented customer logos, and three testimonials from people who do not exist.

**After.** The same product and palette. The headline says what the tool does in its own words. One task card moves from blocked to done across the hero window and is picked up again in three short steps. The logos and testimonials, which the brief never supplied, are gone; the price and trial terms took their place.
