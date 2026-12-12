---
name: designer
description: "Use when building, redesigning or reviewing a website or a part of one (a page, a header, a hero, a pricing table, a form, a footer) and you need to know how it should look and how to check it. A design system for AI agents in three layers: principles (how to think), foundations (type, color, layout, surfaces, shape, icons, imagery, interaction, motion, markup) and standards (one file per component or pattern, each with a Check list). Written for HTML and Tailwind CSS with semantic design tokens."
---

# Designer

Designer is the design knowledge a senior designer brings to each part of a page, written so an AI agent can follow it and check its own work. It says how to make a site **good**. What a site **must** be in your project (its file format, framework, build and content system) is your project's to say, and wins wherever the two disagree.

**What it assumes of a project.** HTML styled with Tailwind CSS (v4), and a small set of semantic design tokens as CSS variables, named the shadcn way: `background`, `foreground`, `card`, `card-foreground`, `primary`, `primary-foreground`, `secondary`, `muted`, `muted-foreground`, `accent`, `border`, `input`, `ring` and `--radius`, used as `bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-muted` (the alternate band) and `bg-foreground` (the flipped band), with `font-sans`, `font-display` and `font-mono` for the faces. Some files also use `border-border-strong` and status colors (`destructive`, and `success`, `warning`, `info` where the project defines them). The tokens carry the design; they never limit it. Decide the look first, write its exact values into the tokens, and add variables of the design's own for whatever else it needs. If your project names its tokens differently, map the names; the rules stay the same.

**Images.** When you have an image generator, use it wherever the work calls for a photograph-class image: people, places, food, objects, a painted or textured backdrop. When you do not, do not stall: [reference/stand-in-content.md](reference/stand-in-content.md) gives the source ladder (real assets, then a generator, then public fallbacks or drawn). Product UI is always drawn in markup. See [foundations/imagery.md](foundations/imagery.md).

Three layers, from why to what, and a reference shelf:

| Layer | What it holds | Read it |
|---|---|---|
| [principles/](principles) | How to think: nine short essays that apply everywhere | Once, before designing anything |
| [foundations/](foundations) | The primitives every component is made of | The ones your work touches, before the standards |
| [standards/](standards) | One file per component or pattern: what right looks like, and how to check it | Every one that applies to what you are building or judging |
| [reference/](reference) | Lookup tables: typefaces, and stand-in content with its source ladder | Only when you need the lookup |

**Read generously.** Standards apply indirectly: the section-opener standard governs a hero; the surfaces foundation governs a stat row; the actions standard governs the button inside a pricing column. When unsure whether a file applies, read its opening and its Check list.

**Authority.** The design's intent, then your project's constraints, then this skill. See [principles/when-a-request-disagrees.md](principles/when-a-request-disagrees.md).

## Principles

| File | In a line |
|---|---|
| [one-page-one-system](principles/one-page-one-system.md) | Every repeated decision is made once: buttons, openers, containers, gaps, the left edge |
| [hierarchy](principles/hierarchy.md) | One thing leads; emphasize by quieting the neighbors |
| [restraint](principles/restraint.md) | The lightest treatment that works: space, then a hairline, then a well, then a card; and the few places character is spent |
| [designed-for-data](principles/designed-for-data.md) | Design for content you cannot see yet: every string may be longer, shorter or missing |
| [rhythm-and-variety](principles/rhythm-and-variety.md) | Hold the system constant, vary the composition, pace the space |
| [perception](principles/perception.md) | How the eye groups, scans and chooses: proximity before boxes, Fitts and Hick, the one thing that differs, the squint test |
| [point-of-view](principles/point-of-view.md) | One concept sentence and one or two deliberate moves, so the page is particular, not just correct |
| [personality](principles/personality.md) | Personality from the real brand, loudest in marketing, quiet in the task, absent from errors; delight that costs nothing |
| [when-a-request-disagrees](principles/when-a-request-disagrees.md) | Who wins when a standard, a design and a request pull apart |

## Foundations

| File | Covers |
|---|---|
| [type](foundations/type.md) | Families and how they load, scale, weight, leading, tracking, measure, balance and orphans |
| [color](foundations/color.md) | The token roles, text tiers, the accent and how little of it to use |
| [dark-templates](foundations/dark-templates.md) | Designing a dark site, and the one flipped `bg-foreground` band on a light one |
| [layout](foundations/layout.md) | Aligned left or centered, content width, one container edge, phone to desktop, container queries |
| [grids](foundations/grids.md) | Choosing a grid from the content, columns and gaps by breakpoint, whole-column placement, breaking the grid once |
| [responsive](foundations/responsive.md) | Content priority, where breakpoints go, how type, space, nav and images change from phone to desktop, touch |
| [surfaces](foundations/surfaces.md) | Space, dividers, wells and cards, and how dividers behave across breakpoints |
| [shape-and-depth](foundations/shape-and-depth.md) | One radius language, concentric corners, one depth recipe |
| [iconography](foundations/iconography.md) | One family, sizing and optical alignment, stroke and fill, clean SVG |
| [imagery](foundations/imagery.md) | How images are framed: ratios, edges, radius, product visuals |
| [interaction](foundations/interaction.md) | What earns a hover, honesty about what is clickable, transitions |
| [motion](foundations/motion.md) | Timings and easing, frequency sets the budget, transitions for states and keyframes for sequences, pressed states, one thing at a time, cheap to run, layers |
| [accessibility](foundations/accessibility.md) | Contrast on every surface, never by color alone, headings and landmarks, keyboard and focus, reflow at 390, 320 and 200% zoom, motion and time |
| [markup-and-utilities](foundations/markup-and-utilities.md) | Writing the HTML and the Tailwind cleanly; flex shrinking; the file a developer reads before editing |

## Standards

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
| [conversion](standards/conversion.md) | Pages that ask for something: what the first screen answers, one ask per view, proof beside the doubt, sign-up, checkout, honest pressure |
| [feedback-and-states](standards/feedback-and-states.md) | Empty, loading, success and error states, error pages, toasts, undo versus confirm, dialogs |
| [charts](standards/charts.md) | Chart type by question, direct labels, one highlighted series, chart tokens, KPI tiles, dashboards |
| [feature-sections](standards/feature-sections.md) | Feature grids and benefit lists, and not repeating the same three-up |

## Reference

| File | Covers |
|---|---|
| [typefaces](reference/typefaces.md) | Faces by the job they do and the temperament they carry, with pairings |
| [stand-in-content](reference/stand-in-content.md) | What stands in when real content is missing, and where it may come from |
| [color-perception](reference/color-perception.md) | How neighboring colors change each other, building a ramp and mapping it onto the tokens, color meaning, the greyscale test |
| [design-systems](reference/design-systems.md) | Atoms to pages as a site inventory, tokens as decisions, one recipe per decision, testing parts with real content |
| [brand-identity](reference/brand-identity.md) | When a site has no brand: a short brief, a persona, mark types, small-size legibility, identity systems |
| [generic-tells](reference/generic-tells.md) | What makes a page look generated, each with its fix and the file that owns it |
| [pre-ship](reference/pre-ship.md) | One final yes/no pass, blocking and polish, plus how to review someone else's page |

## Working with it

1. Read the design's intent: the brief, and what the page already decided.
2. Read the principles once; then the foundations and standards that apply.
3. Build in the design's tokens and shapes. A standard describes the rule; the design supplies the values.
4. Verify against each file's **Check** list, at desktop and phone width, in every state, then run whatever checks your project has. Before calling it done, go through [reference/pre-ship.md](reference/pre-ship.md) and [reference/generic-tells.md](reference/generic-tells.md). Contrast is calculated: `python3 scripts/contrast.py --css <stylesheet>` checks every token pair ([scripts/README.md](scripts/README.md)).

## Reviewing with it

A review that raises weak issues does harm: each one invites a change, and a change made to satisfy a doubtful finding is how a good design gets worse. Report a finding only when all three hold:

1. **A rule.** A line in a Check list or a standard that governs this property on this kind of element, or a plain contradiction inside the page itself (two button recipes, two radii, a label that says one thing and does another). "Generally", "could be stronger" and "most sites do" are not rules.
2. **It shows.** You saw it in the rendered page, at a named width and state. Hierarchy, prominence, density and feel cannot be judged from source; where you could not look, write "not verified" rather than guess.
3. **One correction**, stated in the design's own tokens and existing recipes. If two fixes are equally plausible, or the fix means inventing what the design intends, drop the finding.

Then try to knock each finding down before reporting it. Is the difference deliberate, written in the brief, in a comment, or repeated consistently across the page? Is it the same root problem as another finding? Is it outside what you were asked to look at? Order what survives by how much a visitor would notice, and keep it short: three strong findings beat ten. "Nothing to fix here" is a valid result, and the right one more often than it feels.

Every file ends with a **Check** list of things that are visibly true when the work is right. Reviewers use the same lists.

## How this skill grows

What is general in a piece of work belongs here: a fix a blind reviewer called better that no file would have suggested, a caution learned from a fix reverted twice, a technique seen across several good designs, or a file shown to be wrong or vague. One site's taste, anything tied to a brand, palette or typeface, and preferences good designers would argue about do not. Write it into the file that owns the topic, in your own words and the tokens' vocabulary, add a Check line when a reviewer can see it, keep it small, and record it in [CHANGELOG.md](CHANGELOG.md).
