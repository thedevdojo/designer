# Critique and the browser check

Two kinds of review close a build. A **design critique** looks at the rendered page the way a designer would and fixes the two or three things that matter. A **browser check** measures the things a machine can measure — overflow, clipped text, broken images, keyboard focus, reduced motion — and separates failures from warnings. The one thing to get right: both look at the rendered page, both are bounded, and "nothing to change" is a real result.

**Reach for this when:** a build is ready to be looked at, being asked to review, critique or polish a page, deciding whether a page is done, a polish pass keeps finding more to change.

## The thinking

Source cannot show hierarchy, density or feel; only the rendered page can. So a critique that did not render is a guess, and says so.

The other discipline is stopping. Every finding invites a change, and a change made to satisfy a doubtful finding is how a good design gets worse. An open-ended polish loop drifts toward the average of every page the reviewer has seen, which is exactly what the direction was written to avoid. So the critique fixes a small fixed number of material problems, confirms once, and ends.

## Order

1. Render at desktop (1440 × 900) and phone (390 × 844). Take a full-page capture at each, or scroll through each. `node scripts/check.mjs <url-or-file> --capture-only --shots .designer/shots` takes the first screen (`view-1440.png`, `view-390.png`) and the full page (`page-…`) at each width and reports nothing else. Judge the opening from the first-screen capture.
2. Do the design critique from the captures **before** reading the browser check's output, so the list of measured issues does not decide what you see.
3. Run the browser check.
4. Fix, in one pass: every hard failure from the check, and the two or three material findings from the critique.
5. Render and run the check once more to confirm. Report what remains. Stop.

Two rounds is the ceiling: one repair pass and one confirmation. A problem still present after the confirmation is reported with its evidence, not chased.

## The design critique

Read the direction note first ([direction.md](direction.md)); the critique judges the page against what it set out to be, not against a generic good page.

A finding is reported only when all three hold:

1. **A rule.** A line in a Check list or a standard that governs this property on this kind of element, a field of the direction note the page does not deliver, or a plain contradiction inside the page itself (two button recipes, two radii, a label that says one thing and does another). "Generally", "could be stronger" and "most sites do" are not rules.
2. **It shows.** You saw it in the rendered page, and the finding names the viewport and the state: "390px, menu open". Where you could not look, write "not verified" rather than guess.
3. **One correction**, stated in the design's own tokens and existing recipes. If two fixes are equally plausible, or the fix means inventing what the design intends, drop the finding.

Then try to knock each finding down. Is the difference deliberate — written in the note's **Preserve** field, in a comment, or repeated consistently across the page? Is it the same root problem as another finding? Is it outside what you were asked to look at?

Order what survives by how much a visitor would notice and keep the top two or three. Write each as one line:

```text
[1440px, hero] The lede sets in five lines at 72ch; section-openers caps a text-lg lede near 50ch → max-w-[50ch] on the lede.
[390px, pricing] The emphasised plan's button is a second recipe (outlined); one-page-one-system → use the hero's primary recipe.
```

- A fix stays inside the direction. It never changes the visual thesis, anything under **Given**, or anything under **Preserve**. If the real problem is the direction itself, say that plainly and stop; do not redesign under the name of a polish.
- A finding below the top three is listed as "also noticed" and left alone.
- **"Nothing to change"** is a valid result, and the right one more often than it feels. Say what you looked at and at which widths.

## The browser check

`scripts/browser-check.js` is one dependency-free script that runs inside the rendered page and returns JSON. Any host that can evaluate JavaScript in a page can use it. `scripts/check.mjs` is a ready-made runner that drives it with Playwright when Playwright is installed:

```bash
node scripts/check.mjs http://localhost:3000/ --out .designer/check.json
node scripts/check.mjs ./dist/index.html
```

It loads the page at 1440 and 390 wide, and reports:

| Check | Hard failure | Warning |
|---|---|---|
| **Overflow** | The document scrolls sideways at either width | An element extends past the viewport but is clipped by an ancestor |
| **Clipped text** | Text cut off by its own box with no ellipsis or scroll (a heading or button losing words) | Text truncated with an ellipsis; a line clamped |
| **Images** | An `<img>` that failed to load or has no source | A missing `alt` attribute; missing `width`/`height`; a raster upscaled past its natural size |
| **Keyboard focus** | A focusable control whose appearance does not change at all when focused from the keyboard | Fewer focus stops than visible controls; a focus stop that is off-screen |
| **Reduced motion** | With `prefers-reduced-motion: reduce`, an animation still runs longer than 0.2s or loops | A smooth-scroll or parallax behaviour still active |
| **Page errors** | An uncaught script error on load | A failed network request for a stylesheet, script or font |

Hard failures are defects whatever the design intends; fix all of them. Warnings are for a person or the critique to weigh, and several are legitimate (an ellipsis in a table cell is a decision, not a bug). The check has no opinion about taste: it never flags a typeface, a palette, an eyebrow or a layout as wrong.

The runner exits `0` when there are no hard failures, `1` when there are, and `2` when the page could not be loaded. When no browser is available, say "browser check not run" in the hand-off; do not substitute reading the source.

## Check

- The critique cites a rendered viewport and state for every finding, and no finding rests on "generally" or "could be stronger".
- At most three findings were acted on, each inside the direction note's thesis, givens and preserved decisions.
- The browser check reports no hard failures at 1440 and 390, or each remaining one is named in the hand-off with its evidence.
- One repair pass and one confirmation were run, and no more.
- Where nothing needed changing, the report says so, with what was looked at.
