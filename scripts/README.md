# Scripts

Two small checkers for the color rules in [foundations/color.md](../foundations/color.md) and [foundations/accessibility.md](../foundations/accessibility.md): contrast is calculated, not judged by eye. Both need Python 3.8 or later and nothing else: no packages, no build. Run them from the skill folder or give the full path.

## contrast.py

Measures WCAG 2 contrast. Text needs 4.5:1; large text and the parts of a control a person must see to use it need 3:1.

Check pairs of colors, foreground first:

```sh
python3 scripts/contrast.py "oklch(0.52 0.02 60)" "oklch(0.94 0.012 75)"
python3 scripts/contrast.py "#767676" white "hsl(212 56% 16%)" "rgb(250 248 245)"
```

It reads hex (with or without alpha), `rgb()`, `hsl()`, `oklch()`, `oklab()`, `white`, `black`, and the bare `H S% L%` triplets of older shadcn themes. `oklch()` values outside the sRGB gamut are mapped the way browsers do, by reducing chroma. A translucent foreground is painted over its background before measuring, so `oklch(0.2 0.02 60 / 10%)` is measured as the hairline it renders as.

Check a whole theme from the project's stylesheet:

```sh
python3 scripts/contrast.py --css src/app.css
python3 scripts/contrast.py --css src/app.css --theme dark
```

It reads the semantic tokens from `:root` and `@theme` (and, with `--theme dark`, from a `.dark`, `[data-theme="dark"]` or `prefers-color-scheme: dark` block layered on top), follows `var()` references and `--color-*` aliases, and checks the pairs Designer uses:

- `foreground`, `foreground/78` (body), `muted-foreground` and `muted-foreground/80` (metadata, 3:1) on `background`; body and supporting text on `muted` and `card`
- `card-foreground` on `card`, `popover-foreground` on `popover`, `secondary-foreground` on `secondary`, `accent-foreground` on `accent`
- `primary-foreground` on `primary`, and `primary` on `background` and `card` as a link color
- `destructive` as error text, `destructive-foreground` on `destructive`
- the flipped band: `background` and `background/70` on `foreground`
- `ring`, `input` and `border-strong` at 3:1; `border` is reported at 3:1 as advisory only, because a hairline divider is decorative

A pair whose tokens the project does not define is skipped. The exit status is 1 when any required pair fails, so it can run in a check script. A failure is fixed at the token, not in the block.

## palette.py

Proposes a full set of Designer tokens for a brand hue, in `oklch()`, with every lightness solved for contrast and the result checked by `contrast.py`:

```sh
python3 scripts/palette.py 50 --neutral-hue 70
python3 scripts/palette.py 250 --chroma 0.12 --dark
python3 scripts/palette.py 125 --chroma 0.2 --primary-l 0.88
```

| Option | Meaning | Default |
|---|---|---|
| `HUE` | brand hue in OKLCH degrees: ~30 red, ~50 terracotta, ~85 amber, ~125 lime, ~150 green, ~195 teal, ~250 blue, ~290 violet | required |
| `--chroma` | brand chroma, 0.05 dusty to 0.25 vivid | 0.15 |
| `--neutral-hue` | the hue the neutrals lean toward; ~60–80 reads warm, ~230–260 cool | the brand hue |
| `--neutral-chroma` | how far they lean; 0 is flat gray | 0.008 |
| `--primary-l` | pin the primary's lightness for a pale brand color; it then gets dark text, and the report says links should use `text-foreground` with an underline | solved |
| `--dark` | values for a site designed dark, written into `:root` with `color-scheme: dark` (see [dark-templates.md](../foundations/dark-templates.md)) | light |

It prints a `:root` block: a tinted `background` (never pure white or black), a lighter `card`, a toasted `muted`, `foreground`, a `muted-foreground` solved on `muted` (the hardest surface it sits on), `primary` dark or light enough to work as a link and to carry its own label, `destructive`, `border` as ink at low alpha, and `input` / `border-strong` at the lowest alpha that reaches 3:1. `secondary`, `accent` and `popover` point at existing values.

It is a starting point that passes, not a design. The brief still chooses the brand color, how warm the neutrals lean and how large the surface steps are; tune by eye afterwards and run `contrast.py --css` again. The project's `@theme inline` mapping (`--color-background: var(--background)` and so on) is assumed to exist already.
