---
name: designer
description: "Use when building, redesigning or reviewing a website or a part of one (a page, a header, a hero, a pricing table, a form, a footer) and you need to know how it should look and how to check it. A design system for AI agents in three layers: principles (how to think, and how to choose a direction), foundations (type, color, spacing, layout, composition, surfaces, shape, backgrounds, icons, imagery, interaction, motion, accessibility, performance, markup) and standards (one file per component or pattern, each with a Check list), plus a reference shelf of directions, page plans, generic tells and viewport checks. Written for HTML and Tailwind CSS with semantic design tokens."
---

# Designer

Designer is the design knowledge a senior designer brings to each part of a page, written so an AI agent can follow it and check its own work. It says how to make a site **good**. What a site **must** be in your project (its file format, framework, build and content system) is your project's to say, and wins wherever the two disagree.

**What it assumes of a project.** HTML styled with Tailwind CSS (v4), and a small set of semantic design tokens as CSS variables, named the shadcn way: `background`, `foreground`, `card`, `card-foreground`, `primary`, `primary-foreground`, `secondary`, `muted`, `muted-foreground`, `accent`, `border`, `input`, `ring` and `--radius`, used as `bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-muted` (the alternate band) and `bg-foreground` (the flipped band), with `font-sans`, `font-display` and `font-mono` for the faces. Some files also use `border-border-strong` and status colors (`destructive`, and `success`, `warning`, `info` where the project defines them). The tokens carry the design; they never limit it. Decide the look first, write its exact values into the tokens, and add variables of the design's own for whatever else it needs. If your project names its tokens differently, map the names; the rules stay the same.

**Images.** When you have an image generator, use it wherever the work calls for a photograph-class image: people, places, food, objects, a painted or textured backdrop. When you do not, do not stall: [reference/stand-in-content.md](reference/stand-in-content.md) gives the source ladder (real assets, then a generator, then public fallbacks or drawn). Product UI is always drawn in markup. See [foundations/imagery.md](foundations/imagery.md).

Three layers, from why to what, and a reference shelf:

| Layer | What it holds | Read it |
|---|---|---|
| [principles/](principles) | How to think: eight short essays that apply everywhere | Once, before designing anything |
| [foundations/](foundations) | The primitives every component is made of | The ones your work touches, before the standards |
| [standards/](standards) | One file per component or pattern: what right looks like, and how to check it | Every one that applies to what you are building or judging |
| [reference/](reference) | Lookup tables: directions, page plans, typefaces, stand-in content, generic tells, viewport checks, building from a comp, section references | Only when you need the lookup |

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
| [when-a-request-disagrees](principles/when-a-request-disagrees.md) | Who wins when a standard, a design and a request pull apart |
| [choosing-a-direction](principles/choosing-a-direction.md) | Before building from an open brief: one idea from the subject's own world, one decisive move, written down |
| [redesigning](principles/redesigning.md) | Changing a page that exists: polish, restyle or rebuild, and what every depth keeps |

## Foundations

| File | Covers |
|---|---|
| [type](foundations/type.md) | Families and how they load, scale, weight, leading, tracking, measure, balance and orphans |
| [color](foundations/color.md) | The color strategy, token roles, text tiers, the accent, colored fields, building values |
| [dark-templates](foundations/dark-templates.md) | Designing a dark site, a site with both themes, and the one flipped `bg-foreground` band on a light one |
| [spacing](foundations/spacing.md) | One scale, distance as relationship, space that grows from the inside out |
| [layout](foundations/layout.md) | Aligned left or centered, content width, one container edge, phone to tablet to wide desktop, container queries |
| [composition](foundations/composition.md) | One focal point per view, contrast in size, blocks with enough mass, planning the page in screens |
| [surfaces](foundations/surfaces.md) | Space, dividers, wells and cards, and how dividers behave across breakpoints |
| [shape-and-depth](foundations/shape-and-depth.md) | One radius language, concentric corners, one depth recipe |
| [backgrounds](foundations/backgrounds.md) | The grounds a page moves between; when a gradient, glow, pattern or texture has a job |
| [decoration](foundations/decoration.md) | A gated recipe shelf: edge fades, gradient borders, lit edges, rails, grain, progressive blur, cut corners, glass |
| [iconography](foundations/iconography.md) | One family, sizing and optical alignment, stroke and fill, clean SVG |
| [imagery](foundations/imagery.md) | What a picture must prove, and how it is framed: ratios, edges, radius, text over photos, product visuals |
| [interaction](foundations/interaction.md) | What earns a hover, honesty about what is clickable, transitions |
| [motion](foundations/motion.md) | Timings and easing, frequency sets the budget, transitions for states and keyframes for sequences, pressed states, one thing at a time, cheap to run, layers |
| [accessibility](foundations/accessibility.md) | The floors under every design: contrast by rule, keyboard and focus, names, targets, zoom, things that move |
| [performance](foundations/performance.md) | Nothing moves after it appears: reserved boxes, image and font loading, quick answers |
| [markup-and-utilities](foundations/markup-and-utilities.md) | Writing the HTML and the Tailwind cleanly; flex shrinking; the document head; the file a developer reads before editing |

## Standards

| File | Covers |
|---|---|
| [site-header](standards/site-header.md) | The bar, brand, links, dropdowns, the phone menu, header actions |
| [navigation](standards/navigation.md) | Sidebars, tabs, vertical menus, current-page indication, pagination |
| [site-footer](standards/site-footer.md) | Columns, brand block, link rows, legal line, social icons |
| [hero](standards/hero.md) | The first screen: postures, what it holds, fitting the fold, the size of the visual |
| [section-openers](standards/section-openers.md) | Eyebrow, headline and supporting line; opening a block without an eyebrow |
| [actions](standards/actions.md) | Primary and secondary buttons, icon buttons, destructive actions, tap targets |
| [labels](standards/labels.md) | Badges, tags, status pills |
| [copy](standards/copy.md) | What the words say: headlines, buttons, features, what reads as generated, tone by place |
| [microcopy](standards/microcopy.md) | Punctuation and form of headings, taglines, descriptions, list items |
| [forms](standards/forms.md) | Inputs, choosing the control, selects, checks and radios, input-with-button pairs, validation, sign-in pages |
| [states](standards/states.md) | Empty, loading, error, success, disabled, toasts; showing states in a static deliverable |
| [overlays](standards/overlays.md) | Dialogs, menus, popovers, tooltips, sheets, command palette |
| [data-display](standards/data-display.md) | Tables, comparison tables, term and detail lists, stats and KPI rows |
| [charts](standards/charts.md) | Choosing the form, one leading series, bars, lines, sparklines, honest axes |
| [app-screens](standards/app-screens.md) | Dashboards, settings and tools: the shell, density, stat tiles, worked-in tables |
| [long-form](standards/long-form.md) | Articles, changelogs and legal pages rendered from Markdown or rich text |
| [pricing](standards/pricing.md) | Plans, the emphasized plan, aligned columns, price typography |
| [social-proof](standards/social-proof.md) | Testimonials, attribution, logo strips |
| [people](standards/people.md) | Team grids, member cards, avatars |
| [feature-sections](standards/feature-sections.md) | Feature grids and benefit lists, and not repeating the same three-up |
| [steps](standards/steps.md) | How-it-works blocks, numbered stages, timelines and progress lines |
| [faq](standards/faq.md) | Questions as real objections, disclosure rows, where the block goes |
| [closing](standards/closing.md) | How a page ends: the last block before the footer |

## Reference

| File | Covers |
|---|---|
| [directions](reference/directions.md) | A catalogue of looks to choose from, what each fits and what it is wrong for |
| [page-plans](reference/page-plans.md) | What goes on a page by the visitor's job, the argument of a landing page, page shapes |
| [typefaces](reference/typefaces.md) | Faces by the job they do and the temperament they carry, with pairings |
| [stand-in-content](reference/stand-in-content.md) | What stands in when real content is missing, and where it may come from |
| [generic-tells](reference/generic-tells.md) | The patterns that read as generated, by cluster, and the removal test |
| [viewport-checks](reference/viewport-checks.md) | Widths and conditions to verify, what counts as broken, fixes that only hide |
| [building-from-a-comp](reference/building-from-a-comp.md) | Working from a mockup or concept picture without drifting |
| [section-references](reference/section-references.md) | Building each section against a picture of one real section: what to keep, what to change, one anchor site, judging by eye |

## Working with it

1. Read the design's intent: the brief, and what the page already decided. A page that exists has a direction; read it off the page and hold it ([redesigning](principles/redesigning.md)).
2. Read the principles once; then the foundations and standards that apply.
3. From an open brief, choose the direction before any markup and write it down in about ten lines ([choosing-a-direction](principles/choosing-a-direction.md)); plan the page by what the visitor came to do, one line per section ([page-plans](reference/page-plans.md)). Where the project keeps a library of section pictures, each section gets one ([section-references](reference/section-references.md)).
4. Build in the design's tokens and shapes. A standard describes the rule; the design supplies the values. Build the first screen first and look at it alone before anything below it exists: does the headline say something only this product could, is the signature on this screen, does anything read as a template?
5. Verify against each file's **Check** list, in every state, at 320, 390, 768, 1024, 1440 and 1920 wide ([viewport-checks](reference/viewport-checks.md)), then with the keyboard alone, at 200% zoom, with reduced motion and with JavaScript off ([accessibility](foundations/accessibility.md)). Then run whatever checks your project has.

**Nothing here makes a finished design blander.** The ambition in these files is for open creative work. On a page that already has a look, a rule that would undo a deliberate choice is not applied: a bold color strategy is not pushed back toward restraint, a chosen texture is not removed for being unusual, a distinctive face is not swapped for a safe one. The only things that outrank a design's choices are the floors in [accessibility](foundations/accessibility.md), and those are met inside the design's own language.

## Reviewing with it

A review that raises weak issues does harm: each one invites a change, and a change made to satisfy a doubtful finding is how a good design gets worse. Report a finding only when all three hold:

1. **A rule.** A line in a Check list or a standard that governs this property on this kind of element, or a plain contradiction inside the page itself (two button recipes, two radii, a label that says one thing and does another). "Generally", "could be stronger" and "most sites do" are not rules.
2. **It shows.** You saw it in the rendered page, at a named width and state. Hierarchy, prominence, density and feel cannot be judged from source; where you could not look, write "not verified" rather than guess. A still screenshot proves nothing about motion or about whether a control works: say so, or go and operate it.
3. **One correction**, stated in the design's own tokens and existing recipes. If two fixes are equally plausible, or the fix means inventing what the design intends, drop the finding.

**Look before you read.** Open the rendered page before the brief or the source, at a named width, and note what the eye does: what it lands on first, whether each screen has a reason. The blur test (`filter: blur(8px) grayscale(1)` on `body`) shows the hierarchy without the words. Check that a capture is the real page (fonts loaded, images in) before judging from it. The thread that built a page is its weakest reviewer; fresh eyes on screenshots find more.

**Some findings are never taste**, and are reported on sight: a control with no accessible name; no visible focus; something only a pointer can reach; motion that ignores the reduced-motion setting; text clipped or a page scrolling sideways at 320px or 200% zoom; a contrast failure by measurement; meaning carried by color alone; a destructive action with no undo or confirmation; truncated text with no way to the full value; hidden content with no cue; an error with no way out.

**Rank by reach.** A screen with nothing big enough to be its reason outranks a dozen detail findings. A flaw on every page outranks a flaw on one. And one question no checklist answers: does the design's stated idea describe the page in front of you?

**Prefer the cheaper fix.** Delete before restyling; use what the platform gives before building; reuse a recipe the page already has before writing one; correct a value before adding an element. Where a region is wrong in kind and not in detail, say "rebuild this region" once instead of listing twenty symptoms.

**Tells are counted in clusters.** One pattern from [generic-tells](reference/generic-tells.md) is not a finding. Several together, none of them asked for by the direction, is one finding with one cause.

**Not findings:** a direction you would not have chosen; what the design's own brief prescribes; effort ("this must have taken work" is not a grade). And never report a check you did not run: a false "passes" is itself a defect.

Then try to knock each finding down before reporting it. Is the difference deliberate, written in the brief, in a comment, or repeated consistently across the page? Is it the same root problem as another finding? Is it outside what you were asked to look at? Order what survives by how much a visitor would notice, and keep it short: three strong findings beat ten. "Nothing to fix here" is a valid result, and the right one more often than it feels. Say what you looked at (which page, widths and states) and what you could not verify, and close with one line naming what must not be diluted while the fixes are made.

Every file ends with a **Check** list of things that are visibly true when the work is right. Reviewers use the same lists.

## How this skill grows

What is general in a piece of work belongs here: a fix a blind reviewer called better that no file would have suggested, a caution learned from a fix reverted twice, a technique seen across several good designs, or a file shown to be wrong or vague. One site's taste, anything tied to a brand, palette or typeface, and preferences good designers would argue about do not. Write it into the file that owns the topic, in your own words and the tokens' vocabulary, add a Check line when a reviewer can see it, keep it small, and record it in [CHANGELOG.md](CHANGELOG.md).
