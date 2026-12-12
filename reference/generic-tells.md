# Generic tells

The marks that make a page read as generated or assembled from a kit, each paired with the fix and the file that owns it. Run it against your own render before calling work done, and use it when reviewing someone else's. The one thing to get right: a line here is a symptom to look for, not a rule of its own; the fix always comes from the owning file, in the design's own tokens.

**Reach for this when:** finishing any page or block, a page looks fine but forgettable, a reviewer says it "looks like AI" or "looks like a template", reviewing a page you did not build, before running the [pre-ship pass](pre-ship.md)

## The thinking

Visitors recognize a generated page before they read it. The tells are not mistakes in the usual sense: each is the path of least resistance, a default left standing where a decision belonged. One of them is forgivable. Five together are what "generic" means.

So most fixes here are not additions. They are a choice made on purpose where a default was sitting: a hue from the brief, content from the product's own world, a composition picked for the content instead of the first one that came to mind. Read each line as "what you'd see → what to do", then open the linked file for the recipe and its values. When a finished design has already chosen one of these on purpose, it keeps its choice ([when a request disagrees](../principles/when-a-request-disagrees.md)); mention the tension in your report.

## Check these first

- **"Acme", round numbers, "Item 1", lorem-shaped sentences, screens with almost nothing in them.** It reads as a UI kit → data from the product's own world: real-looking names, units, amounts, dates and IDs, status words from the trade, one small artifact (a receipt line, a log entry, a snippet) where a section allows one. All of it example data, never a claim. ([stand-in content](stand-in-content.md))
- **Fewer than five details that could only belong to this product.** → add them before anything else; a screenshot that could pass for any startup is unfinished. ([stand-in content](stand-in-content.md))
- **A neutral gray scale with an indigo or violet button, maybe a purple-blue gradient hero.** → neutrals tinted warm or cool on purpose, a brand hue chosen from the brief, no gradients unless the brief names one. ([color](../foundations/color.md))
- **One three-equal-cards row, and then another, and then another.** → decide the feature blocks together: bento, split, offset grid, list or even grid, no two neighbors alike, the even three-up at most once. ([feature sections](../standards/feature-sections.md), [rhythm and variety](../principles/rhythm-and-variety.md))
- **A rounded tinted tile holding an icon on every feature card.** → icons from one outline family in a neutral tier, beside the text with nothing behind them, or no icons at all. ([iconography](../foundations/iconography.md), [feature sections](../standards/feature-sections.md))
- **Cards inside cards.** → inside a card, go back down the ladder: space, a hairline, a well. ([surfaces](../foundations/surfaces.md))
- **Every block opener centered, one after another.** → mix centered, left and split; left-aligned openers start on the page's content edge. ([section openers](../standards/section-openers.md), [layout](../foundations/layout.md))
- **The eyebrow as a pill chip with a sparkle glyph, or small uppercase letters in a proportional sans.** → one eyebrow recipe for the page: mono with wide tracking, or sentence case in `text-muted-foreground`, plain text with no box. ([type](../foundations/type.md), [section openers](../standards/section-openers.md))
- **A full-sentence headline at display size, wrapping into a wall.** → the headline carries its own `ch` measure and `text-balance`, eight words or fewer landing on one to three lines; the rest moves to the lede. ([section openers](../standards/section-openers.md))
- **The same font everywhere, picked by reflex.** → a display face with an opinion and a text face that disappears; Inter in every token only for a brief that asks to be quiet. ([typefaces](typefaces.md), [type](../foundations/type.md))
- **Hype copy: "Supercharge", "seamless", "revolutionary", "unlock".** → cut the modifier and say the specific thing: what it does, for whom, how fast, how much. ([microcopy](../standards/microcopy.md))
- **"Get started" and "Learn more" on every button.** → each button names its outcome as a verb and a noun, each link its destination, one name per action across the site. ([microcopy](../standards/microcopy.md), [actions](../standards/actions.md))
- **Testimonials from "Sarah J., CEO" with five stars, a strip of famous logos, "Trusted by 10,000+ teams".** → never invent proof. A template gets stand-in people with names that fit any face and wordmarks set as text; a real business gets only what it supplied. ([social proof](../standards/social-proof.md), [stand-in content](stand-in-content.md))
- **Emoji used as icons.** → one SVG icon family, sized to the text beside it. ([iconography](../foundations/iconography.md))
- **A hero copy column beside a stretch of dead space, or a shrunken screenshot of the whole app.** → a fragment of the product drawn in markup, with plausible data, legible at 390px. ([imagery](../foundations/imagery.md))
- **A competitor's logo could be swapped in and nobody would notice.** → name the design's one signature element and spend boldly there; everywhere else stays quiet. ([restraint](../principles/restraint.md))

## Hierarchy

- **Everything the same size and weight; three things compete for first look.** → one thing leads per view; emphasize by quieting the neighbors. ([hierarchy](../principles/hierarchy.md))
- **Size steps too small to read as a decision (15px next to 16px).** → a clear jump, or switch to a color tier instead of a size. ([type](../foundations/type.md))
- **Hierarchy by size alone: a huge title and tiny gray metadata.** → color tier first, then size, weight last; three weights at most on the page. ([hierarchy](../principles/hierarchy.md), [type](../foundations/type.md))
- **Thin weights used to de-emphasize.** → a quieter tier (`text-muted-foreground`) at a normal weight. ([color](../foundations/color.md))
- **Two or three filled buttons in one view; a red filled Delete beside Save.** → one filled button per view; destructive actions start as secondaries and fill only in their confirmation. ([actions](../standards/actions.md))
- **Every plan, or every feature, highlighted.** → one recommended plan, same surface and padding as its neighbors; at most one accented badge per view. ([pricing](../standards/pricing.md), [labels](../standards/labels.md))
- **"Label: value" pairs where every datum weighs the same.** → decide which half the reader scans for, make it dark, make the other quiet; values outrank their labels. ([data display](../standards/data-display.md))
- **A heading that is part foreground, part accent.** → headings are one color; the accent goes to something that occurs once. ([color](../foundations/color.md))
- **Bold, italic, underline and color on one phrase.** → one cue for emphasis.
- **Headings colored or underlined like links when they are not links.** → `text-foreground`; underline means link. ([color](../foundations/color.md), [accessibility](../foundations/accessibility.md))

## Space and layout

- **Arbitrary gaps (13px here, 22px there) and the same gap at every level.** → spacing from Tailwind's steps, smaller inside a group than between groups, fixed opener gaps used in every block. ([hierarchy](../principles/hierarchy.md), [section openers](../standards/section-openers.md), [one page, one system](../principles/one-page-one-system.md))
- **Text crammed against the edge of a bordered or filled box.** → padding that matches the box's size, `p-3` at the smallest and `p-4`–`p-6` for cards; badges keep visible side padding. ([surfaces](../foundations/surfaces.md), [labels](../standards/labels.md))
- **Paragraphs stretched across 1200px.** → 65ch at most for body, a `ch` measure on every heading and lede. ([type](../foundations/type.md), [section openers](../standards/section-openers.md))
- **Left-aligned content stranded inside a narrow centered wrapper.** → content on the container edge, width capped on the text itself. ([layout](../foundations/layout.md))
- **A component with three alignments: centered title, left avatar, right photo.** → one alignment per component, one left edge running down the page. ([layout](../foundations/layout.md), [one page, one system](../principles/one-page-one-system.md))
- **"$20" and "/month" centered against each other.** → smaller, quieter unit on the figure's baseline (`items-baseline`). ([data display](../standards/data-display.md), [pricing](../standards/pricing.md))
- **An edge that almost lines up with the column above.** → snap it to the shared column, or break away clearly; interior edges of stacked blocks share a column definition. ([layout](../foundations/layout.md))
- **Every grid cell filled, no open space anywhere.** → leave room on purpose; pace dense blocks with airy ones. ([rhythm and variety](../principles/rhythm-and-variety.md))
- **Columns stretched to equal heights, contents vertically centered.** → rows align to the top; actions in a row of cards share a bottom line. ([feature sections](../standards/feature-sections.md), [designed for data](../principles/designed-for-data.md))
- **Images at their native ratios, so a row is ragged.** → fixed-ratio frames with `object-cover`, one height per grid. ([imagery](../foundations/imagery.md))

## Type

- **Many sizes in one card, many weights on one page.** → a few sizes from one scale, two families plus a mono at most, three weights. ([type](../foundations/type.md))
- **Two near-identical faces paired.** → one face, or a pairing with real contrast. ([typefaces](typefaces.md))
- **Display leading and tracking on body text, or body settings on a hero.** → headings tight (negative tracking, short leading), body loose (1.6–1.7, no tracking). ([type](../foundations/type.md))
- **Headings at 700 weight on a sans display face.** → 500 or 600; size is already doing the emphasis. ([type](../foundations/type.md))
- **Sentences or buttons in all caps; caps at default tracking.** → sentence case; capitals only on short mono labels, tracked wide. ([type](../foundations/type.md), [microcopy](../standards/microcopy.md))
- **Justified text with rivers.** → flush left.
- **A lone word on the last line of a heading.** → `text-balance` on headings, `text-pretty` on paragraphs, never a manual `<br>`. ([type](../foundations/type.md))
- **Proportional figures in a stat row or table column.** → `tabular-nums`, numeric columns right-aligned. ([data display](../standards/data-display.md))
- **Straight quotes, hyphens as dashes, three dots, exclamation marks.** → curly quotes, real dashes, the ellipsis character, no exclamation marks. ([microcopy](../standards/microcopy.md))
- **Faux bold or italic because the weight was never loaded.** → load the real cuts, confirm the rendered family in the browser. ([type](../foundations/type.md))

## Color

- **Pure white page, pure black text.** → a tinted background and an off-black foreground of the same temperature. ([color](../foundations/color.md))
- **The accent on chips, icons, links, buttons and headings at once.** → three accent elements per viewport; the rest take a neutral tier or `bg-primary/10`. ([color](../foundations/color.md))
- **Light gray text "for a sleek look".** → the text tiers: body at `text-foreground/78`, support at `text-muted-foreground`, checked on every surface it sits on. ([color](../foundations/color.md), [accessibility](../foundations/accessibility.md))
- **Gray or translucent-white text on a colored panel.** → a step of the panel's own hue, checked; on a flipped band, its own tiers (`text-background`, `/70`). ([accessibility](../foundations/accessibility.md), [color](../foundations/color.md))
- **White text on a bright status pill.** → neutral pill with the color on a dot, and the state in words. ([labels](../standards/labels.md))
- **A hex value, `text-white` or a palette utility in a block.** → token utilities with opacity modifiers; a missing color becomes a named variable. ([color](../foundations/color.md))
- **The brand color reused for errors and success.** → status colors are tokens of their own (`destructive`, and `success`, `warning`, `info` where defined). ([color](../foundations/color.md))
- **Every title in a list of links colored like a link.** → titles in `text-foreground`, metadata quieter, color or underline on hover.
- **Two saturated hues of similar lightness side by side, vibrating at the edge.** → separate them in lightness, or put a neutral between them.
- **Dark mode made by inverting the light values.** → a dark design is its own set of token values: surfaces rise by getting lighter, text tiers re-checked. ([dark templates](../foundations/dark-templates.md))
- **A translucent white highlight edge around a colored button.** → a primary's border, if any, is its fill color. ([actions](../standards/actions.md))

## Depth and edges

- **A default shadow on every card and button; `shadow-2xl`; colored glows.** → one depth recipe, a hairline plus one soft layered shadow or flat, two elevations at most. ([shape and depth](../foundations/shape-and-depth.md))
- **Pure black shadows at high opacity.** → shadows tinted toward the foreground, defined once as tokens. ([shape and depth](../foundations/shape-and-depth.md))
- **Borders around everything.** → space first, a hairline only where peers blur together. ([surfaces](../foundations/surfaces.md), [restraint](../principles/restraint.md))
- **An opaque gray border next to a shadow, leaving a muddy double edge.** → `border-border`, ink at low alpha. ([shape and depth](../foundations/shape-and-depth.md))
- **Square, rounded and pill corners mixed; pill primary beside a rounded secondary.** → one radius family, scaled with element size. ([shape and depth](../foundations/shape-and-depth.md))
- **A thick accent bar bent around a rounded corner.** → square that side, drop the radius, or use a tinted fill. ([shape and depth](../foundations/shape-and-depth.md))
- **Frosted glass on cards and panels.** → glass is the scrolled header's alone; everything else is a solid surface. ([shape and depth](../foundations/shape-and-depth.md), [site header](../standards/site-header.md))
- **A table framed in a card with a rule around every cell.** → horizontal hairlines only, straight on the block's background. ([data display](../standards/data-display.md))
- **A colored border around a photo.** → an inset outline in a token color, barely there. ([imagery](../foundations/imagery.md), [people](../standards/people.md))
- **Text set straight onto a busy photograph.** → a scrim, gradient or solid panel, checked at the worst spot. ([accessibility](../foundations/accessibility.md))

## Controls and states

- **A hover lift on stat tiles, testimonials and static cards.** → only things that can be clicked respond. ([interaction](../foundations/interaction.md))
- **Buttons that do nothing in a prototype.** → every visible control works, or is visibly marked as outside this build. ([interaction](../foundations/interaction.md))
- **A disabled submit with no reason given.** → if a control is disabled, the reason is visible beside it. ([accessibility](../foundations/accessibility.md), [actions](../standards/actions.md))
- **A blank "No items found."** → an empty state that points at the next action, in the product's own words. ([restraint](../principles/restraint.md))
- **"Oops! Something went wrong" with an OK button.** → what happened and how to fix it, and a button that names the fix. ([microcopy](../standards/microcopy.md))
- **Jokes or a mascot in an error about money, lost work or access.** → clarity first; nothing is playful about money, lost work, privacy or being blocked. ([restraint](../principles/restraint.md))
- **Pop-ups, auto-advancing banners or a splash on the way to the task.** → nothing delays the task or moves on its own for more than five seconds without a pause. ([restraint](../principles/restraint.md), [accessibility](../foundations/accessibility.md))
- **`transition-all` everywhere, every entrance on a different timing.** → name the property, take durations and easing from the timing table. ([interaction](../foundations/interaction.md), [motion](../foundations/motion.md))

## Forms

- **Two-column forms, labels beside their fields.** → one column, the label above its field. ([forms](../standards/forms.md))
- **A placeholder doing the label's job.** → a visible label; placeholders only in the two accepted cases, and the control still has a name. ([forms](../standards/forms.md))
- **Underline-only fields, or edges too faint to find.** → one field recipe, the same height and radius family as the buttons. ([forms](../standards/forms.md))
- **Every field full width.** → width follows the expected answer. ([forms](../standards/forms.md))
- **Errors shown in color only, or appearing somewhere new and pushing the layout.** → the message takes the help text's place and says what to fix. ([forms](../standards/forms.md))
- **A long form for a small benefit; pre-checked opt-ins; "No, I don't like saving money".** → ask only what the next step needs, nothing pre-checked, a plain decline. ([forms](../standards/forms.md))

## Access and the phone

- **Status, trend or chart series told apart by color only.** → a word, an icon, a shape or a lightness difference as well. ([accessibility](../foundations/accessibility.md))
- **Heading tags picked for their size, levels skipped.** → tags follow structure, size comes from classes. ([accessibility](../foundations/accessibility.md))
- **"Click here", ten "Learn more" links.** → link text names the destination. ([accessibility](../foundations/accessibility.md), [microcopy](../standards/microcopy.md))
- **No visible focus, or a focus ring that vanishes on a filled band.** → the one global `focus-visible` outline, checked on every surface. ([interaction](../foundations/interaction.md))
- **Small targets on a phone.** → 44px on the element's own box, 8px between neighbors. ([actions](../standards/actions.md))
- **The page scrolls sideways at 390px.** → exactly 390 wide; `min-w-0` on the flex or grid child holding the long thing. ([accessibility](../foundations/accessibility.md), [markup and utilities](../foundations/markup-and-utilities.md))
- **Desktop heading sizes on a phone, body shrunk to 14px.** → display type clamps down, body holds at 16px. ([layout](../foundations/layout.md), [type](../foundations/type.md))
- **An action or detail that only appears on hover.** → also on focus, and always visible on touch. ([accessibility](../foundations/accessibility.md))
- **Button pairs side by side and clipped on a phone.** → stacked, full width, primary first. ([actions](../standards/actions.md))
- **Best-case content only: one short name, one perfect photo.** → test with doubled and halved text, one more and one fewer item, a missing image. ([designed for data](../principles/designed-for-data.md))

## Character

- **Font, color, radius and copy pointing at different personalities.** → one temperament drives all four. ([one page, one system](../principles/one-page-one-system.md), [typefaces](typefaces.md))
- **A second and third flourish competing with the first.** → one signature element; everything else is clear and quiet. ([restraint](../principles/restraint.md))
- **A success line or 404 that any company could use unchanged.** → the neighbor test: it says what happens next, in this product's terms. ([restraint](../principles/restraint.md))
- **A gradient or flat block standing where a photograph belongs.** → with an image generator, generate it; without one, follow the source ladder. ([imagery](../foundations/imagery.md), [stand-in content](stand-in-content.md))
- **A busy, high-contrast background pattern.** → keep texture low in contrast, behind the content rather than competing with it.

## Check

- Five details on the page could not appear on another product's page, and none of them is invented proof.
- The brand hue and the neutrals' temperature can be traced to the brief, not to a default.
- No two neighboring blocks share a composition, and no feature icon sits in a tinted tile.
- Every eyebrow, button, card and opener on the page follows one recipe each.
- Every button names an outcome and no copy uses a hype word.
- Running down the sections above against the render finds nothing left to fix, or each remaining hit is a deliberate choice of the design, named in the report.
