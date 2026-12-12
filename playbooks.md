# Playbooks

Three ways to use the handbook: [Create](#create), [Edit](#edit) and [Review](#review). Start with the one that matches the request. The playbooks say what to do; the [standards](standards/) and their Check lists say what good looks like.

The order of authority holds in all three: the user's design intent, then the project's constraints (its tokens, framework, build and content system), then this handbook. See [when a request disagrees](principles/when-a-request-disagrees.md).

## Create

Something new: a site, a page, a section, a component.

**Start here.** Decide what should draw the eye, what the visitor should do next, and what real content makes the page convincing. Scale the planning to the request: a new hero needs a focal point and an action, not a sitemap; a whole site needs a page structure and shared patterns. A new hero on an existing site inherits that site's visual language. A request to rethink an entire section can use Create within that boundary.

**What to read.**

- **A full new site or page:** the six [principles](principles/) once, then the [layout](foundations/layout.md), [type](foundations/type.md) and [color](foundations/color.md) foundations, then any other [foundation](foundations/) the work touches. Decide the look first and write its exact values into the tokens; a standard describes the rule, the design supplies the values.
- **Then the standards** for the sections you're actually making, and read generously: [section-openers](standards/section-openers.md) and [actions](standards/actions.md) govern a hero; [surfaces](foundations/surfaces.md) governs a stat row; actions governs the button inside a pricing column. For a hero, read [type](foundations/type.md) and [section-openers](standards/section-openers.md) in full: they set the display size and what must fit on the first screen. Load [forms](standards/forms.md) only when there's a form. When unsure whether a file applies, read its opening and its Check list.
- **A new section on an existing site:** its design notes and nearby patterns first, then the relevant principle, foundation and standards.
- **Pictures, motion and lookups** when they affect the result. If the page has people, places, food or objects to show, read [imagery](foundations/imagery.md): with an image generator in the session, use it; without one, [stand-in-content](reference/stand-in-content.md) gives the source ladder. Product UI is always drawn in markup. For a type pairing, [typefaces](reference/typefaces.md).

**Don't touch this.** Existing project conventions, and anything outside the scope of the request. If a reference is supplied, borrow what was asked for, not everything about it: "use this spacing" doesn't also mean "use these colors".

**You're done when.**

- The rendered design holds against each file's Check list at desktop and phone width, in every state (menu open, hover, focus, error), and whatever checks the project has pass. On a new page, look at the first screen as a visitor lands on it: the headline, supporting line and primary action are all there without scrolling. Anything you couldn't render or run is reported, not assumed.
- The meaningful design decisions are recorded in the project's existing design notes, or in a short `DESIGN.md` at the project root if there are none: what leads, the primary action, the patterns to reuse, and what future edits should preserve. Don't copy the handbook into the project.

## Edit

A change to what's there: a quieter button, a new background, a polish pass, a scoped variation.

**Start here.** Inspect the target in context and read the project's design notes if they exist. Identify what the user wants changed and what stays put. Prefer the smallest change that achieves the result, and reuse existing components and tokens.

**What to read.** Start with the standard for the target, then add only the foundation or principle the change affects. For a quieter button, read [actions](standards/actions.md); add [color](foundations/color.md) if the color changes, and [hierarchy](principles/hierarchy.md) if the edit changes what draws the eye. Follow effects, not element size: a small CSS change in a shared component can affect a whole site, and then the change needs the context of everything it touches.

**Don't touch this.** The copy, layout, behavior, or other instances, unless the request calls for it. If "Book a table" is the only filled action, making "See the menu" easier to spot shouldn't accidentally give the page two primary buttons.

**You're done when.** The change works in context at the widths and states it affects, checked against the Check list of the standard you changed, and shared instances and surrounding sections haven't changed unintentionally. If the user deliberately changed a lasting design decision, update the project's design notes to match.

## Review

Feedback on what's there: "what's wrong with this", "why does it feel busy", an audit.

**Start here.** Inspect the rendered target and read the project's intent: the brief, its design notes, what the page already decided. Match the review to the request: a header review isn't a homepage audit.

**What to read.** The relevant standards and their Check lists. Use the related principles and foundations when they help explain a finding. Hierarchy, prominence, density and feel can't be judged from source, only from the rendered page.

**Don't touch this.** No design or code changes on a feedback-only request. Don't invent findings to fill a report, and mark anything you couldn't inspect as "not verified" rather than guessing.

A review that raises weak issues does harm: each one invites a change, and a change made to satisfy a doubtful finding is how a good design gets worse. Report a finding only when all three hold:

1. **A rule.** A line in a Check list or a standard that governs this property on this kind of element, or a plain contradiction inside the page itself (two button recipes, two radii, a label that says one thing and does another). "Generally", "could be stronger" and "most sites do" are not rules.
2. **It shows.** You saw it on the rendered page, at a named width and state.
3. **One correction**, small and concrete, in the design's own tokens and existing recipes. If two fixes are equally plausible, or the fix means inventing what the design intends, drop the finding.

Then try to knock each finding down before reporting it. Is the difference deliberate: written in the brief, in a comment or the design notes, or repeated consistently across the page? Is it the same root problem as another finding? Is it outside what you were asked to look at?

**You're done when.** Every finding that survives has its rule, its evidence and its fix, and says what it affects. Reproducible browser failures (overflow, clipped text, a control with no focus state) are listed apart from design judgments (weak hierarchy, a crowded opener). Findings are ordered by how much a visitor would notice, and kept short: three strong findings beat ten. "Nothing to fix here" is a valid result, and the right one more often than it feels.

## How the playbooks fit together

- Begin with the one playbook that matches the request. Switch only when the task calls for it. "Build a bakery site, critique it, and fix the biggest issue" goes Create → Review → Edit, then verifies the fix and stops.
- Checking your own work is part of Create or Edit. It doesn't need a separate Review pass. A feedback-only request never grants permission to edit.
- The brief, the design intent and the protected choices carry across playbooks. If an edit needs more design context, read the relevant file then, rather than preloading every reference.
- There are three routes, no more. An audit is Review. Polish and scoped variations are Edit. A substantial redesign is Create, within the boundary of what the user wants kept.

### Three requests, same hero

| Request | Route | What happens |
|---|---|---|
| "Build a new hero for the bakery." | Create | Choose the focal point and main action; inherit the site's patterns if there is a site. |
| "Change the hero background." | Edit | Change the background; keep the copy, buttons, layout and hierarchy; check contrast. |
| "Tell me why this hero feels busy." | Review | Look at the rendered hero and give evidence-backed findings without changing anything. |

## Lessons and project taste

The last step in [SKILL.md](SKILL.md) asks what we learned. Keep the two kinds apart:

- **Only this project.** "This font felt right for one café" goes in that project's design notes.
- **Every project.** "Pricing cards should still align when a plan name wraps to two lines" is worth proposing as a Check line in [pricing](standards/pricing.md).

Propose; don't write to the handbook on your own, and don't manufacture a lesson on every run. On a review, report it. How an addition is made is in [CONTRIBUTING.md](CONTRIBUTING.md).
