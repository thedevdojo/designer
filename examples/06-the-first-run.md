# The first run

**Answers the brief:** the first screen someone sees after signing up, or any setup flow. They are no longer being persuaded; they are trying to get something done, and every extra decision is a chance to leave.

## Beliefs and evidence

| The person needs to believe | The screen shows |
|---|---|
| I know what to do right now | One task, with one primary button |
| This will not take long | The steps, counted, with where I am |
| My effort is being kept | What I have already done, visibly saved |
| I can stop and come back | A plain "finish later" that works |

## Skeleton

```text
DESKTOP 1440
┌──────────────────────────────────────────────────────────────┐
│ mark Name                                   Help   Finish later│
├───────────────┬──────────────────────────────────────────────┤
│ Set up        │                                              │
│               │  Step 2 of 4                                 │
│ ✓ Workspace   │  Invite your team        ← one heading       │
│ ● Team        │  One sentence on why.                        │
│ ○ First board │                                              │
│ ○ Connect     │  ┌ email ───────────────────┐ [Add]          │
│               │  └──────────────────────────┘                │
│ (steps: text, │  alex@…   Admin  ×     ← what was entered    │
│  no cards;    │  sam@…    Member ×       appears at once     │
│  done items   │                                              │
│  are links)   │  [Continue]   Skip for now                   │
│               │                                              │
├───────────────┴──────────────────────────────────────────────┤
│ (no footer links, no marketing, nothing else to click)       │
└──────────────────────────────────────────────────────────────┘

PHONE 390
┌──────────────────┐
│ Name   Finish later│
│ ▬▬▬▬▭▭▭▭  2 of 4 │  ← the rail collapses to a bar
│ Invite your team │    and a count
│ One sentence.    │
│ ┌ email ───────┐ │
│ └──────────────┘ │
│ [Add]            │
│ alex@…  Admin  × │
│                  │
│ [Continue]       │  ← pinned above the keyboard-safe
│ Skip for now     │    area; 44px targets
└──────────────────┘
```

## Why it works

Everything on the screen answers "what now?" The step rail turns an unknown amount of work into a short, counted list, and ticked steps are a small reward. Input shows up as a result immediately, so the person sees their effort kept. "Skip" and "Finish later" are present and quiet: an honest exit makes people more willing to continue, not less. The work area is left-aligned at a comfortable measure and nothing in it is decorative.

## Borrow

- One task and one filled button per screen; the secondary path is a text link.
- Progress shown as counted steps, with completed ones revisitable.
- Entered data echoed back at once as a list the person can edit.

## Do not copy

- Four steps, or a left rail; a top bar is the same idea.
- The team-invite task. The first task is whatever gives this product its first real value.
- Marketing typography. This is an application screen: text sizes, density and controls follow the product's UI, not the landing page ([forms](../standards/forms.md), [navigation](../standards/navigation.md)).

## Fails when

- The steps are not really sequential. A checklist the person can do in any order should look like a checklist, not a wizard.
- There is only one step. Then it is a form; show the form.
- Illustration, confetti or a welcome video is put in front of the task. Celebrate after the first real result, briefly.
- The flow asks for things it does not need yet. Every field removed is the best design change available.

## Before and after

**Before.** A centered card on a gradient: a large illustration, "Welcome aboard! 🎉", a paragraph of three sentences, and five equally weighted buttons ("Take the tour", "Invite team", "Import data", "Watch video", "Skip").

**After.** The same product and its UI tokens. A four-step rail on the left; the first unfinished step open on the right with one field and one filled button; the tour and video moved to "Help"; the illustration removed. The empty state after setup names the next action in the product's own words.
