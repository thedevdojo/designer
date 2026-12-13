# FAQ

A list of questions and answers. The thing to get right: every question is a real objection in the visitor's words, and its answer starts by answering it.

**Reach for this when:** a questions block on a landing or pricing page, a help or support index, a page built entirely as questions.

## The thinking

An FAQ is where a visitor goes when the page has not yet convinced them: what happens if I cancel, does it work with what I have, what does it really cost. It is objection handling, and it does that job only if the questions are the ones people actually ask. Questions written to restate the features ("What makes us different?") are filler with a caret on it.

## The content

- Six to twelve questions on a marketing page. Fewer is fine; twenty is a help center and gets its own page with search.
- Each is a short, direct question as a visitor would say it, ending in a question mark.
- Each resolves something that stops a purchase: cancelling, limits, refunds and discounts, who it is for, data and security, what happens after signing up.
- The answer leads with the answer ("Yes.", "Fourteen days.", "No, your data stays in the EU."), then one or two short paragraphs. A link inside it names its destination.
- A fact already made elsewhere on the page is not restated here as a question.

## The rows

- Native `<details>` with the question in `<summary>`, or an accessible disclosure button with `aria-expanded`. The answers are real text in the markup, readable with scripts off and findable by the browser's search.
- Hairlines between rows, no cards. The question is `text-foreground` at a medium weight, the answer one text tier quieter at the long-form measure (about 65ch), not the full row width.
- The marker sits at the trailing end, is a single chevron or plus from the page's icon family, and turns or swaps on open. The whole row is the target, at least 44px tall on a phone.
- Open and close use the page's accordion recipe ([motion](../foundations/motion.md)); the block is fully usable with motion off.
- Opening one row may leave the others open. Auto-closing siblings moves the content a visitor was reading.
- Each question has an `id`, so pricing terms and support replies can link straight to an answer.

## Layout

One column of rows under an opener, or the opener on the left third with the rows on the right two-thirds. Two columns of questions only when there are many short ones, and never so that rows in the two columns jump independently on open. On a phone it is one column.

## Where it goes

Near pricing by default. On a high-friction offer it moves up: objections are a section, not a footnote. As a whole page, the hero asks the first question.

## Built for content that changes

Questions are a list written once; the block holds with three or with fifteen, with a one-line answer or a five-paragraph one with a list inside it.

## Check

- Every question ends in a question mark and reads like something a buyer would ask.
- Each answer's first sentence answers the question.
- With JavaScript off every answer can be read, and the browser's find reaches text inside closed rows.
- Each row's whole width toggles it, is at least 44px tall at 390px, and shows its state with a marker that changes.
- Answers hold a readable measure and are not stretched to the row's full width.
- An answer can be reached by URL fragment.
