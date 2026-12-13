# Shape and depth

Corners and elevation are the two quiet signatures of a site. Each gets one language for the whole page: a single family of radii that scales with element size, and a single depth recipe: flat, a hairline plus one soft shadow, or, where the direction calls for it, a hard offset shadow used everywhere.

**Reach for this when:** rounding a card, button, input, image or product window, nesting one rounded thing inside another, deciding whether something needs a shadow, a dropdown or popover needs to float, corners look bulbous on a phone, a page has three kinds of shadow and nobody chose any of them

## The thinking

Nobody reads a corner radius, but everyone senses when a page has four of them. Shape and depth work the way a typeface does: a consistent set of decisions, repeated until they become the site's character. Sharp corners with flat hairlines feel technical and editorial. Generous corners with a soft shadow feel friendly and consumer. Either is fine. A mixture feels like parts from different kits.

Both are also physical claims. A radius says how this object was cut, so an object inside another should look cut by the same tool. A shadow says this object sits above that one, so it has to agree with everything else the page says about light: where it comes from, how soft it is, and which surfaces are closer.

## One radius language

Choose a family in the brief and let element size pick the step inside it.

| Element | Sharp family | Soft family | Round family |
|---|---|---|---|
| Chips, inputs, small buttons | 2–4px | 6–8px | 10–12px or pill |
| Cards, panels | 4–6px | 12–16px | 20–24px |
| Hero window, stage, large media | 6–8px | 16–20px | 28–32px |

- Radius grows with the element, though more slowly. A 600px window at the button's radius looks square, and a button at the window's radius becomes a pill.
- `rounded-full` is for things that are circles or capsules by nature: avatars, status dots, toggles, small badges. Pill buttons, pill cards and pill inputs all at once is a red flag.
- Large images and product windows scale their radius with the viewport: `rounded-[min(1vw,12px)]` reaches its intended 12px at desktop width and eases off as the screen narrows. A fixed desktop radius on an image that is 340px wide on a phone looks inflated.
- Where the project defines radius tokens in `@theme` (`--radius-card`, `--radius-panel`, `--radius-stage`, for example), blocks use those and do not introduce a fourth value.

## Nesting

When a rounded element sits close inside another, the two curves should share a center. The inner radius is the outer radius minus the gap between them:

```html
<div class="rounded-(--r) border border-border bg-card p-(--p) [--p:--spacing(2)] [--r:var(--radius-panel)]">
    <img class="rounded-[calc(var(--r)-var(--p))]" src="/images/dashboard.png" alt="The dashboard's weekly overview" width="1200" height="750">
</div>
```

Holding the relationship in variables means a later change to the padding or the outer radius cannot break it.

- The rule matters when the gap is smaller than the outer radius: a media frame, a button inside a pill-shaped nav, an input with an inset button, a segmented control. With 8px of padding inside a 20px corner, a matching 20px inner corner looks pinched, and the computed 12px looks right.
- When the subtraction reaches zero or below, the inner element is square, or takes 2px to soften it. Forcing a larger radius there is the mistake.
- A border between the two counts as gap: the inner radius is the outer radius minus the padding minus the border width. Past roughly 24px of gap the relationship no longer shows.
- Once the gap is generous, `p-8` inside a card for instance, the eye no longer relates the two curves, and the inner element takes its normal step from the scale.

## One depth recipe

A page is either flat, with hairlines only, or it uses a hairline plus one soft layered shadow. A layered shadow has two parts: a tight contact layer (1–2px offset, low blur, around 5% alpha) and a wide ambient layer (12–32px blur, negative spread, 10–18% alpha), both tinted toward the foreground instead of pure black. It is defined once in `@theme` as `--shadow-card` or `--shadow-float` and used by name.

- Two elevations at most: resting, which is often no shadow at all, and floating, for the dropdown, the hero window or a toast. Each new shadow size is a new claim about height, and a marketing page has little to say on the subject. (An app screen with real stacking may name a third; see [app-screens](../standards/app-screens.md).)
- Light comes from above: shadows fall downward, never upward or evenly all round, and small controls get tight shadows while large surfaces get wide ones. A big blurry shadow under a small button looks like a smudge.
- Worked values, to tune and then name. The pattern that looks smooth is several thin layers where offset and blur double and alpha stays low:

```css
--shadow-card: 0 0 0 1px color-mix(in oklab, var(--foreground) 6%, transparent),
               0 1px 2px -1px color-mix(in oklab, var(--foreground) 6%, transparent),
               0 2px 4px 0 color-mix(in oklab, var(--foreground) 4%, transparent);
--shadow-float: 0 0 0 1px color-mix(in oklab, var(--foreground) 6%, transparent),
                0 1px 1px -0.5px color-mix(in oklab, var(--foreground) 6%, transparent),
                0 3px 3px -1.5px color-mix(in oklab, var(--foreground) 6%, transparent),
                0 6px 6px -3px color-mix(in oklab, var(--foreground) 6%, transparent),
                0 12px 12px -6px color-mix(in oklab, var(--foreground) 6%, transparent),
                0 24px 24px -12px color-mix(in oklab, var(--foreground) 6%, transparent);
```

  The first layer is the edge, written inside the shadow, so edge and shadow are one declaration and cannot double. An element using it carries no separate visible border; give it `border border-transparent` so it still has an edge under forced colors, where shadows are removed.
- A hard offset shadow (no blur, a solid color, a few pixels down and across) is a legitimate recipe for a design in that language. It is then the only recipe: every raised thing on the page uses it at one offset, and pressing moves the element into its shadow.
- The edge beside a shadow is translucent. `border-border` is ink at low alpha, so it blends into the shadow beneath it; an opaque gray border next to a shadow leaves a muddy double edge. `ring-1 ring-border` gives the same edge without affecting layout.
- Something that casts a shadow is lighter than the surface it floats over: `bg-card` above `bg-background`. A shadowed `bg-muted` card on a lighter background contradicts itself, because a nearer surface catches more light. `bg-muted` is the fill for wells and inset areas, which carry no outer shadow.
- Heavy defaults such as `shadow-2xl` on cards, colored glows and frosted glass on anything other than the nav stay out unless the brief asks for them. So does a thick colored stripe down one side of a rounded card, which is one of the most recognized generated patterns. (A left rule on an unboxed quote or a current nav row is a different thing and fine.)
- One container recipe stamped on six different kinds of thing reads as a kit, and so does the pill shape on things that are not controls or tags. Finishing techniques a direction may add (lit edges, gradient borders, cut corners) are in [decoration.md](decoration.md), each behind its gate.
- On a dark background a soft shadow no longer reads, and elevation comes from lighter fills and a bright edge. `dark-templates.md` covers that recipe.

## In the project

- Shadow and radius values are real values, so they belong in the stylesheet as tokens. A block uses `shadow-card`, not `shadow-[0_12px_32px_rgba(…)]`, which also carries a color literal.
- A list's cards all get the same radius and the same shadow. Nothing is styled by position (a larger radius on the first card, say), because rows get reordered and deleted.
- An image slot can receive any picture. Round the frame, give it `overflow-hidden` and a hairline, and the corners survive an image with a white background or an unexpected aspect ratio.
- Hover elevation is a transition and belongs to `motion.md`. What this file asks is that the hovered state stay within the same recipe: the floating shadow, not a third one.
- The focus ring's own small radius is set globally in the stylesheet; individual elements leave it alone.

## Check

- Listing the distinct `rounded-*` values on the page gives one family of three or four steps, and every `rounded-full` is on a naturally round object. `grep -rhoE "rounded(-[a-z]+)*-(\[[^]]+\]|[0-9a-z]+)|border-radius:[^;]+" <src> | sort | uniq -c` shows them; a value outside the direction's scale, or more than five distinct ones, is drift.
- Wherever a rounded element sits within about 12px of a rounded parent, the inner radius is visibly smaller and the curves look parallel.
- The page uses at most two shadow values, both defined once as tokens in the stylesheet, or none.
- No shadowed element has an opaque gray border or a visible ring-plus-border double edge, and none is darker than the surface beneath it.
- Shadows fall downward and scale with the element; no card carries a thick colored side stripe.
- At 390px, large images and windows have visibly tighter corners than at 1440.
- A dropdown, a card and the hero window look like products of one light source.
