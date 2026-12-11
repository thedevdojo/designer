---
name: designer-dev
description: Use when designing, building, redesigning, refining or reviewing a website or a part of one — a landing page, a hero, a header, a pricing table, a form, a footer, an onboarding screen — and when the result looks generic, templated or like every other AI-built page. Also use when choosing a visual direction, trying a different direction, working from a reference design, sourcing or generating images, making a logo mark or favicon, fixing typography, spacing or layout on an existing page, or checking a rendered page at desktop and phone width.
license: MIT
metadata:
  version: "0.2.0"
  homepage: https://designer.dev
---

# Designer

Designer is a design lead for AI agents: what a senior designer decides before building a page, what they know about each part of it, and how they check the result. It says how to make a site **good**. What a site **must** be in your project — its framework, file format, content system, validators and publishing — belongs to the project or host, and wins wherever the two disagree.

**Authority.** The design's intent, then the project's and host's constraints, then this skill. See [when-a-request-disagrees](principles/when-a-request-disagrees.md).

**One lead.** Designer owns the visual direction of a build, or it is not the lead at all. It does not read, invoke or defer to another design skill unless that skill was selected for this build, and it is never stacked with a second lead. A [lens](lenses/README.md) is a narrow pass on one concern that works inside the direction. See [host-interface](process/host-interface.md).

## Working with it

Do these in order. Steps 1 and 2 happen before any markup.

1. **Take stock.** Read the brief, the host's implementation rules, and what already exists: brand assets, tokens, a pinned reference, an earlier direction note in `.designer/`. What is given is a constraint, not a suggestion.
2. **Decide the direction and save it.** Write the direction note — audience, main action, visual thesis, first focal point, composition, page story as beliefs paired with evidence, type and imagery intent, what is given, what later passes must preserve — to `.designer/direction.md`. → [process/direction.md](process/direction.md). If a reference is involved → [process/references.md](process/references.md). For a starting composition, choose by evidence from the six [annotated references](examples/README.md).
3. **Read what the work touches.** The six principles once; then the foundations and standards for the parts you are building (tables below). A hero and one section is usually four or five foundations and three or four standards read in full; for anything else that might apply, its opening and its Check list are enough.
4. **Build** in the project's tokens and recipes. A standard describes the rule; the design supplies the values.
5. **Fill the pictures.** Write a shot spec for each, then work down the source ladder: the owner's files, a generator if one is available and allowed, the licensed catalog, an honest slot. → [process/images.md](process/images.md)
6. **Give it a mark** if no logo was supplied: one simple vector, the same in header, footer and favicon. → [reference/marks.md](reference/marks.md)
7. **Critique and check**, on the rendered page at 1440 and 390 wide: fix the two or three material problems and every hard failure from `node scripts/check.mjs`, confirm once, stop. → [process/critique.md](process/critique.md)
8. **Hand off** with the run record: what led, what loaded, where each picture came from, what was not run. → [process/host-interface.md](process/host-interface.md)

Continuing or refining an existing page starts at step 1 with the saved note. "Try a different direction" changes hierarchy, composition, story or imagery treatment, not just colour.

Three rules hold at every step:

- **Never invent proof**: no made-up reviews, customers, logos, metrics, affiliations or product features.
- **Never fabricate identity**: no generated or stock picture standing for a real person, place or product.
- **Finish with what you have.** No image provider, no catalog API and no browser is ever required. Say what was not available; do not stall.

## What it assumes of a project

When the host says nothing else: HTML styled with Tailwind CSS (v4), and a small set of semantic design tokens as CSS variables, named the shadcn way: `background`, `foreground`, `card`, `card-foreground`, `primary`, `primary-foreground`, `secondary`, `muted`, `muted-foreground`, `accent`, `border`, `input`, `ring` and `--radius`, used as `bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-muted` (the alternate band) and `bg-foreground` (the flipped band), with `font-sans`, `font-display` and `font-mono` for the faces. Some files also use `border-border-strong` and status colours (`destructive`, and `success`, `warning`, `info` where the project defines them; a project that calls them `danger` or anything else maps the name). When a design needs a role the set lacks, add it as a variable of its own.

The tokens carry the design; they never limit it. With no tokens given, decide the look first and write its exact values into them. With a project's own tokens, keep them. With a fixed token pack, design inside it: the pack's values stand even where a foundation would have chosen differently. In every case add variables of the design's own for what the set lacks, and never flatten a reference to fit a token list. If the project names its tokens differently or uses another styling system, map the names; the rules stay the same.

## Process

| File | Covers |
|---|---|
| [direction](process/direction.md) | The direction note, planning from evidence, continuing a page, a different direction, the structure test |
| [references](process/references.md) | Borrowing one property from a reference and leaving the rest; reference imagery is not a licence |
| [images](process/images.md) | The shot list, real and illustrative and decorative shots, the source ladder, the asset record, the catalog and its picker |
| [critique](process/critique.md) | The design critique, the browser check, hard failures and warnings, the two-round ceiling |
| [host-interface](process/host-interface.md) | What a host supplies, lead and lens, what Designer hands back, the run record |

## Lenses

| File | Fixes | Protects |
|---|---|---|
| [typography](lenses/typography.md) | Hierarchy, measure, wrapping, spacing around type | Copy, typefaces, layout, brand |
| [layout-and-rhythm](lenses/layout-and-rhythm.md) | Grouping, alignment, breathing room | Identity, content, page behaviour |

## Principles

Read once, before designing anything.

| File | In a line |
|---|---|
| [one-page-one-system](principles/one-page-one-system.md) | Every repeated decision is made once: buttons, openers, containers, gaps, the left edge |
| [hierarchy](principles/hierarchy.md) | One thing leads; emphasize by quieting the neighbors |
| [restraint](principles/restraint.md) | The lightest treatment that works: space, then a hairline, then a well, then a card; and the few places character is spent |
| [designed-for-data](principles/designed-for-data.md) | Design for content you cannot see yet: every string may be longer, shorter or missing |
| [rhythm-and-variety](principles/rhythm-and-variety.md) | Hold the system constant, vary the composition, pace the space |
| [when-a-request-disagrees](principles/when-a-request-disagrees.md) | Who wins when a standard, a design and a request pull apart |

## Foundations

The primitives every component is made of. Read the ones your work touches, before the standards.

| File | Covers |
|---|---|
| [type](foundations/type.md) | Families and how they load, scale, weight, leading, tracking, measure, balance and orphans |
| [color](foundations/color.md) | The token roles, text tiers, the accent and how little of it to use |
| [dark-templates](foundations/dark-templates.md) | Designing a dark site, and the one flipped `bg-foreground` band on a light one |
| [layout](foundations/layout.md) | Aligned left or centered, content width, one container edge, phone to desktop, container queries |
| [surfaces](foundations/surfaces.md) | Space, dividers, wells and cards, and how dividers behave across breakpoints |
| [shape-and-depth](foundations/shape-and-depth.md) | One radius language, concentric corners, one depth recipe |
| [iconography](foundations/iconography.md) | The project's icon set first, the Lucide fallback, integration marks, sizing and optical alignment, clean SVG |
| [imagery](foundations/imagery.md) | How images are framed: ratios, edges, radius, product visuals |
| [interaction](foundations/interaction.md) | What earns a hover, honesty about what is clickable, transitions |
| [motion](foundations/motion.md) | Timings and easing, frequency sets the budget, transitions for states and keyframes for sequences, pressed states, one thing at a time, cheap to run, layers |
| [markup-and-utilities](foundations/markup-and-utilities.md) | Writing the HTML and the Tailwind cleanly; flex shrinking; the file a developer reads before editing |

## Standards

One file per component or pattern: what right looks like, and how to check it. Read every one that applies, and read generously: the section-opener standard governs a hero; the surfaces foundation governs a stat row; the actions standard governs the button inside a pricing column. When unsure whether a file applies, read its opening and its Check list.

| File | Covers |
|---|---|
| [site-header](standards/site-header.md) | The bar, brand, links, dropdowns, the phone menu, header actions |
| [navigation](standards/navigation.md) | Sidebars, tabs, vertical menus, current-page indication, pagination |
| [site-footer](standards/site-footer.md) | Columns, brand block, link rows, legal line, social icons |
| [section-openers](standards/section-openers.md) | Eyebrow, headline and supporting line, hero included |
| [actions](standards/actions.md) | Primary and secondary buttons, icon buttons, destructive actions, tap targets |
| [labels](standards/labels.md) | Badges, tags, status pills |
| [microcopy](standards/microcopy.md) | Punctuation and form of headings, taglines, descriptions, list items |
| [forms](standards/forms.md) | Inputs, selects, checks and radios, input-with-button pairs, errors, sign-in pages |
| [data-display](standards/data-display.md) | Tables, comparison tables, term and detail lists, stats and KPI rows |
| [long-form](standards/long-form.md) | Articles, changelogs and legal pages rendered from Markdown or rich text |
| [pricing](standards/pricing.md) | Plans, the emphasized plan, aligned columns, price typography |
| [social-proof](standards/social-proof.md) | Testimonials, attribution, logo strips |
| [people](standards/people.md) | Team grids, member cards, avatars |
| [feature-sections](standards/feature-sections.md) | Feature grids and benefit lists, and not repeating the same three-up |

## Reference, examples and assets

Open only when you need the lookup.

| File | Covers |
|---|---|
| [examples/](examples/README.md) | Six annotated references: what to borrow, what not to copy, when each fails, phone behaviour, before and after |
| [reference/typefaces](reference/typefaces.md) | Faces by the job they do and the temperament they carry, with pairings |
| [reference/marks](reference/marks.md) | Supplied logos, drawing a stand-in mark, favicon, the mark sheet, the wordmark fallback |
| [reference/stand-in-content](reference/stand-in-content.md) | What stands in when real content is missing: faces, names, copy, backdrops |
| [assets/icons](assets/icons/README.md) | Forty Lucide outlines for sites with no icon set (ISC) |
| [assets/marks](assets/marks/README.md) | Fifteen two-tone marks as style references, never as shipped logos |
| [assets/photos](assets/photos/README.md) | Fifteen CC0 and public-domain photographs with a catalog index |

## Scripts

Plain Node, no install step. Run them through `node`.

| Command | Does |
|---|---|
| `node scripts/check.mjs <url-or-file>` | The browser check at 1440 and 390: overflow, clipped text, broken images, keyboard focus, reduced motion. Needs Playwright or an installed Chrome; `scripts/browser-check.js` is the in-page half for hosts with their own browser |
| `node scripts/pick-photo.mjs --subject "…"` | Picks a catalog photograph for a shot: strong matches only, stable per project, no repeats |
| `node scripts/contact-sheet.mjs` | Runs unrelated briefs through the picker and writes a sheet to look for repeats |
| `node scripts/mark-sheet.mjs <mark.svg>` | Shows a mark at 16px, in one colour, on light and dark |

## Reviewing with it

Every file ends with a **Check** list of things that are visibly true when the work is right. Builders and reviewers use the same lists. A review reports a finding only when there is a rule behind it, it shows in the rendered page at a named width, and it has one correction in the design's own terms; it acts on the top two or three, and "nothing to change" is a valid result. The full method is [process/critique.md](process/critique.md).

## How this skill grows

What is general in a piece of work belongs here: a fix a blind reviewer called better that no file would have suggested, a caution learned from a fix reverted twice, a technique seen across several good designs, or a file shown to be wrong or vague. One site's taste, anything tied to a brand, palette or typeface, and preferences good designers would argue about do not. Write it into the file that owns the topic, in your own words and the tokens' vocabulary, add a Check line when a reviewer can see it, keep it small, and record it in [CHANGELOG.md](CHANGELOG.md). Changes are proved the way [evals/](evals/README.md) describes before they ship.
