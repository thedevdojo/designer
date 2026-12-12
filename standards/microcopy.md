# Microcopy

The mechanics of short interface text: where a period goes, which characters to type, how headings, taglines, descriptions, list items, buttons and labels are finished. The thing to get right is consistency — a reader forgives either convention and notices a mixture.

**Reach for this when:** writing or reviewing default copy, a plan's one-line description, feature bullets, a hero lede, FAQ entries, button and eyebrow text, numbers and ranges in stats, any page where some lines end in periods and their siblings do not

## The thinking

What the words say — voice, specificity, invented names, and the locale for currency, dates, time zones and places — is decided before this file applies; [stand-in content](../reference/stand-in-content.md) covers copy written to stand in for the real thing. This file picks up after the words are chosen and covers how they are set down.

Punctuation on a marketing page is a texture. A period turns a line into a statement and slows the eye; its absence makes a line feel like a label. What reads as careless is a pricing row where two plan descriptions end in a period and the third does not, or a feature list that alternates. So the rule of thumb is grammatical — sentences get finished, fragments in a list do not — and the enforcement is per page: decide once, then make every sibling match.

## Ending a line

| Text | Ending |
|---|---|
| Headline, block heading | with or without a period — the site picks one and holds it on every heading of the page |
| Lede, paragraph, FAQ answer, testimonial | full sentences, so a period on each |
| A descriptive line standing alone — tagline under a logo, a plan's "For teams that bill hourly.", a card's one-line summary | period, even when it is a fragment; it is doing a sentence's job |
| Items in a list — plan features, checkmark bullets, spec rows | no period |
| Button, link, eyebrow, badge, nav item, form label | no terminal punctuation |
| FAQ question | question mark |

- A list item that grows into two sentences is no longer a list item. Either cut it back to a fragment or give the whole list periods; one punctuated row among bare ones is the mixture to avoid.
- Headings do not end in a colon, and a heading that is a question keeps its question mark whichever heading convention the page uses.
- Exclamation marks are out everywhere.

## Characters

Type the real character; straight-from-the-keyboard substitutes are one of the quickest tells of unfinished copy.

- Quotes and apostrophes are curly (“ ” ’), including in testimonials and contractions. Straight marks belong only in code samples and terminal mocks.
- Ranges take an en dash without spaces (Oct 14–17, 9:00–11:30 AM). A break in thought takes an em dash — spaced or closed up, one style per site. A hyphen does neither job.
- An ellipsis is the single character (…), dimensions and multipliers use × rather than the letter x, and a separator between inline facts is a middle dot with spaces (Denver · 40 seats).
- Keep a number with its unit and a last short word with its neighbor by using a non-breaking space where a wrap would strand it (11 days, 140 ms); `text-pretty` handles most paragraph endings.
- Digits for every quantity a reader might scan for — 3 seats, 11 days, 24 hours — and one locale's formats for money, dates and times, used the same way everywhere.
- No emoji, anywhere: not as bullets, not in headings, buttons or labels, not as a friendly flourish in a testimonial. Icons are drawn SVG in the page's icon style; checkmarks in a list are an SVG beside the text, not a ✓ typed into it.

## Case

Headings and buttons are sentence case. The mechanical corollary: type text in its natural case and let CSS do any transformation. An eyebrow that displays in capitals is stored as "How it works" and styled `uppercase`, so whoever edits it sees ordinary words and the design can change its mind later. Product and company names keep their own capitalization inside sentence-case headings.

## Words on controls and messages

Most of what a page says is decided elsewhere, but a few kinds of text are close enough to the interface to have rules of their own.

- **A button names its outcome**, as a verb and a noun: "Start free trial", "Book a repair", "Download the guide". "Submit", "OK", "Click here" and a page of "Get started" and "Learn more" all say nothing about what happens next, and a screen reader user who jumps from button to button hears only that.
- **A link names its destination.** "See all plans", not "Read more". Ten identical link texts are ten links nobody can tell apart.
- **One thing, one name.** If the header says "Sign up", the hero does not say "Register" and the footer "Create account". Pick the word once, the same way the button recipe is picked once.
- **An error says what happened and how to fix it**, in plain words, without blame and without a joke: "That card was declined. Try another card or check the details." The button under it names the fix ("Update payment details"), not "OK".
- **Concrete beats hype.** "Supercharge", "seamless", "revolutionary", "next-level" and "unlock" are filler that every generated page uses. Cut the modifier and say the specific thing: what it does, for whom, how fast, how much.
- **Urgency is true or absent.** A countdown, a "3 left" or a "price goes up Friday" appears only when it is a fact.

## Copy that will be edited

Design for text you cannot see: every string may be rewritten, so punctuation lives in the text itself and nowhere else. Markup never completes a line — no period appended after an inserted tagline, no quote marks wrapped around an inserted quote unless they are a drawn decorative glyph, no arrow typed after a button label (the arrow is an SVG sibling). Separators between items of a list are produced by markup or CSS (`divide-x`, a generated dot), not stored in each item's text.

Write `—` and `’` as characters, not `&mdash;` and `&rsquo;`, and the same for `&`: text that is inserted escaped renders an entity literally. Where the same default appears in two places, keep it identical character for character — a curly apostrophe in one and a straight one in the other is a mismatch.

## Check

- Every heading on the page follows one convention for the final period.
- Within any list, grid or pricing row, sibling lines all end the same way; stand-alone descriptions end with a period and list items do not.
- No button, eyebrow, badge or nav item ends in punctuation; no exclamation mark appears anywhere.
- Searching the copy finds no straight quotes or apostrophes in prose, no hyphen used as a range or a dash, no three-dot ellipsis, no HTML entities, no emoji.
- Text shown in capitals is stored in normal case, and the markup adds no punctuation around inserted text.
- Every button names an outcome (verb and noun) and every link a destination; no "Submit", "Click here" or stand-alone "Learn more".
- Each action has one name across the page and the site; every error message says what happened and what to do.
