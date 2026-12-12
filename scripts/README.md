# Scripts

Optional. Nothing in Designer requires them; if they can't run, say the check wasn't run and carry on.

| File | What it is |
|---|---|
| `check.mjs` | The runner. Loads a page with Playwright at 1440 and 390 wide, captures it, and runs the checks below. |
| `browser-check.js` | The in-page half. Dependency-free; any host that can evaluate JavaScript in a rendered page can use it on its own (it defines `window.__designerCheck`). |

## What you need

Node 18 or later, and Playwright, found from the current folder or this one. It uses Playwright's Chromium, or falls back to an installed Chrome or Edge.

```bash
npm i -D playwright && npx playwright install chromium
```

## Use

The full check, at both widths:

```bash
node scripts/check.mjs http://localhost:3000/
```

Only the checks a scoped edit needs, at one width:

```bash
node scripts/check.mjs ./dist/index.html --only layout --widths 390
```

Screenshots only, first screen and full page at each width, no report:

```bash
node scripts/check.mjs http://localhost:3000/ --capture-only --shots .designer/shots
```

On a review, point `--shots` and `--out` outside the project, so a feedback request writes nothing into it.

| Flag | Does |
|---|---|
| `--only layout,focus,motion` | Which checks to run. Default: all three. |
| `--widths 1440,390` | Viewport widths. Phone width uses an 844px-tall viewport, the rest 900. |
| `--shots <dir>` | Save `view-<width>.png` (first screen) and `page-<width>.png` (full page). |
| `--capture-only` | Take the screenshots and stop. Shots default to `.designer/shots`. |
| `--out <file>` | Also write the result as JSON. |

Exit codes: `0` no hard failures, `1` hard failures, `2` the page or a browser couldn't be loaded (or a bad flag).

## What it checks

| Check | Hard failure | Warning |
|---|---|---|
| `layout` | The page scrolls sideways; text cut off by its own box with no ellipsis; an image that failed to load or has no source; an uncaught script error | Content clipped by an ancestor; truncated or clamped text; missing `alt`, `width` or `height`; an upscaled raster; a stylesheet, script or font that failed to load |
| `focus` | A control that looks exactly the same when focused from the keyboard | Focus landing off screen; Tab reaching far fewer stops than there are controls |
| `motion` | With reduced motion requested, an animation still loops or runs longer than 0.2s | Smooth scrolling still on |

Hard failures are defects whatever the design intends. Warnings are for a person to weigh; an ellipsis in a table cell can be a decision. The check never judges taste: it has no opinion on a typeface, a palette or a layout.

Before capturing, the runner scrolls through the page once (so lazy images load) and jumps back to the top instantly, so a page with smooth scrolling is really at the top when the first screen is taken.
