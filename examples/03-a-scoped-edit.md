# A scoped edit

**Answers the request:** "The sign-up button in the hero is too loud. Make it quieter." The page already has a design. Only one thing should change.

## What changes and what stays

| Changes | Stays put |
|---|---|
| The hero's "Start free" button: from the filled accent recipe to something quieter | The headline, the lede, the second button, every link, the layout |
| | The same filled button in the pricing section and the header, unless the user meant those too |
| | What leads the first screen: the headline still wins |

Write that table, even in your head, before touching a class. Most bad edits are a good change plus three that nobody asked for.

## Reading

- [actions](../standards/actions.md) first: what the primary and secondary recipes are, and how many filled buttons a screen should have.
- [color](../foundations/color.md), because the change is about how much accent the button spends.
- [hierarchy](../principles/hierarchy.md), because "quieter" moves attention, and something else has to keep leading.

Nothing else. No foundations on layout or type; they aren't touched.

## The decision

There are two honest versions, and the page decides between them:

- **Keep it the primary, make it smaller in voice.** If "Start free" is still the main action, it stays filled but drops the extra weight the page added (a glow, an oversized size, a second accent ring). It returns to the page's one primary recipe.
- **Make it the secondary.** If the user is saying the hero shouldn't push sign-up at all, it takes the outline recipe the page already uses (`border border-border-strong text-foreground hover:bg-muted`), and the hero has no filled button.

Either way, use a recipe the page already has. Inventing a third, "medium" button is how a page ends up with four button styles.

If it's unclear which they meant, do the first, and say in one line that the second is an option.

## Checking it

- Look at the hero at desktop and phone. The headline still leads; the button no longer competes with it.
- Find every other instance of the old recipe. If it's a shared class or component, confirm the pricing and header buttons didn't change too. If they did and the user didn't ask, scope the change to the hero.
- Contrast: the button text still reads against its new background.
- Run only what this could break: `node scripts/check.mjs <page> --only focus` if the focus ring lived on the old recipe. Not the whole suite.

## Before and after

**Before.** The hero's "Start free" is the accent color at a larger size than any other button, with a soft colored glow. It pulls the eye before the headline does.

**After.** The same button in the page's standard primary recipe, same size as the one in pricing. The headline leads again. Nothing else in the diff.
