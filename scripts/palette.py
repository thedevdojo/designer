#!/usr/bin/env python3
"""Propose Designer's semantic color tokens for a brand hue, solved for contrast. Python 3, standard library only.

Usage:
  python3 scripts/palette.py HUE [--chroma C] [--neutral-hue H] [--neutral-chroma C] [--primary-l L] [--dark]

  HUE               the brand hue in OKLCH degrees (0-360): ~30 red, ~50 terracotta, ~85 amber,
                    ~125 lime, ~150 green, ~195 teal, ~250 blue, ~290 violet
  --chroma C        brand chroma, default 0.15 (0.05 dusty ... 0.25 vivid; out-of-gamut values are mapped)
  --neutral-hue H   hue the neutrals lean toward, default the brand hue. Pick it on purpose:
                    ~60-80 reads warm, ~230-260 reads cool
  --neutral-chroma  how far the neutrals lean, default 0.008 (0 is flat gray, 0.02 is clearly tinted)
  --primary-l L     pin the primary's lightness (e.g. 0.85 for a pale lime brand) instead of solving it.
                    A pale primary gets dark text on it and fails as a link color; the report says so.
  --dark            values for a site designed dark: one theme, written into :root (see
                    foundations/dark-templates.md), not a .dark block

Prints a :root block of oklch() values to paste into the project's stylesheet, then checks it with
the same pairs as `contrast.py --css`. It is a starting point that passes, not a finished palette:
the design still decides the brand color, how warm the neutrals lean and how big the surface steps are.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from contrast import check_env, over, parse, ratio  # noqa: E402

MARGIN = 0.15  # solve a little above each threshold so rounding never tips a pair under it


def color(L, C, H, a=1.0):
    return parse(fmt(L, C, H, a))


def fmt(L, C, H, a=1.0):
    s = f"oklch({L:.3f} {C:.3f} {H % 360:.1f}"
    return s + (f" / {round(a * 100)}%)" if a < 1 else ")")


def solve_l(C, H, against, target, darker):
    """Lightness closest to `against` that still reaches `target` contrast with it."""
    lo, hi = (0.0, 1.0)
    for _ in range(40):
        mid = (lo + hi) / 2
        ok = ratio(color(mid, C, H), against) >= target
        if darker:   # contrast rises as L falls: find the highest L that passes
            lo, hi = (mid, hi) if ok else (lo, mid)
        else:        # contrast rises as L rises: find the lowest L that passes
            lo, hi = (lo, mid) if ok else (mid, hi)
    return round(lo if darker else hi, 3) + (-0.001 if darker else 0.001)


def solve_alpha(ink, surface, target):
    """Lowest alpha of `ink` over `surface` that reaches `target`."""
    lo, hi = 0.0, 1.0
    for _ in range(30):
        mid = (lo + hi) / 2
        lo, hi = (lo, mid) if ratio(ink[:3] + (mid,), surface) >= target else (mid, hi)
    return min(1.0, round(hi + 0.01, 2))


def build(hue, chroma, nh, nc, primary_l, dark):
    t = {}
    if not dark:
        bg, card, muted, fg = (0.975, nc, nh), (0.993, nc * 0.5, nh), (0.94, nc * 1.4, nh), (0.21, min(nc * 2.5, 0.03), nh)
    else:
        bg, card, muted, fg = (0.17, nc * 1.2, nh), (0.21, nc * 1.2, nh), (0.25, nc * 1.2, nh), (0.95, nc * 0.8, nh)
    t["--background"], t["--card"], t["--muted"], t["--foreground"] = fmt(*bg), fmt(*card), fmt(*muted), fmt(*fg)
    for k in ("popover",):
        t[f"--{k}"] = "var(--card)"
    for k in ("secondary", "accent"):
        t[f"--{k}"] = "var(--muted)"
    for k in ("card", "popover", "secondary", "accent"):
        t[f"--{k}-foreground"] = "var(--foreground)"
    c_bg, c_muted = parse(t["--background"]), parse(t["--muted"])

    # muted-foreground: solved on bg-muted, the hardest surface it sits on
    mf_c = min(nc * 2.5, 0.03)
    t["--muted-foreground"] = fmt(solve_l(mf_c, nh, c_muted, 4.5 + MARGIN, darker=not dark), mf_c, nh)

    # primary: a link color on background and card, and a fill that carries its own label.
    # Solved against every one of those, keeping the most extreme lightness.
    light_label, dark_label = (0.985, nc * 0.5, nh), (0.2, min(chroma * 0.3, 0.04), hue)
    label = color(*(dark_label if dark else light_label))
    c_card = parse(t["--card"])
    pick = max if dark else min

    def solve_all(c, h):
        return pick(solve_l(c, h, ref, 4.5 + MARGIN, darker=not dark) for ref in (c_bg, c_card, label))

    pl = primary_l if primary_l is not None else solve_all(chroma, hue)
    t["--primary"] = fmt(pl, chroma, hue)
    c_primary = parse(t["--primary"])
    t["--primary-foreground"] = fmt(*max((light_label, dark_label), key=lambda c: ratio(color(*c), c_primary)))

    # destructive: an error red that reads as text on background and card, and carries a label
    t["--destructive"] = fmt(solve_all(0.19, 27), 0.19, 27)
    t["--destructive-foreground"] = fmt(*max((light_label, (0.2, 0.04, 27)),
                                             key=lambda c: ratio(color(*c), parse(t["--destructive"]))))

    # lines: ink at low alpha, so one value sits right over background, card and photographs
    ink = color(*fg)
    t["--border"] = fmt(*fg, a=0.10 if not dark else 0.12)
    a_input = solve_alpha(ink, over(c_bg, c_bg), 3.0 + 0.05)
    t["--input"] = fmt(*fg, a=a_input)
    t["--border-strong"] = "var(--input)"

    # ring: the brand if it shows at 3:1 on background and card, else foreground
    ok = all(ratio(c_primary, parse(t[s])) >= 3.0 for s in ("--background", "--card"))
    t["--ring"] = "var(--primary)" if ok else "var(--foreground)"
    return t


def main(a):
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
        return 0

    def opt(name, default):
        return float(a[a.index(name) + 1]) if name in a else default

    hue = float(a[0]) % 360
    chroma = opt("--chroma", 0.15)
    nh = opt("--neutral-hue", hue)
    nc = opt("--neutral-chroma", 0.008)
    pl = opt("--primary-l", None)
    dark = "--dark" in a
    t = build(hue, chroma, nh, nc, pl, dark)

    kind = "dark site" if dark else "light site"
    print(f"/* Designer tokens, {kind}: brand hue {hue:g}, chroma {chroma:g}; neutrals lean to {nh:g} at {nc:g}."
          f"\n   Generated by scripts/palette.py, then checked below. Paste into :root and tune by eye. */")
    if dark:
        print(":root {\n  color-scheme: dark;")
    else:
        print(":root {")
    for k, v in t.items():
        print(f"  {k}: {v};")
    print("}\n")
    fails = check_env(t, "/* contrast check of the values above */")
    if pl is not None and ratio(parse(t["--primary"]), parse(t["--background"])) < 4.5:
        print("primary is pinned too pale to be a link color: links take text-foreground with an underline instead.")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
