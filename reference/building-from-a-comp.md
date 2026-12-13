# Building from a comp

What to do when a mockup, a screenshot or a concept picture exists and the job is to build it. A lookup for that case; who wins when a comp and a standard disagree is in [when-a-request-disagrees](../principles/when-a-request-disagrees.md).

## What a comp is

A comp supplied by the person is the specification. The goal is "visually faithful", not "inspired by". Nothing appears that the comp does not show, and nothing it shows is quietly dropped.

A concept picture made by an image generator is different: it is a target for the first screen's composition, never an asset to embed, and its details are not instructions. Generators hand back tracked small-caps labels, violet gradients, glass and fake browser windows by habit. "The picture had it" is never a reason. Take its composition, not its compliance.

A picture of one section from another site, used for its composition alone, is a third thing, with its own rules in [section-references](section-references.md).

Either way, the accessibility floors still hold ([accessibility](../foundations/accessibility.md)). Where a comp's color pair fails contrast, build the nearest passing value and say so.

## Read it before coding

Write down, from the picture:

- **Text**: the exact visible words, and how each heading wraps (how many lines, where they break).
- **Type**: the relationships, not only the sizes. How much larger the headline is than the body, weights, tracking, serif against sans.
- **Space**: headline to line, text to buttons, between cards, block padding, gutters, card padding, picture to text. As proportions of the frame.
- **Buttons**: size, shape, radius, filled against outlined, icons, which one leads.
- **Color**: ground, panels, accent, text tiers, how borders and shadows are done.
- **Shape**: the radius logic, the grid, the order and density of sections, the repeated motifs.

## Decide how each region is made

One line per region of the comp:

- **Code**, for what a page draws: rules, type, geometry, anything that reflows or reacts.
- **A picture**, for what the world paints: cloth, grain, paper, photography, painted or sculpted surfaces.
- **Neither**, for something the picture invented and the copy does not support. Cut it now.

A CSS gradient is not a texture. Writing "code" against a woven or photographed surface is how an ambitious concept becomes a flat page with the same section order. A region does not change medium silently halfway through the build.

## The usual drift

Resist each of these:

- Generous spacing squeezed tight.
- Strong type flattened into a default scale.
- A distinctive section swapped for a standard row.
- A careful palette replaced by stock values.
- Nested boxes brought back where the comp had none.
- Sections added that the comp never showed.

Where the comp leaves something unclear, resolve it in this order: keep its visible design language, then its layout and spacing logic, then its component family, then its mood. Only after that pick the most buildable faithful version.

A comp in several pictures is one site. Picture two shares picture one's type scale, spacing, buttons, icons and image treatment; no section drifts into a different website.

## Compare by measuring

A builder reliably believes its recreation matches when it does not. Capture the build at exactly the comp's size, put the two side by side, and answer in writing:

- **Mass**: is the weight in the same places, at the same sizes?
- **Interval**: are the gaps the same proportion of the height?
- **Entry**: does the eye land on the same element first?
- **Type, material, ground**: the same faces and line counts, the same surface treatment, the same background.

Fix the largest difference first, or state why the build is right to differ.

## Check

- Side by side at the same width, headings have the same line counts and sections the same proportions as the comp.
- The eye lands on the same element first in both.
- No section, label or decoration exists in the build that the comp did not show, and nothing the comp showed is missing without a stated reason.
- Every surface the comp rendered as a material is a picture or a real texture in the build, not a flat gradient.
- Any departure made for contrast, targets or reflow is listed.
