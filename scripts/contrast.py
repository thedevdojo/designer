#!/usr/bin/env python3
"""WCAG 2 contrast checker for Designer projects. Python 3, standard library only.

Usage:
  python3 scripts/contrast.py FG BG [FG BG ...]
      Check color pairs. Accepts hex (#rgb, #rrggbb, with alpha), rgb(), hsl(), oklch(), oklab(),
      white/black, and the bare "H S% L%" triplets of older shadcn themes. A translucent
      foreground is composited over its background first, the way a browser paints it.
      e.g.  python3 scripts/contrast.py "oklch(0.21 0.02 260)" "oklch(0.985 0.004 260)"

  python3 scripts/contrast.py --css FILE [--theme light|dark]
      Read the semantic tokens (--background, --foreground, --card, --primary, --muted-foreground,
      --border, ...) from a stylesheet's :root and @theme blocks, or from a .dark /
      [data-theme="dark"] / prefers-color-scheme: dark block with --theme dark, and check the pairs
      Designer relies on. var() references and --color-* aliases are resolved.

Thresholds: text 4.5:1; large text (24px, or about 19px bold) and the parts of a control a person
must see to use it 3:1. Exit status is 1 when any required pair fails.
"""
import math
import re
import sys

# ---------------------------------------------------------------- parsing

NUM = r"[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?"


def _num(tok, pct_scale=1.0):
    """A CSS number or percentage; 'none' is 0. Percent maps 100% -> pct_scale."""
    tok = tok.strip().lower()
    if tok == "none":
        return 0.0
    if tok.endswith("%"):
        return float(tok[:-1]) / 100 * pct_scale
    return float(tok)


def _hue(tok):
    tok = tok.strip().lower()
    if tok == "none":
        return 0.0
    for unit, k in (("deg", 1), ("grad", 0.9), ("rad", 180 / math.pi), ("turn", 360)):
        if tok.endswith(unit):
            return float(tok[: -len(unit)]) * k
    return float(tok)


def _args(body):
    """Split a function body into channel tokens and an optional alpha (modern or legacy syntax)."""
    alpha = 1.0
    if "/" in body:
        body, a = body.split("/", 1)
        alpha = _num(a)
    parts = [p for p in re.split(r"[\s,]+", body.strip()) if p]
    if len(parts) == 4:  # legacy rgba(r, g, b, a)
        alpha = _num(parts.pop())
    if len(parts) != 3:
        raise ValueError
    return parts, max(0.0, min(1.0, alpha))


def parse(c):
    """Return (r, g, b, alpha) with sRGB channels 0-1, gamma-encoded and inside the sRGB gamut."""
    c = c.strip().rstrip(";").strip()
    low = c.lower()
    if low in ("white",):
        return (1.0, 1.0, 1.0, 1.0)
    if low in ("black",):
        return (0.0, 0.0, 0.0, 1.0)
    if low == "transparent":
        return (0.0, 0.0, 0.0, 0.0)
    m = re.fullmatch(r"#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})", low)
    if m:
        h = m.group(1)
        if len(h) in (3, 4):
            h = "".join(ch * 2 for ch in h)
        vals = [int(h[i:i + 2], 16) / 255 for i in range(0, len(h), 2)]
        return tuple(vals[:3]) + ((vals[3],) if len(vals) == 4 else (1.0,))
    m = re.fullmatch(r"(rgba?|hsla?|oklch|oklab)\((.*)\)", low, re.S)
    try:
        if m:
            fn, body = m.groups()
            parts, a = _args(body)
            if fn.startswith("rgb"):
                return tuple(_clamp(_num(p, 255) / 255) for p in parts) + (a,)
            if fn.startswith("hsl"):
                return _hsl(_hue(parts[0]), _num(parts[1], 100), _num(parts[2], 100)) + (a,)
            if fn == "oklch":
                return oklch_to_srgb(_num(parts[0]), _num(parts[1], 0.4), _hue(parts[2])) + (a,)
            if fn == "oklab":
                L, A, B = _num(parts[0]), _num(parts[1], 0.4), _num(parts[2], 0.4)
                return oklch_to_srgb(L, math.hypot(A, B), math.degrees(math.atan2(B, A))) + (a,)
        # older shadcn: bare "222.2 84% 4.9%" channel triplet meant for hsl()
        m = re.fullmatch(rf"({NUM})(?:deg)?\s+({NUM})%\s+({NUM})%(?:\s*/\s*({NUM}%?))?", low)
        if m:
            a = _num(m.group(4)) if m.group(4) else 1.0
            return _hsl(float(m.group(1)), float(m.group(2)), float(m.group(3))) + (a,)
    except (ValueError, IndexError):
        pass
    raise ValueError(f"can't parse color: {c!r}")


def _clamp(x):
    return max(0.0, min(1.0, x))


def _hsl(h, s, l):
    import colorsys
    return colorsys.hls_to_rgb((h % 360) / 360, _clamp(l / 100), _clamp(s / 100))


# ---------------------------------------------------------------- OKLCH -> sRGB with gamut mapping

def _oklab_to_linear(L, a, b):
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)


def _linear_to_oklab(r, g, b):
    l = 0.4122214708 * r + 0.5363015296 * g + 0.0514770996 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = (math.copysign(abs(v) ** (1 / 3), v) for v in (l, m, s))
    return (0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
            1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
            0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_)


def _encode(x):
    return 12.92 * x if abs(x) <= 0.0031308 else math.copysign(1.055 * abs(x) ** (1 / 2.4) - 0.055, x)


def _decode(x):
    return x / 12.92 if abs(x) <= 0.04045 else math.copysign(((abs(x) + 0.055) / 1.055) ** 2.4, x)


def _lab(L, C, H):
    return L, C * math.cos(math.radians(H)), C * math.sin(math.radians(H))


def _in_gamut(rgb, eps=1e-6):
    return all(-eps <= v <= 1 + eps for v in rgb)


def _srgb(L, C, H):
    return tuple(_encode(v) for v in _oklab_to_linear(*_lab(L, C, H)))


def _delta_eok(rgb1, lab2):
    lab1 = _linear_to_oklab(*(_decode(v) for v in rgb1))
    return math.dist(lab1, lab2)


def oklch_to_srgb(L, C, H):
    """CSS Color 4 gamut mapping: reduce chroma until clipping is within a just-noticeable difference."""
    if L >= 1:
        return (1.0, 1.0, 1.0)
    if L <= 0:
        return (0.0, 0.0, 0.0)
    C = max(0.0, C)
    rgb = _srgb(L, C, H)
    if _in_gamut(rgb):
        return tuple(_clamp(v) for v in rgb)
    JND, lo, hi, lo_in = 0.02, 0.0, C, True
    clipped = tuple(_clamp(v) for v in rgb)
    while hi - lo > 0.0001:
        mid = (lo + hi) / 2
        cur = _srgb(L, mid, H)
        if lo_in and _in_gamut(cur):
            lo = mid
            continue
        clipped = tuple(_clamp(v) for v in cur)
        e = _delta_eok(clipped, _lab(L, mid, H))
        if e < JND:
            if JND - e < 0.0001:
                return clipped
            lo_in = False
            lo = mid
        else:
            hi = mid
    return clipped


# ---------------------------------------------------------------- contrast

def over(fg, bg):
    """Composite a possibly translucent color over an opaque one, as the browser paints it."""
    a = fg[3]
    return tuple(a * f + (1 - a) * b for f, b in zip(fg[:3], bg[:3])) + (1.0,)


def lum(rgb):
    r, g, b = (_decode(v) for v in rgb[:3])
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(fg, bg):
    """Contrast of fg painted over bg. Accepts (r, g, b) or (r, g, b, a) tuples."""
    bg = tuple(bg) + (1.0,) if len(bg) == 3 else over(bg, (1.0, 1.0, 1.0, 1.0))
    fg = tuple(fg) + (1.0,) if len(fg) == 3 else over(fg, bg)
    x, y = sorted((lum(fg), lum(bg)), reverse=True)
    return (x + 0.05) / (y + 0.05)


def verdict(r, need):
    return "pass" if r >= need else "FAIL"


# ---------------------------------------------------------------- reading a stylesheet

def _blocks(css):
    """Yield (selector chain, declaration text) for every block, nested @layer/@media included."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    stack, buf, decls = [], "", {}
    for ch in css:
        if ch == "{":
            stack.append(buf.strip())
            decls.setdefault(tuple(stack), "")
            buf = ""
        elif ch == "}":
            if stack:
                decls[tuple(stack)] = decls.get(tuple(stack), "") + buf
                stack.pop()
            buf = ""
        elif ch == ";":
            if stack:
                decls[tuple(stack)] = decls.get(tuple(stack), "") + buf + ";"
            buf = ""
        else:
            buf += ch
    return decls.items()


def _is_dark(chain):
    s = " ".join(chain).lower()
    return bool(re.search(r"\.dark\b|theme\s*=\s*['\"]?dark|prefers-color-scheme\s*:\s*dark", s))


def _is_base(chain):
    s = " ".join(chain).lower()
    return (":root" in s or "@theme" in s or re.search(r"(^|[\s,])html\b", s)) and not _is_dark(chain)


def read_tokens(path, theme):
    env, dark = {}, {}
    for chain, body in _blocks(open(path, encoding="utf-8").read()):
        target = dark if _is_dark(chain) else env if _is_base(chain) else None
        if target is None:
            continue
        for name, val in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", body):
            target[name] = val.strip()
    if theme == "dark":
        if not dark:
            sys.exit("no .dark, [data-theme=\"dark\"] or prefers-color-scheme: dark block found")
        env.update(dark)
    return env


def resolve(val, env, depth=0):
    if depth > 20:
        raise ValueError(f"var() loop at {val!r}")

    def sub(m):
        name, fallback = m.group(1), m.group(2)
        if name in env:
            return resolve(env[name], env, depth + 1)
        if fallback is not None:
            return resolve(fallback, env, depth + 1)
        raise ValueError(f"undefined {name}")

    prev = None
    while prev != val:
        prev, val = val, re.sub(r"var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)", sub, val)
    return val.strip()


def token(env, name):
    """A role's color: --name, else Tailwind v4's --color-name. None when the project lacks it."""
    for key in (f"--{name}", f"--color-{name}"):
        if key in env:
            try:
                return parse(resolve(env[key], env))
            except ValueError:
                return None
    return None


# Pairs Designer relies on: (foreground role, alpha, surface role, need, label, required)
TEXT_PAIRS = [
    ("foreground", 1, "background", 4.5, "headings", True),
    ("foreground", .78, "background", 4.5, "body, text-foreground/78", True),
    ("muted-foreground", 1, "background", 4.5, "supporting copy", True),
    ("muted-foreground", .8, "background", 3.0, "metadata, text-muted-foreground/80", True),
    ("foreground", .78, "muted", 4.5, "body on the bg-muted band", True),
    ("muted-foreground", 1, "muted", 4.5, "supporting copy on bg-muted", True),
    ("card-foreground", 1, "card", 4.5, "card text", True),
    ("muted-foreground", 1, "card", 4.5, "supporting copy on a card", True),
    ("popover-foreground", 1, "popover", 4.5, "menu text", True),
    ("primary-foreground", 1, "primary", 4.5, "label on a primary button", True),
    ("primary", 1, "background", 4.5, "primary as link color", True),
    ("primary", 1, "card", 4.5, "primary as link color on a card", True),
    ("secondary-foreground", 1, "secondary", 4.5, "label on a secondary fill", True),
    ("accent-foreground", 1, "accent", 4.5, "text on an accent/hover fill", True),
    ("destructive-foreground", 1, "destructive", 4.5, "label on a destructive fill", True),
    ("destructive", 1, "background", 4.5, "error message text", True),
    ("background", 1, "foreground", 4.5, "flipped band: text-background", True),
    ("background", .7, "foreground", 4.5, "flipped band: text-background/70", True),
]
UI_PAIRS = [
    ("ring", 1, "background", 3.0, "focus outline", True),
    ("ring", 1, "card", 3.0, "focus outline on a card", True),
    ("input", 1, "background", 3.0, "field edge (if fields use border-input)", True),
    ("border-strong", 1, "background", 3.0, "outlined button / field edge", True),
    ("border", 1, "background", 3.0, "hairline (decorative: advisory)", False),
    ("border", 1, "card", 3.0, "hairline on a card (advisory)", False),
]


def check_css(path, theme):
    return check_env(read_tokens(path, theme), f"{path}  theme: {theme}")


def check_env(env, title_line):
    """Check Designer's pairs in a {--token: value} mapping; return the number of required failures."""
    bg = token(env, "background")
    if bg is None:
        sys.exit("no --background token found; is this the stylesheet that defines the theme?")
    page = over(bg, (1.0, 1.0, 1.0, 1.0))
    fails = advisories = checked = 0
    print(title_line)
    for title, pairs in (("Text", TEXT_PAIRS), ("Controls and lines", UI_PAIRS)):
        print(f"\n{title}")
        for fg_name, alpha, bg_name, need, label, required in pairs:
            fg, surf = token(env, fg_name), token(env, bg_name)
            if fg is None or surf is None:
                continue
            surf = over(surf, page)  # a translucent surface sits on the page background
            fg = fg[:3] + (fg[3] * alpha,)
            r = ratio(fg, surf)
            ok = r >= need
            checked += 1
            if not ok:
                fails += required
                advisories += not required
            mark = "pass" if ok else ("FAIL" if required else "low ")
            name = fg_name + (f"/{round(alpha * 100)}" if alpha != 1 else "")
            print(f"  {mark}  {r:5.2f}:1  need {need:<3}  {name:24} on {bg_name:12} {label}")
    print()
    if not checked:
        print("no known token pairs found")
        return 1
    if advisories:
        print(f"note: {advisories} advisory line(s) below 3:1. Hairline dividers are decorative and exempt,"
              " but a field or control whose only edge is border-border needs 3:1 (see foundations/accessibility.md).")
    print("ALL REQUIRED PAIRS PASS" if not fails else f"{fails} REQUIRED PAIR(S) FAIL: fix the token, not the block")
    return fails


def main(a):
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    if a[0] == "--css":
        if len(a) < 2:
            sys.exit("usage: contrast.py --css FILE [--theme light|dark]")
        theme = a[a.index("--theme") + 1] if "--theme" in a else "light"
        return 1 if check_css(a[1], theme) else 0
    if len(a) % 2:
        sys.exit("give colors in FG BG pairs")
    bad = 0
    for fg, bg in zip(a[::2], a[1::2]):
        r = ratio(parse(fg), parse(bg))
        bad += r < 4.5
        print(f"{fg} on {bg}: {r:.2f}:1  text {verdict(r, 4.5)} · large text/UI {verdict(r, 3.0)}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
