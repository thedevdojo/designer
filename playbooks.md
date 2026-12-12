# Playbooks

Three ways to work: [Create](#create), [Edit](#edit) and [Review](#review). Start with the one that matches the request. Each has the same four parts: where to start, what to read, what not to touch, and when you're done.

A few things hold in all three:

- **Who decides.** The user's design intent comes first, then the project's own constraints (its framework, tokens, content system, validators), then this handbook. See [when-a-request-disagrees](principles/when-a-request-disagrees.md).
- **The project owns the build.** Files, framework syntax, hosting, validation and publishing are the project's job. Designer decides how it should look and how to check it.
- **One design lead.** Don't load, call or defer to another design skill unless the user or the project picked it for this job. An installed skill is not a picked one. The same goes for image generators: use one only when the user or the project has said to.
- **Say what you couldn't check.** If you couldn't render a page, open a state or reach a width, write "not verified" for it. Don't guess and don't stall.
- **Never invent proof.** No made-up reviews, customers, logos, metrics, awards or product features, and no stock or generated picture standing in for a real business's own people, place or product.

## Create

Something new: a site, a page, a section, a component.

**Start here.** Before any markup, name three things: what draws the eye first, the one action the visitor should take, and the real content or proof that earns it. Scale to the scope. A hero is not a sitemap; a full site needs a structure and shared patterns. For a new site or a substantial new page, write the short [design note](process/direction.md) first. A button or a single section doesn't need one.

A section added to an existing site inherits that site's design. Read its design note, or look at the page and the nearby patterns, and build inside them.

**What to read.**

- A full new site: the [principles](principles/), then [layout](foundations/layout.md), [type](foundations/type.md) and [color](foundations/color.md), then the other foundations the design touches.
- Then the standards for what you're building, and read generously: a hero is governed by [section-openers](standards/section-openers.md) and [actions](standards/actions.md); the button inside a pricing column by actions too. Load [forms](standards/forms.md) only if there's a form. When unsure whether a file applies, its opening and its Check list are enough.
- Working from a reference ("like this", a screenshot, "borrow the spacing")? Borrow only the property that was named. Borrowing the spacing is not permission to borrow the colors, copy, layout or pictures. Words, images, logos and fonts in a reference belong to someone else. If the named property can't work without moving another, make the smallest second change and say so.
- For a starting composition, an [example](examples/) can help. Borrow its decision, not its look.

**Don't touch this.** Anything the brief, the brand or the project already fixed: supplied colors, logo, tokens, copy, assets. Use the project's own pictures and icon set. If there's no suitable picture, choose a composition that works without one (type, the real facts, drawn product UI) rather than shipping an empty hero frame.

**You're done when.**

- The first screen has the one focal point and the one primary action you named, at desktop (about 1440 wide) and phone (about 390 wide), where you can render.
- Each block shows real content or proof; none is there only because pages usually have one.
- The Check lists of the files you used hold on the rendered page.
- Measurable things pass where you can run them: nothing scrolls sideways, no text is clipped, every control shows keyboard focus, motion respects reduced motion. See [Checking the rendered page](#checking-the-rendered-page).
- The design note, if you wrote one, matches what shipped.

## Edit

A change to what's there: a quieter button, a new background, a tighter section, a polish pass, a fix.

**Start here.** Look at the rendered target, then its design note or the patterns around it. Write down, at least for yourself, what changes and what stays put.

**What to read.** The standard for the thing you're changing, plus any principle or foundation the change affects. A quieter button starts with [actions](standards/actions.md); add [color](foundations/color.md) if the color changes, and [hierarchy](principles/hierarchy.md) if the change shifts where attention goes. A reference brings the same rule as in Create: borrow only what was named.

**Don't touch this.** Everything the user didn't ask about: copy, links, other buttons, layout, the hero's hierarchy, anything the design note says to preserve. Reuse the existing patterns instead of adding a new recipe. Make the smallest change that does the job. If the real problem is bigger than the request, say so instead of redesigning under the name of a fix.

**You're done when.**

- The intended instance changed and the shared ones didn't change by accident. If a button recipe is shared, check the other places it appears.
- The page still reads the same way it did, apart from what was asked: the same thing leads, at desktop and phone.
- You checked what the change could break, and only that: a color change gets a contrast check; a layout change gets an overflow and clipping check at phone width. A scoped edit doesn't run the whole suite.
- The project note changed only if the user changed a lasting design decision.

## Review

Feedback on what's there: "what's wrong with this", "why does it feel busy", an audit.

**Start here.** Look at the rendered design in scope, at the widths and states that matter. Read its design note if it has one: a review judges the page against what it set out to be. Then read the Check lists of the standards and foundations that govern what you're looking at.

**What to read.** The matching checklists. Hierarchy, density and feel can't be judged from source; only the rendered page shows them.

**Don't touch this.** Anything. A feedback request makes no file writes: no edits, no design note, no handbook change. Screenshots and check output go somewhere outside the project, or nowhere. If you learn something worth keeping, say so in the report.

A review that raises weak findings does harm, because each one invites a change, and a change made for a doubtful finding is how a good design gets worse. Report a finding only when all three hold:

1. **A rule.** A line in a Check list or a standard that governs this property on this kind of element, or a visible inconsistency inside the page itself (two button recipes, two radii, a label that says one thing and does another). "Generally", "could be stronger" and "most sites do" are not rules.
2. **Evidence.** You saw it on the rendered page, at a named width and state: "390px, menu open".
3. **One fix**, in the design's own tokens and existing recipes. If two fixes are equally plausible, or the fix means inventing what the design intends, drop it.

Then try to knock each finding down. Is the difference deliberate, written in the brief or the design note, or repeated consistently across the page? Is it the same root problem as another finding? Is it outside what you were asked to look at?

Keep mechanical failures (overflow, clipped text, missing focus, broken images) separate from design judgments. Put the strongest findings first, and keep it short: three strong findings beat ten. One line each:

```text
[1440px, hero] The lede runs five lines at 72ch; section-openers caps a text-lg lede near 50ch → max-w-[50ch] on the lede.
```

**You're done when.** Every finding has a rule, evidence and one fix. Anything you couldn't inspect is named as not verified. If nothing warrants a change, the report says so, with what you looked at and at which widths. That is a valid result, and the right one more often than it feels.

## Switching playbooks

The same agent can switch when the request calls for it. "Build it, critique it, and fix the biggest issue" is Create, then Review, then Edit. The brief, the direction and what you were told to protect carry through each step.

Normal self-checking belongs inside Create or Edit. It doesn't need a separate Review loop.

There's no fourth playbook. A substantial redesign is Create inside a boundary (what the user wants kept). Polish is Edit. An audit is Review.

## Three examples

**"Build a bakery hero."** Create. Name the focal point (the bread, the morning hours, the queue out the door: whatever the brief can actually show) and the action (order ahead, or get directions). Read section-openers and actions. No photograph supplied? Lead with the real facts and the menu set as type instead of an empty frame.

**"Change its background."** Edit. The copy, buttons, links and layout stay exactly as they are. Read color, and check text and button contrast on the new background at both widths. If the change shifts what leads, read hierarchy and say so.

**"Tell me why it feels busy."** Review. Look at it rendered, name the two or three things competing for attention with a rule and a width behind each, and suggest one fix for each. Touch no files.

## Checking the rendered page

`scripts/check.mjs` measures what a machine can: sideways overflow, clipped text, broken images, keyboard focus and reduced motion, at 1440 and 390 wide. It has no opinion on taste. It needs Node 18+ and Playwright or an installed Chrome; if those aren't there, say the check wasn't run and carry on. Usage and flags are in [scripts/README.md](scripts/README.md).

Look at the captures and make your own design judgment before reading the check's output, so the list of measured issues doesn't decide what you see. Fix every hard failure the change caused, confirm once, and stop. A problem still there after one confirmation is reported, not chased.

## Carrying a lesson forward

This is the "What did we learn?" step from SKILL.md. It is a question, not a second edit pass, and it never writes to the handbook on its own.

- **Only this site.** A font choice for one café, a color that works for one brand: the project's design note.
- **Every site.** A fix no file would have suggested, a caution learned from a change reverted twice, a file shown to be wrong or vague. Propose a small addition to the file that owns the topic, in the tokens' vocabulary, with a Check line if a reviewer could see it. Example: a pricing card that breaks when a plan name wraps might earn a two-line-name check in [pricing](standards/pricing.md).
- **Not at all.** Preferences good designers would argue about, and anything tied to one brand, palette or typeface.
- **On a review,** report the lesson; don't write it anywhere.
