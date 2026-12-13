# Copy

What the words say. [Microcopy](microcopy.md) covers their mechanics (punctuation, case, form); this covers their content, because the stand-in copy a design ships with is visible on every page and is usually the first thing that makes it look generated. The thing to get right: every line could be said by this business only.

**Reach for this when:** writing or standing in a headline, a supporting line, a button label, a feature list, an error, an empty state, a plan description, reviewing a page whose design is fine and still feels generic.

## The thinking

A visitor reads the headline before noticing the typeface. A beautiful hero that says "The modern platform for teams" has told them nothing, and they have seen that sentence a hundred times. Specific words do more for a design than any refinement of its spacing.

Write as the owner would say it across a counter: the brief's own nouns, a real place, a real number, the verb a customer would use. Three tests for any line. Can the reader picture it? Could it be proven false? Could only this business say it?

## Headlines and ledes

- **The hero headline** names what this is or what it does for whom, in about seven words. "Invoices that chase themselves" fits one product; "Software that works for you" fits all of them.
- **The swap test.** Put a competitor's name over the headline. If it still works, rewrite it with a noun only this business has.
- **Specific beats clever.** The place, the hour, the material, the result: "Sourdough at four, gone by ten." "Cut weekly reporting from four hours to fifteen minutes." A pun is a second-draft move, once a page at most.
- **The supporting line** says what it is, for whom, and the one difference, in a sentence or two. It carries one fact the headline did not.
- **Block headings state the point**, not the category: "Three loaves a morning", not "Our process"; "Every invoice reconciled by Friday", not "Features".
- **Headings-only test.** Read only the hero and the headings, top to bottom. If they tell this business's story, the rest is the right length.
- **A ceiling.** No heading runs past 12 words or 72 characters. One that does is a sentence of body copy set large: cut it, or move the rest into the supporting line.

## Buttons and links

- A button is the verb of what happens, plus its object where that helps: "Book a fitting", "Start free trial", "Get the checklist". "Submit", "OK", "Click here" and a reflexive "Learn more" say nothing.
- The same action has the same words everywhere it appears: header, hero and close.
- A label is a promise the next screen keeps. "Start free" does not lead to a credit-card form.
- A link names its destination ("Read the refund policy"), so it makes sense read alone.
- A second button beside the primary has a reason of its own. "Learn more" next to "Get started" is two ways of saying nothing.
- A reassurance line may sit under the primary action: up to three true facts joined by middle dots ("14-day trial · No card · Cancel anytime").
- Declining is neutral: "No thanks", never a line that shames the visitor for saying no.

## Features, proof and plans

- Features are written as outcomes: not "Unlimited projects" but "Run every client site from one account". Then the detail or the proof.
- A figure carries what it measures and over what period. Round, unsourced numbers read as invented.
- **A number or a superlative needs a source the owner supplied.** Without one, these do not ship: a percentage or a multiple ("40% faster", "3x"), a count of customers, users, teams, years, projects or reviews, and the claims "fastest", "most trusted", "#1", "the only", "trusted by", "award-winning", "studies show", "clinically proven". Say the thing that is true instead ("Open since March", "Two bakers, one oven"), or leave the line out.
- A plan description is who it is for and what it unlocks, in two short lines.
- FAQ answers lead with the answer: "Yes, both providers work out of the box."

## Economy

- One idea per sentence. Verbs over adjectives. A short line beside a longer one.
- Each fact appears once, where it does its work. One price or one claim printed in four sections reads as filler; so does a section whose last line restates its heading.
- An eyebrow, a caption and a heading never say the same thing three ways, and a section heading does not repeat the nav label that led to it.
- One word per concept across the site: not "workspace" here, "project" there and "board" in the footer for one thing.
- Default budgets for a marketing page: headline about seven words, block headings about six, an intro of one line, paragraphs of two short sentences, list items of a three-word label and a ten-word line.

## What reads as generated

Tells, unless the voice really is this:

- **Stock words**: seamless, effortless, robust, powerful, supercharge, unlock, unleash, elevate, empower, streamline, revolutionize, reimagine, cutting-edge, next-generation, world-class, best-in-class, game-changing, journey.
- **Stock lines**: "Built for the modern team", "In today's fast-paced world", "The future of X", "Where X meets Y", "Whether you're X or Y", "Say goodbye to", "Everything you need to", "Take your X to the next level", "Transform the way you", "Unlock the power of", "The all-in-one".
- **Stock cadences**: the manufactured contrast ("It's not just X. It's Y."), two clipped fragments as a headline ("Not a feature. A platform."), adjective triads ("fast, simple, powerful"), a run of negations ("No X. No Y. Just Z."), a colon title ("Focus: the app for…").
- **Invented precision**: suspiciously tidy figures, exactly three glowing testimonials, a wry house voice applied evenly to every block.
- **Dashes as rhythm.** Frequent em dashes in marketing copy read as generated; a comma, a colon or a full stop usually does it.

Any one of these, once, is fine. The same device three times on a page is the tell. The over-correction is its own tell: copy scrubbed of every figure of speech reads as flat as copy made of them.

## Tone by place

The voice is loudest in the hero and the close, and plain everywhere a visitor is deciding or stuck: pricing, FAQ, forms, errors, checkout, legal.

- **Errors**: what happened and what to do. No "Oops", no "Please", no blame.
- **Empty states**: what goes here and the one action that fills it.
- **Status**: parallel and short. "Saving changes…" then "Changes saved". No "successfully".
- **Confirmations**: name the thing and the consequence: "Delete 3 invoices? This can't be undone." with buttons "Delete invoices" and "Cancel".
- **Toggles** describe the on state. **Labels** are nouns. **Help text** comes before the mistake, not after.
- **Plurals** are whole sentences: "1 item", "3 items", never "item(s)".
- **A 404** says the page is gone and offers the way back, in the site's voice, briefly.

## Never

Pre-checked consent, countdowns that reset, invented urgency ("today only", "limited spots", "ends soon", "act now") with no real deadline behind it, fees that appear at the last step, a decline link styled to be missed, or proof the business does not have. And nothing unfinished: no lorem ipsum, "TODO" or "your text here". See [stand-in-content](../reference/stand-in-content.md) for what may stand in and where.

## Check

- With a competitor's name on the page, the hero headline and the block headings stop being true.
- Read alone in order, the headings tell this business's story.
- Every button says what happens when pressed, and one action has one wording across header, hero and close.
- No fact is stated in more than one block, and no eyebrow restates its heading.
- No stock word or line from the lists above appears, and no rhetorical device repeats three times.
- No heading is longer than 12 words or 72 characters.
- Every percentage, multiple, count and superlative on the page traces to something the owner supplied. A quick sweep of the built page's text: `grep -noiE "[0-9]+ ?(%|x\b|×)|[0-9][0-9,.]*\+? (customers|users|teams|years|projects|reviews)|fastest|most trusted|#1|the only|trusted by|award-winning|studies show|clinically proven|today only|limited spots|ends soon|act now|lorem ipsum|TODO|your text here" <page>` lists the lines to justify or cut.
- Errors, empty states and confirmations name the thing and the next step in plain words.
