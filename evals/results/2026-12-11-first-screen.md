# 2026-12-11 — first cheap screen (café, PRJ MNG)

> **History.** This is the first comparison, run on the 0.2.0 draft in PR #1 (installed then as `designer-dev`). That draft is not what shipped: it had a long entry file, an image pack and picker, drawn marks and lenses, all left out of this release. Several files and paths it names (`process/images.md`, `reference/marks.md`, `process/host-interface.md`) no longer exist. It's kept as a record of what was learned, not as a claim about the current skill.

The skill did not win this screen. It is recorded here as run.

```text
briefs: cafe, prjmng (pair B)          arms: control, candidate      builds: hero + one section
model: claude-fable-5-2 (all four builds and the reviewer)
host: standalone — plain HTML, Tailwind v4 browser CDN, one fixed colour-token pack; fonts free
skill: designer-dev 0.2.0 as first drafted, before the fixes listed below
image settings: no provider, no hotlinking        assets supplied: none
control loaded: the token snippet only (self-reported; no design skill)
candidate loaded: SKILL.md, process/direction, images, critique, host-interface, the six principles,
  10 foundations, 5–7 standards, one example, reference/marks and typefaces (self-reported, ~30 files)
elapsed: control 1m50s, 2m00s · candidate 4m04s, 5m38s
cost: control ~62k, ~63k tokens · candidate ~155k, ~181k tokens · generation: 0
browser check: control 0 failures (7 and 5 warnings) · candidate 0 failures, 0 warnings
review: one blind reviewer, renders shown as A/B with the order mixed
```

| Brief | Hierarchy | Appropriateness | Distinctiveness | Ship |
|---|---|---|---|---|
| Café | tie | control | control | control |
| PRJ MNG | control | tie | candidate | control |

## What the reviewer saw

- **Café.** The candidate led with the hours and street as the headline and left a labelled empty frame for the owner's photograph. The reviewer read the frame as unfinished and the page as "a listing". The control filled the same space with the hours set as a large sign and a larch motif, and was preferred on three of four questions.
- **PRJ MNG.** The candidate's one-task-followed-through-three-states section was judged specific to the product; the control's three numbered columns and price card "stock SaaS". The control still took hierarchy and ship, on a phone header that appeared to cover the headline. That turned out to be a capture fault in `check.mjs` (the page's smooth scrolling had not returned to the top), not a defect in the page; re-captured, the phone view is clean. With that removed the PRJ MNG result is closer to a tie.
- **Invented content.** The control's product mock showed features the brief never mentioned (wait-day counters, "longest wait first" sorting, a manual Nudge button, Slack direct messages, "the only required field"). The candidate left those out, but did show full sample names without an "example data" label, an "In progress" status and nudge timestamps.
- **Structure test.** All four pages, both arms, open on the same skeleton: copy left, card right. The skill did not move the composition off the default.
- **Contamination.** The café brief was the same business as the worked example then in `process/direction.md`. The candidate was anchored by it.

## What changed because of it

- `process/images.md`: the first screen does not open on an empty frame; a true thing already to hand takes the space until the photograph arrives.
- `process/direction.md`: a **Composition** field that has to justify copy-left, visual-right; a rule separating plausible sample data from invented features; a worked example that is no longer the test brief.
- `reference/marks.md`: the worked example is no longer identical to a bundled reference.
- `scripts/check.mjs`: `--capture-only`, first-screen captures, and an instant scroll back to the top.
- Smaller fixes to the asset record, the reading guidance in `SKILL.md`, and the window-border rule in `foundations/imagery.md`.

## Not done

These fixes have **not** been re-tested. The next run is the same two briefs with the revised skill, then the dental and onboarding pair, then the held-back brief. One reviewer and two briefs is a thin sample either way. The candidate also cost about two and a half times the control in time and tokens, most of it reading; that is worth measuring again.
