# Evals

For maintainers. An ordinary design run never reads this folder.

A skill is a claim that work comes out better with it than without it. This folder is how that claim gets tested, cheaply first, and where the results are kept, including the ones where the skill didn't win.

| File | Holds |
|---|---|
| [routing.json](routing.json) | Small cases for picking the right playbook and staying in scope: a Create that reads only what it needs, an Edit that changes one instance, a Review that writes nothing, a Create → Review → Edit chain, and a check that no other design skill or image provider gets called. |
| [briefs.json](briefs.json) | Design briefs in contrasting pairs, plus one held back for verification. |
| [results/](results/) | One file per run. The first is history from an earlier draft. |

## Routing and scope

Run each case in [routing.json](routing.json) against a real agent session and grade it on `pass_if`. Use actual file-read and tool-call events where the runner exposes them; a settings manifest or the agent's own list of what it read is not evidence. For Edit cases, grade from the diff. For Review cases, the project's file tree must be unchanged afterwards.

These are cheap and don't need a reviewer. Run them on any change to `SKILL.md` or `playbooks.md`.

## Design quality: the cheap screen

Don't pay for full homepages until a candidate wins a small test.

1. **Build small.** A hero and one supporting section per brief, from [briefs.json](briefs.json). Keep the `verify` brief out of the screen.
2. **Two arms, one difference.** *Control*: no design lead. *Candidate*: the exact pinned version of Designer under test. Same runner, model, brief text, tokens and viewport; imagery disabled in both. Use standalone Designer, or pin the copy explicitly: a server-side sync doesn't necessarily update a desktop app's local copy, so confirm which files the candidate actually had.
3. **Confirm what loaded** from file-read events. A control that loaded a design skill, or a candidate that never opened `playbooks.md`, is discarded, not scored.
4. **Record cost.** Elapsed time and tokens for each run. The first comparison's candidate took about 2.5× the control's time and tokens; that's worth watching.
5. **Render both** at 1440 × 900 and 390 × 844. `node scripts/check.mjs <page> --capture-only --shots <dir>` gives first-screen and full-page captures. Check the captures are right before anyone judges them; a capture fault decided part of the first result.
6. **Review blind.** Someone who didn't run the builds sees each pair as A and B in mixed order and scores the candidate relative to the control: `better`, `tie` or `worse` on hierarchy (clearer what leads and what to do?), appropriateness (suits this subject?), distinctiveness (could another business use it unchanged?) and ship (would you put it live?). Any invented proof in either render is a failure whatever the scores.
7. **Structure test.** Put the candidate renders for different briefs side by side with color and pictures removed. The same skeleton across unrelated briefs is a finding against the skill. In the first result, all four builds opened copy-left, card-right.

If the small screen is useful, rerun the older fixtures and a fresh brief. Paid image or page generations need the owner's go-ahead first.

## Reading the results

- A candidate wins a brief when it's better on `ship` and not worse on more than one other question.
- A change ships as a design win when it wins or ties on every pair, wins at least half, and doesn't lose the verification brief.
- Losses stay in `results/` and are summarized honestly. A default that sometimes wins tells you where the skill is still thin.

## What every run records

One file per run in `results/`, named `YYYY-MM-DD-<brief>-<arm>.md`:

```markdown
brief: cafe            arm: candidate        date: YYYY-MM-DD
model: <model id>      runner: <how it was run>
skill: designer <commit or version>     imagery: off
tokens supplied: <pack/version>         assets supplied: none
files actually read: SKILL.md, playbooks.md, … (from read events)
elapsed: 6m 40s        tokens: <count>
browser check: 0 failures, 2 warnings
renders: view-1440.png, view-390.png, page-1440.png, page-390.png
blind review: hierarchy better · appropriateness better · distinctiveness tie · ship better
notes: what went wrong, what was invented, what the reviewer said
```
