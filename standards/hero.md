# Hero

The first screen: how the headline, the supporting line, the action and the visual are arranged, and how much of the screen they hold. The text stack itself is in [section-openers](section-openers.md). The thing to get right: the first screen is a thesis. In one look a visitor learns what this is, who it is for and what to do, and the hero ends where the screen does.

**Reach for this when:** composing the top of any page, choosing between a centered hero and a split, a hero has a dead band under it or runs past the fold, the visual is small, the first screen could belong to any company.

## The thinking

Text beside a picture is the hero most pages get without anyone choosing it. It is the right answer when the picture is the strongest thing the brief has, and a habit otherwise. The hero's shape comes from the material: a product that shows well gets a stage, a place gets a photograph, a newsletter gets its sign-up field, a strong sentence gets the whole screen.

Two failures bracket the good ones. The painted poster: beautiful, and says nothing about what the thing is. And the generic product page: accurate, and could carry any logo. The memory test catches both. Look for five seconds, look away: can you say what it was and one thing that made it this company's?

## What the first screen holds

A headline, one supporting sentence, one primary action (and at most a quiet second), one visual, and optionally one proof signal: a short logo strip, one figure, one line of a quote. Nothing else. No stacked pills, badge rows, tiny stats or utility text orbiting the headline. One focal point.

Where the category has a working form of the action, the hero uses it: the subscribe field, the booking times, the buy box with its options, the install command.

## Postures to choose from

| Posture | What it is | Reach for it when |
|---|---|---|
| Split | text on about half, visual on the other, centered on each other | the picture or product is strong and needs explaining |
| Stage | text on five columns, visual on seven at 60–75% of the screen height, free to bleed off the outer edge | the product is the pitch |
| Statement | the headline is the visual, across eight to twelve columns, with a narrow supporting column | the sentence is the strongest thing there is |
| Centered column | one centered column, headline larger than usual, over a quiet field | a simple offer and symmetrical content |
| Poster | a full-bleed photograph or canvas, 92–100dvh, text on its calmest area, low-left or centered | a place, an event, a mood that is the product |
| Counter | the action is the visual: field, picker, buy box | subscribe, book, buy |
| Index | the content is the visual: the lineup, the menu, the list of issues, under a small headline | archives, events, catalogs |
| Banner | 50–60% of the screen, so the first block shows beneath | docs, references, utilities |

A centered hero is legitimate and is also the most common generated one: headline, line, button and mark all on one centered axis. Choose it on purpose, and where possible let one element break the axis.

## Size and fit

- **It fits.** At 1280×800 the headline, the line, the primary action and the visual's subject are all on screen with nothing crowded. Check a short laptop screen, not only a tall monitor. If it does not fit: pull the display size down, tighten leading, cut the line to two lines, or trim padding, in that order.
- **It is one screen.** At 1440×900 the hero ends between roughly 760 and 900px down, so the next block just peeks or starts at the fold. A hero with no visual is a statement at full display size or a banner, not a tall empty stage.
- **No dead band.** The space under the lowest hero content is at most about one and a half times the space above it. Spare height goes to a larger visual or larger type, never to more copy.
- **The visual is big.** Six or seven columns of twelve and at least 60% of the screen height (about 520px at 1440×900). A portrait object (a phone, a bottle, a book cover) runs about three-quarters of the height on four or five columns. It stands 48–120px from the text.
- **Headline length sets headline size.** One line if possible, two is very good, three is the ceiling at any width. When it runs long, cut words; do not add a line. Sizes by length are in [type](../foundations/type.md).
- **Units.** Heights in `dvh` or `svh`, never `vh`. Below about 960px the hero collapses to its content's height; a full-bleed photograph may stay full.
- **Wide screens.** From 1280 to 1920 the container holds its width, the hero still fits one screen, and the extra room goes to the margins.

## On a phone

Headline, line and action come before the tall visual, or the visual is cropped short above them. The headline is three lines or fewer at 390px. The visual is cropped, not shrunk ([imagery](../foundations/imagery.md)). The primary action is full width or close to it.

## Over a picture

The image is the stage, not a wallpaper behind a normal centered layout. Text sits on the calmest area, clear of the subject, the horizon and the brightest patch, and anchors low or to one edge so the picture keeps its space. A scrim comes from the text's side only. Supporting panels over a picture are neutral, low-fill and thin-edged. Below the width where a panel would cover the subject, it leaves the picture and joins the flow.

## Type behind the subject

One device a poster hero may choose as its signature: a very large word (usually the name) set across the photograph, with the subject standing in front of its lower part. The depth is most of why it reads as made, and it only works built honestly.

- **Four layers, bottom to top**: the scene; the word; the subject alone, as a second picture with its background removed, placed exactly over itself; a scrim at the bottom edge for the text and actions that sit there.
- **A real cut-out.** The front layer comes from a background-removal tool or a hand-made mask, as a transparent PNG or WebP at the scene's size. Never a blend mode, and never a circle or polygon clipped around the subject.
- **The scene is shot for it**: open sky or a plain wall where the word goes, the subject in the lower half.
- **The word stays readable.** The subject covers no more than about the lower third of the letters, and never a whole letter. It is the brand's name once, and the page's `<h1>` is still a real sentence nearby; the giant word is not repeated as a heading or a pattern further down.
- **On a phone** the word shrinks with the viewport (`clamp()` on a `vw` size) and the overlap is checked again at 390: if a letter disappears, the word moves above the subject and the cut-out layer is dropped.
- Both pictures reserve one box and load together, so the subject never shows doubled or offset ([performance](../foundations/performance.md)).

## Arriving

The hero is complete with scripts, media and motion off. Its arrival is one settle of 400–800ms including the stagger, from an already visible default: text first so the page can be read and used at once, the visual last. The picture itself is never hidden waiting to animate. An image-first design may reverse the order as its stated beat. Never a fade plus a sweep plus a scale on one element.

## Built for content that changes

The headline may double in length, the visual may be replaced by one of a different ratio, the proof strip may be removed. The hero holds its shape for each: measures on the text, a fixed ratio on the visual's frame, and no layout that depends on a strip being present.

## Check

- At 1280×800 the headline, supporting line, primary action and the visual's subject are all visible and uncrowded.
- At 1440×900 the hero is one screen: no empty band above the fold, and the next block does not start more than a peek early.
- The hero has one focal point, one filled action, and at most one proof signal.
- The visual, where there is one, takes at least 60% of the screen height.
- The headline is three lines or fewer at 1440 and at 390.
- After five seconds and a look away, a viewer can say what the product is and one thing specific to it.
- With JavaScript off the hero is complete and readable.
- A word set behind the subject is covered by a true cut-out layer, loses no whole letter at 1440 or at 390, and appears once on the page.
