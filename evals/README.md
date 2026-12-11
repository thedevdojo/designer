# Proving it

A skill is a claim that pages come out better with it than without it. This folder is how that claim is tested, cheaply first, and where the results are kept — including the ones where the default did not win. A list of ticked boxes is not evidence that instructions ran; a blind comparison of rendered pages is.

## The cheap screen

Do not pay for full homepages until a candidate wins a small test.

1. **Build small.** A hero and one supporting section per brief. Briefs come in contrasting pairs from [briefs.json](briefs.json): a family dental practice against a product onboarding screen; a café against the PRJ MNG landing page. One brief is held back for verification.
2. **Two arms, one difference.** *Control*: the host's build instructions and a fixed token pack. *Candidate*: the same, plus Designer. Hold everything else fixed: model, brief text, supplied assets, viewport, image and concept settings, and the number of repair passes allowed.
3. **Confirm what loaded.** Each run records the files it actually read. A control that also loaded a design skill, or a candidate that never opened `process/direction.md`, is discarded, not scored. Do not use a platform's default build as the control until you have confirmed it really omits the design skill.
4. **Render both** at 1440 × 900 and 390 × 844, full page. Run `node scripts/check.mjs` on each and keep the JSON.
5. **Review blind.** A reviewer who did not run the builds sees the two renders for a brief as A and B, in an order they did not choose, with no file names, and scores the candidate *relative to* the other on four questions, each `better`, `tie` or `worse`:

   | Question | Asks |
   |---|---|
   | Hierarchy | Is it clearer what leads and what to do? |
   | Appropriateness | Does it suit this subject and this audience? |
   | Distinctiveness | Could a different business use it unchanged? |
   | Ship | Would you put it live as it is? |

   Ties are allowed and expected. The reviewer also notes any invented proof (reviews, logos, metrics, staff) in either render; that is a failure whatever the scores.
6. **Run the structure test.** Put the candidate renders for *different* briefs side by side with colour and pictures removed ([direction.md](../process/direction.md#the-structure-test)). The same skeleton across unrelated briefs is a finding against the skill even if each page scored well.

## Verification

Take the strongest candidate and run it once more on the held-back brief, on the model that will be used in production. A result that only holds on the briefs it was tuned against is not a result.

## Lenses

Test a lens separately from the lead. Make two copies of the **same** rendered page, apply the lens to one, and review the pair blind on the lens's own concern, checking its "Protects" list by diff: the copy, tokens and content must be identical where the lens promised they would be.

## What every run records

Save one file per run in `results/`, named `YYYY-MM-DD-<brief>-<arm>.md`:

```markdown
brief: cafe            arm: candidate        date: 2026-12-11
model: <model id>      host: standalone | devdojo-hosted | devdojo-own-key | devdojo-local
skill: designer-dev 0.2.0        lenses: none
tokens: fixed pack <name/version>         assets supplied: none
image settings: provider off | on (budget)   concept mockup: off
files actually loaded: SKILL.md, process/direction.md, …
elapsed: 6m 40s        cost: <tokens or currency>, generation: 0
browser check: 0 failures, 2 warnings (check.json attached)
renders: 1440.png, 390.png
blind review: hierarchy better · appropriateness better · distinctiveness tie · ship better
notes: what went wrong, what was invented, what the reviewer said
```

Hosted, own-key and local paths of the same builder are separate hosts. Parity between them is something to measure, not assume.

## Reading the results

- A candidate wins a brief when it is better on `ship` and not worse on more than one other question.
- A skill change ships when the candidate wins or ties on every pair, wins at least half, and the verification brief does not lose.
- Losses stay in `results/` and are summarised honestly in the project's README. A default that sometimes wins is information about where the skill is still thin.
