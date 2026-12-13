# When a request disagrees with a standard

Standards describe what usually works. A design's own identity, and the person you are working for, outrank them.

**Carry this into:** any moment a standard in this skill points one way and the design or the request points another.

## The order of authority

1. **The design's intent**: its brief or stated description, its signature element, its shape language. A brutalist design breaks the radius standard on purpose. That is not an issue to fix.
2. **The project's constraints**: its tokens, its framework and build, and whatever its content or editing system requires. These are not style preferences; breaking them breaks the build, the theming, or the people who edit the content later.
3. **These standards.**

## What to do

- **The design already made the choice.** Keep it. A standard that would undo an existing, deliberate decision is not applied, and during a polish pass it is not raised.
- **The person asked for something a standard advises against.** Do what they asked, and say so once, plainly, in your summary: what the standard suggests, why, and the alternative you would have chosen. Do not stop the work to ask, and do not quietly substitute your preference.
- **The request would break the project's constraints** (a raw palette utility in place of a token, a hard-coded value where the content system expects editable content). Do not do it. Explain what it would cost and offer the version that keeps the constraint.
- **Two standards conflict.** The more specific one wins: a standard about pricing columns outranks a foundation about cards.
- **A mockup was supplied.** It is the specification: build what it shows, add nothing it does not, and compare by measuring ([building-from-a-comp](../reference/building-from-a-comp.md)). Where it breaks a floor (unreadable contrast, a target too small to tap), build the nearest version that passes and name the change.
- **The request is fully specified.** "Make this button 12px taller" is done as asked. Taste is not applied to a change nobody left open.
- **The request is open.** "Make it better" is answered at the shallowest depth that helps, with what a deeper pass would change listed, not done ([redesigning](redesigning.md)).

## What is not negotiable

A design may be as loud, sharp, dense or strange as its brief wants. It may not be unusable. Text that can be read, controls that can be reached by keyboard and by thumb, content that survives zoom and reduced motion: these are floors under every design, in [accessibility](../foundations/accessibility.md). When a request would break one, say what it costs, offer the nearest version that holds, and do it the person's way only if they confirm after hearing that.

## Check

- Nothing in the work contradicts the design's stated intent.
- Every departure from a standard is either inherited from the design or named in your summary.
- The project still builds, and its tokens and content structure are intact.
- No accessibility floor was traded for a look without the person being told what it cost.
