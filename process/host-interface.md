# The host interface

Designer is a design lead, not a build system. It decides what a page should be and how to check it; the **host** — a site builder, an agent harness, or a person with an editor and a browser — owns files, frameworks, tools and publishing. This file is the short contract between the two: what the host may supply, what Designer does when something is missing, and what Designer hands back.

**Reach for this when:** wiring Designer into a builder or pipeline, running it alongside another design skill, working out why a build ignored brand assets or tokens, deciding what to do when there is no image provider or no browser.

## What the host supplies

Everything here is optional. Designer asks for it once, uses it when present, and finishes the work when absent.

| Input | What it is | When it is missing |
|---|---|---|
| **Implementation rules** | The host's own required instructions: framework and template syntax, editable-content fields, collections, file layout, validators, publishing. | Plain HTML with Tailwind CSS and the token names in [SKILL.md](../SKILL.md). |
| **Brand assets** | Logo, favicon, photographs, fonts, existing copy, with whatever is known about their rights. | A drawn mark ([marks.md](../reference/marks.md)), the image ladder ([images.md](images.md)), faces chosen from [typefaces.md](../reference/typefaces.md). |
| **Tokens** | One of three states: a fixed token pack to design within; a project's existing tokens to keep; or none, in which case Designer chooses a palette and writes it into the tokens. | Designer chooses, and says what it chose. |
| **References** | Pinned designs or screenshots, each with the properties to borrow ([references.md](references.md)). | None are assumed. |
| **Image provider** | Whether a generator is available, whether generation is allowed, per-use settings (photographs, mockups, logo concepts are separate), and a budget. | Rungs 3 and 4 of the image ladder. A provider is never required. |
| **Photo catalog** | An API-backed catalog answering the same query as the local pack, and optionally a usage log across builds. | The local pack only. |
| **Rendering** | A way to load the page at a given width and capture it, and to evaluate a script in it. | Critique and browser check are reported as "not run". |
| **Validation** | The host's own lints, type checks and tests. | Only this skill's Check lists and browser check. |
| **Notes location** | Where the direction note, shot list and asset record are saved. | `.designer/` at the project root. |

Two rules about precedence:

- **The host's implementation rules and the customer's constraints come before any aesthetic default in this skill.** Designer never breaks a framework's syntax, an editable field or a validator to get a look. See [when-a-request-disagrees](../principles/when-a-request-disagrees.md).
- **A token pack constrains values, not ideas.** With a fixed pack, Designer designs inside it. It never flattens a reference to fit the token list, and never rewrites the pack to match a reference; when a design needs a value the pack lacks, it adds a variable of its own and names it in the hand-off.

## Lead and lens

A build has exactly **one lead**: the skill that owns the visual direction. Designer is written to be that lead, and it is equally content not to be: when a host selects a different lead, Designer is not loaded for direction at all.

A **lens** is a narrow pass over one concern on a page that already has a direction. Each lens declares what it may change and what it must protect ([lenses/](../lenses/README.md)), and it defers to the lead's direction note on everything else.

- One lead, zero or more lenses. Two leads are never combined, and nothing is resolved by whichever instruction came last.
- Designer does not invoke, read or defer to any other design skill unless the host or the person selected it for this build. An installed skill is not a selected skill.
- A lens from another vendor that the host selected runs under the same contract: it works on its concern, inside the direction note's **Given** and **Preserve**.
- Hosts should resolve the selection before the build starts, pass the actual instructions and supporting files rather than a skill's name, and record what really loaded.

## What Designer hands back

Alongside the built page, in the notes location:

| File | Holds |
|---|---|
| `direction.md` | The direction note ([direction.md](direction.md)). |
| `shots.md` | The shot list, when the page has pictures. |
| `assets.json` | One record per shipped raster and each unfilled shot: source, licence, credit, status. |
| `check.json` | The last browser check result, when one was run. |

And in the summary to the person or the host, a run record:

```text
Lead: designer-dev 0.2.0        Lenses: typography
Tokens: fixed pack (host)        References: 1 pinned — spacing only
Images: 2 user, 1 catalog (CC0), 1 slot unfilled (team photo)
Image provider: available, not used (budget 0)
Critique: 2 fixes at 390px       Browser check: 0 failures, 3 warnings
Not run / ignored: none
```

The record states what was actually used. An instruction file that was listed but not loaded, a lens that was requested but unsupported, a check that could not run: each is named under "Not run / ignored" instead of being implied by silence. A list of ticked boxes is not evidence that the instructions ran.

## Check

- The host's implementation rules were followed wherever they and this skill disagreed.
- Supplied brand assets and tokens appear in the result; none was replaced by a default.
- Exactly one lead governed the build, and no other design skill was read or run unless it was selected.
- The build finished without requiring an image provider, a catalog API or a browser.
- The notes location holds the direction note and the asset record, and the summary carries a run record naming lead, lenses, versions and anything not run.
