# Brand identity

What to do when a site arrives without a brand — no logo, no palette, no voice — or with one that needs a refresh. Designer does not make logo files. It writes a short brief, chooses the tokens and type that carry the brand on the page, and draws a stand-in mark in SVG as [stand-in content](stand-in-content.md) describes, until the owner's real mark arrives. The one thing to get right: decide what the brand means before deciding how it looks, then say that one thing everywhere.

**Reach for this when:** a brief names a business but gives no logo, colors or tone; choosing between two palettes or two typefaces and nothing in the brief decides it; a page looks competent but could belong to anyone; a site's mark is unreadable in the header or the browser tab; an owner asks for a refresh of an existing look; a design will be seen in more than one country.

## The thinking

A brand is the impression a business leaves, and the logo is only the smallest visible tip of it. Underneath are a few decisions about who the business is for and why it is different, and everything visible — the color, the type, the corners, the words, the way things move — either expresses those decisions or contradicts them. When the meaning has not been decided, choices about form turn into arguments about taste, and the result looks like a template.

On a website the brand mostly lives in the tokens. One brand color, one display face, one radius family, one depth recipe and the voice of the copy do more to make a site recognizable than the mark in the corner. That is why the strongest test of an identity is to cover the logo: if the page could still only be this business, the identity is working.

## A brief on half a page

Before choosing a color, answer these in a line each. If the brief does not say, answer them yourself from what you have, list the guesses at the top, and mark the visual choices provisional.

- **Who is this?** What they make or do, in one sentence.
- **Who needs to know?** The main audience, and their state of mind when they arrive — rushed, skeptical, curious, anxious.
- **How will they find out?** The places the brand will be met: the site, a phone's home screen, a social avatar, an email, a storefront.
- **Why should they care?** The difference from the alternatives. Write it as "the only ___ that ___". If the sentence cannot be filled in honestly, the difference is not real yet, and no design will make it real.
- **What started this?** A new business, a rename, a refresh.
- **The three closest alternatives.** What they look like is what this brand must not look like.
- **What must stay.** A name, a color, a mark the owner already has.

From that comes **one idea** in a few words, and the **three messages** that support it. The idea becomes the hero's headline in spirit; the messages are what the rest of the page proves, with real facts from the brief. Never invent proof to make a message land: no made-up customers, numbers or quotes.

## A persona: "X, but not Y"

[Personality](../principles/personality.md) is how the brand sounds on the page; this is where its traits are first written down. Three to five traits, each written with its edge: *warm, but not cute*; *precise, but not cold*; *confident, but not loud*. The "but not" is the useful half; it names the mistake the design is most likely to make. Start from the visitor's state of mind and design toward the mood they need: an anxious visitor needs calm, a bored one may welcome some wit.

Each trait then becomes choices on the page:

| Lever | Where it is decided | How it moves the personality |
|---|---|---|
| Type | [Typefaces](typefaces.md), sorted by temperament | A serif display reads established or editorial; a rounded sans reads friendly; a neutral sans steps back and lets color and copy speak |
| Color | [Color](../foundations/color.md): one brand color, neutrals tinted toward it | Saturation sets energy — muted is calm and professional, saturated is exciting. How much of the page is light or dark sets the mood: mostly light reads open and simple, mostly dark reads dramatic or premium |
| Shape | [Shape and depth](../foundations/shape-and-depth.md): one radius family | Sharp reads technical and serious, soft reads approachable, round reads playful |
| Space | [Layout](../foundations/layout.md) | Generous space reads premium; density reads practical and good value |
| Words | [Microcopy](../standards/microcopy.md) | Plain and impersonal reads official; contractions and a light touch read friendly. Cut the hype words; a confident brand does not need "revolutionary" |
| Motion | [Motion](../foundations/motion.md), *Temperament sets the volume* | A serious brand answers with color only; a playful one spends its energy in one signature moment |

- **All the levers point the same way.** A playful rounded face over a severe, square, monochrome page is two brands.
- **Volume varies by place**, loudest in the hero and quietest where something has gone wrong, as [personality](../principles/personality.md) sets out. Money, health and serious causes get warmth and polish, not jokes.
- **Lay the result next to the three alternatives.** If it blends in, push one lever further. Familiar enough to be read as its category, different enough to be remembered: a mass audience wants the familiar end of that range, a specialist audience tolerates more.

## Choosing a mark

The real mark is the owner's, or the work of a designer they hire. Designer draws a stand-in, and the choice of what kind of stand-in still matters, because it sets the header, the favicon and the footer.

| Kind | What it is | Suits |
|---|---|---|
| Wordmark | The name, set in a chosen face, perhaps with one letter given a treatment of its own | A short, distinctive, easy-to-say name |
| Lettermark | One to three letters, or an initial in a shape | A long name, an acronym, or a brand that will live mostly as an app icon or favicon |
| Symbol | A picture (pictorial) or a form (abstract) that stands without the name | A name that suggests an image, or an idea no word captures. Hardest to do well, slowest to be recognized |
| Combination | A symbol locked beside the name | The usual web case — and the shape of Designer's stand-in: a small SVG mark beside the name set as text |

- **Shape first, then color, then lettering.** People recognize a silhouette before they read a word. A mark that only works in color, or only with the name beside it, is weak.
- **One or two ideas, not five.** The rest of the identity — color, type, imagery, voice — carries everything else.
- **Simple forms, solid against empty space.** One or two paths, as the stand-in rule says, with no hairlines or tiny counters that fill in at small sizes.
- **Never a stock glyph, an emoji or an image-model logo.** The image generator is not used for marks or wordmarks at all ([stand-in content](stand-in-content.md)).
- If the owner will want directions to choose from, show two or three at most, each in place on the page, with one recommended and the reason given. A row of ten options invites a vote, and votes pick the timid one.

## Small sizes

A mark that is clear at 120px turns to mush at 16px. Small versions are redrawn, not shrunk.

- **In the header**, the mark sits at 20–24px beside the name, on its own grid ([iconography](../foundations/iconography.md)), filled with `currentColor` so it follows the header's text color and its hover.
- **In the browser tab** the favicon is the same mark, simplified for 16px: drop the name, drop interior detail, thicken what remains, and let the symbol or the initial fill the square. Check it at 16 and 32px on both a light and a dark tab bar; an SVG favicon carries its own `prefers-color-scheme` rule ([dark templates](../foundations/dark-templates.md)).
- **One color and reversed.** The mark reads in `text-foreground` on the background, in `text-background` on the flipped `bg-foreground` band, and in black and white. If it relies on two colors to be legible, it is not finished.
- **Cropped to a circle** — a social avatar, an app icon mask — it still fits with room to spare.

## An identity system: a few constants and a toolbox

An identity that tries to fix every detail becomes either a straitjacket people break or a rulebook nobody reads. Pick one to three things that never change, and let everything else vary within the tokens.

- **Good constants** are the brand color, the display face, one rule for images (warm daylight photographs only; illustrations in one line weight), or one ownable device used by a strict count — a single accent dot per section, never two.
- **The mark itself never flexes**: the same drawing, the same proportions, every time.
- **Everything else is the toolbox**: compositions, band order, which blocks a page uses. This is [rhythm and variety](../principles/rhythm-and-variety.md) — the system held constant, the composition varied.
- **Cover-the-logo test:** hide the mark on the home page and on one inner page. If color, type, image style and the device still say whose site it is, the identity holds. If it could be anyone's, strengthen a constant rather than adding a new one.

## Refreshing an existing brand

- **Keep at least one thing people already recognize** — the color, a shape, the way the name is set — and change the rest. A refresh that throws away every familiar element spends years of recognition for nothing.
- **Redraw rather than replace.** Simplifying an old mark (dropping a ring of text, a frame, a gradient) often modernizes it more than a new one would. Look at retired material too; a dropped symbol or an early color is sometimes the strongest equity the business has.
- **The owner's existing logo is a real asset** and comes first on the source ladder. Designer does not redraw it; if it fails at small sizes, say so and suggest a simplified version for the owner's designer to make.
- **Switch everywhere at once.** Two looks in the world at the same time read as two businesses.
- If the business has genuinely changed, a bigger break is justified, but it comes with a reason the visitor can see on the page, not just a new look.

## Applications

An identity is judged in use, never on an empty canvas. Before calling it done, put it in the places it will actually be met:

- the header at 390px, beside the longest nav label and the call to action;
- the browser tab, next to other tabs;
- the footer, and the flipped band if the page has one;
- a social share image (the `og:image` slot, 1200×630) and a circular avatar crop;
- the worst case: the longest page title, the most legal text, the smallest screen.

If it fails in one of these, fix the identity, not the application.

## Color across cultures

Color meanings are learned, and they differ. White is clean in one market and mourning in another; red means danger in one, luck and celebration in another; green can mean money, nature or faith. Treat color associations as a sanity check, never as the method for choosing a brand color — choose by how the color feels against the brief and how it stands apart from the alternatives. When the site will be seen in markets the brief names, check the brand color and any symbols against them, and say in the hand-off that the owner should confirm with people from those markets.

Inside the page, the brand color also has to stay distinct from the status colors: a red brand next to a red error leaves the visitor unsure which is which, so `destructive` is kept visibly different and always comes with an icon and a word ([color](../foundations/color.md), [accessibility](../foundations/accessibility.md)).

## In practice

- The brand reaches the page through the tokens: the brand color in `--primary` (or a token of its own when the signature color is not the button color), the display face in `--font-display`, the radius family in `--radius`, and the persona in the copy.
- Names and taglines are the owner's. If asked, offer a few with a one-line reason each: short, easy to say and spell, not boxed in by today's product, and readable small. Trademark and domain checks are the owner's to do, and the hand-off says so.
- The hand-off lists what is provisional: the stand-in mark, any guessed difference or audience, and any cultural checks still to make.

## Check

- The brief fits on half a page, states the difference as "the only ___ that ___", and marks every guess.
- Three to five "X, but not Y" traits exist, and type, color, radius, space, copy and motion all point the same way.
- Beside three alternatives in the same category, the page does not blend in.
- The mark is one or two paths in `currentColor`, legible at 24px in the header, redrawn for a 16px favicon, readable in one color and reversed on the flipped band.
- One to three constants are named and held on every page; the mark never changes; covering the logo still identifies the site.
- A refresh keeps at least one recognized element, and the owner's existing mark is used as supplied.
- The brand color and the error color cannot be confused, and the hand-off flags any market where color meanings need checking.
- Nothing in the identity is invented proof: no made-up customers, awards or numbers.
