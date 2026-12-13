# Redesigning

Changing a page that already exists. The risk is not that the new version is ugly. It is that the new version is prettier and worse: a link gone, a fact reworded, a section a visitor relied on quietly dropped.

**Carry this into:** "redesign this", "make it better", "polish this", "clean this up", any edit to a page somebody else built or approved.

## The idea

A page that exists has decided things, and has been used. Some of what it decided is good and invisible: the order a returning visitor knows, the wording legal approved, the form that posts to the right place. A redesign starts by finding out what is there and what works, and only then changes what the request asked to change.

## Three depths that do not blend

The request names the depth. When it does not, take the shallowest that answers it and say which you took.

| Depth | Stays | Changes |
|---|---|---|
| Polish | the system and the layout | named defects only: contrast, states, spacing slips, alignment, broken wraps, generic tells |
| Restyle | the layout and content | the system: type, color, radius, depth, motion |
| Rebuild | content and wiring | the system and the composition |

A polish that finds the concept itself wrong says so and recommends going deeper. It never smuggles a rebuild in. "Make it better" with nothing else is a polish plus a short list of what a deeper pass would change.

## What every depth keeps

- **The content.** Every fact, claim, name, price, date and quote. Nothing is invented that the page did not have.
- **The wiring.** Every link, form, field name, id, anchor, script hook and tracking attribute.
- **The brand, where one was chosen.** A logo, color or typeface the project names. A framework default (stock indigo, the system sans as a display face) is not a brand and may be replaced; say that you did, in case it was.
- **The words**, unless a specific copy rule names the line. List every changed line before and after. Never reword terms, disclaimers or consent text.
- **What makes it accessible.** A polish pass never quietly removes an `aria-` attribute, an `alt`, a label, a semantic element, a focus style, a reduced-motion guard, a text-wrap utility or a token in favor of a literal.

## Before touching it

Look at the rendered page first, at desktop and phone width, before reading its code or any checklist. Then write four lines:

1. What the page is for.
2. What works and stays. At least one thing.
3. What reads as generic or generated.
4. What is broken.

## The order of a polish

Fix in this order, and stop when the request is answered: what is broken (overflow, clipped text, dead controls), what cannot be read (contrast, size), what is inconsistent (two button recipes, three radii, drifting gaps), what is missing (states, focus, alt), then finish (optical alignment, wraps, timing). The cheapest fix that works is the right one: delete before restyling, use what the platform gives before building, reuse an existing recipe before writing a new one, correct a value before adding an element.

## Afterwards

- **What did the old page do better?** Name anything a visitor could do, read or find before that is harder now, and restore it.
- **Inventory.** Compare links, forms, headings and figures before and after. Anything missing is put back or named with its reason.
- Show the before and after at the same widths.

## Check

- Every link, form field, heading and figure from the old page is present, or is listed as dropped with a reason.
- The summary names one thing the old page did well and kept.
- Every reworded line is listed before and after; no legal, consent or pricing wording changed.
- No accessibility attribute, focus style or reduced-motion guard present before is absent after.
- The change is the depth that was asked for, and nothing outside it moved.
