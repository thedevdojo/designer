# Typefaces

A shortlist of faces that work on a website, sorted by the job each does in the three font tokens — `--font-display`, `--font-sans`, `--font-mono` — and by the temperament of the brand. It is a place to start from when a brief leaves type open or a change plan calls for a new pairing; a design that already has a pairing keeps it.

The rules: a display face with an opinion, a text face that disappears, at most two loaded families plus a mono when mono is visible in the design, one Google Fonts `<link>` with `display=swap`, only the weights the page uses, and no more than three weights in total. Inter for every token is reserved for a brief that is deliberately quiet.

The token names describe roles, not classifications. A serif chosen for body copy still goes in `--font-sans`; there is no `--font-serif` in the token set.

## Choosing a face

No face has a fixed meaning; what it says depends on its history, what it was drawn for, and the audience reading it. Its skeleton sets the basic feel: humanist shapes (built from the pen) read warm and friendly, grotesque and neo-grotesque shapes read neutral to cool, geometric shapes read simple but deliberate. Choose for the brief's tone; at normal screen sizes serif versus sans is a tone decision, not a legibility one.

Filters before a face goes on the shortlist:

- **A text face** (`--font-sans`) has a regular, a bold and a real italic, a generous x-height, open counters and normal width. Condensed faces and short-x-height faces are out for body copy.
- **A display face** (`--font-display`) needs range if the brand leans on it: several weights, or a variable axis. A face with one or two styles (Instrument Serif) works only because its role is narrow.
- **Both** cover the languages the site will carry, ship the OpenType features the design uses (tabular figures, real small caps, oldstyle figures for long reading), and come from a reputable foundry or an open license with a complete character set. A free face with poor spacing and missing glyphs costs more than it saves.
- **Fragile faces stay large.** High-contrast serifs with hairline strokes, scripts and decorative display faces fall apart at text sizes; they belong in `--font-display` only.
- **Mono is for code and for numbers being compared**, plus the eyebrows and labels of a technical brand. It never sets a paragraph.
- **The squint test.** Set a real paragraph at 16px and at 14px and blur your eyes. A good text face reads as an even gray texture, with no dark clots and no light holes.

## Pairing logic

A pair needs either clear harmony or clear contrast. The middle ground, two faces that are almost alike, reads as a mistake: two similar grotesques, two similar serifs, medium next to semibold.

- **Harmony:** a serif and a sans from one superfamily, or faces by the same designer, or two faces that match on four things — skeleton (compare the lowercase `n`; its shoulder repeats through `h m r u`), darkness of the texture, stroke contrast, and width. A wide text face beside a narrow one never settles.
- **Contrast:** a display face that differs strongly in weight, width, era or style from a sturdy text face. An extreme display face (very condensed, very high-contrast) pairs with almost any solid text face, as long as it stays in headings.
- **The same-class exception:** a plain, screen-sturdy text face with a more characterful heading face on the same skeleton works well, and is often the calmest choice.
- **One role each.** Display, text and mono each have one job; a third proportional family needs a role neither of the others can fill, and almost never has one.
- **Match by x-height, not size.** When two faces share a line (a serif heading with an inline sans label, mono inside a sentence), size them so their lowercase letters stand the same height. On separate lines, push the size contrast instead: large and light against small and dark.
- **The logo keeps its own face.** The type system complements the logotype rather than copying it.

The tables below are pairs that already pass these tests. Swapping one face for another with the same skeleton usually keeps the pair working.

## Pairings by temperament

| Temperament | `--font-display` | `--font-sans` | `--font-mono` | Notes |
|---|---|---|---|---|
| Technical, developer-facing | Geist | Geist | Geist Mono | one family across all three; the mono carries eyebrows, nav and code |
| Editorial SaaS | Instrument Serif | Inter | JetBrains Mono | the serif does all the talking |
| Warm, human | Fraunces | DM Sans | IBM Plex Mono | soft serif headlines over an easy-reading geometric |
| Product, startup | Space Grotesk | IBM Plex Sans | IBM Plex Mono | quirky display letterforms, sober text |
| Industrial, confident | Mona Sans, widened | Mona Sans | Geist Mono | one variable family; the width axis makes the display voice |
| Friendly consumer | Figtree | Figtree | system mono stack | rounded warmth; rely on size and weight for hierarchy |
| Brand-forward modern | Satoshi | DM Sans | IBM Plex Mono | Satoshi is a second host — see sources |
| Long-form, literary | Instrument Serif | Lora | IBM Plex Mono | a serif text face for journals and essays |
| Dense, quiet utility | Host Grotesk | Host Grotesk | Geist Mono | weight changes on tabs and nav do not shift layout |
| Clean, precise | Instrument Sans | Instrument Sans | JetBrains Mono | geometric and neutral; good under a strong accent |

Serif display faces suit briefs that say editorial, considered, premium, hospitality, literary. For software that wants to feel fast and exact, a sans display is usually right. Either way the display face is the one with character; the text face stays out of the way.

## Display faces — `--font-display`

| Face | Character | Things to know |
|---|---|---|
| Instrument Serif | high-contrast editorial serif | Regular and italic only, so it is never set bold. It looks small for its size: set headings about one step larger than a sans would need. |
| Fraunces | soft, slightly old-style serif with optical sizing | Variable, with an optical-size axis that sharpens it at headline scale. |
| Space Grotesk | grotesque with eccentric details | Personality shows in `a`, `G` and the numerals; good for big numbers. |
| Mona Sans, widened | sturdy neo-grotesque, expanded | Set the width axis for display only: `--font-display--font-variation-settings: "wdth" 112.5;`. The wide cut is not for body copy. |
| Satoshi | modernist sans with two-storey `a` and `g` | More character than most geometrics at large sizes. |
| Geist | Swiss-leaning, exact | Reads as authoritative when large and tight; pairs with itself. |
| Fixel Display | wide, open geometric-humanist | Display sizes only. Must be self-hosted, which rarely earns its cost. |
| Inter (display optical size) | neutral | The optical-size axis tightens it at large sizes; acceptable for the deliberately quiet brief. |

## Text faces — `--font-sans`

| Face | Character | Things to know |
|---|---|---|
| Inter | the neutral screen default | Request the optical-size axis so headings and body each get the right cut. Character variants can take the default look off it — for example `--font-sans--font-feature-settings: "cv11", "ss01", "ss03";` for a single-storey `a`, open digits and round quotes. Confirm they render from the build you load. |
| DM Sans | low-contrast geometric, tall x-height | Holds up well at 14–15px; a calm partner for a loud display face. |
| Geist | minimal, made for interfaces | Works from captions to headlines. |
| IBM Plex Sans | engineered, slightly formal | Static weights; load two or three. |
| Figtree | friendly geometric with curved terminals | Approachable without turning playful. |
| Instrument Sans | clean neo-grotesque built from simple shapes | Variable from regular to bold. |
| Mona Sans | industrial neo-grotesque | Same family as its widened display cut. |
| Host Grotesk | uniwidth grotesque | Glyph widths are the same in every weight, so a bold active tab or hovered link takes no extra room. |
| General Sans | compact, closed, economical | Fits dense layouts and narrow columns. Second host. |
| Lora | calligraphic contemporary serif, moderate contrast | For reading-led pages: journals, essays, editorial sites. |

## Mono faces — `--font-mono`

| Face | Character | Things to know |
|---|---|---|
| Geist Mono | crisp, modern | The natural partner for Geist. |
| IBM Plex Mono | legible, a little typewriter | Works with most sans faces; has real italics. |
| JetBrains Mono | tall x-height, built for code | Clear at 12–13px for eyebrows. |

Mono is loaded only when the design shows it — eyebrows, labels, a terminal, nav in a technical brand — and then in one weight, two at most. Where it appears only inside a drawn code block, the system stack (`ui-monospace, SFMono-Regular, Menlo, monospace`) is enough.

## Sources

| Face | Host | Request |
|---|---|---|
| DM Sans | Google Fonts | `family=DM+Sans:opsz,wght@9..40,100..1000` |
| Figtree | Google Fonts | `family=Figtree:wght@300..900` |
| Fraunces | Google Fonts | `family=Fraunces:opsz,wght@9..144,100..900` |
| Geist | Google Fonts | `family=Geist:wght@100..900` |
| Geist Mono | Google Fonts | `family=Geist+Mono:wght@100..900` |
| Host Grotesk | Google Fonts | `family=Host+Grotesk:wght@300..800` |
| IBM Plex Mono | Google Fonts | `family=IBM+Plex+Mono:wght@400;500;600;700` |
| IBM Plex Sans | Google Fonts | `family=IBM+Plex+Sans:wght@400;500;600` |
| Instrument Sans | Google Fonts | `family=Instrument+Sans:wght@400..700` |
| Instrument Serif | Google Fonts | `family=Instrument+Serif:ital@0;1` |
| Inter | Google Fonts | `family=Inter:opsz,wght@14..32,100..900` |
| JetBrains Mono | Google Fonts | `family=JetBrains+Mono:wght@100..800` |
| Lora | Google Fonts | `family=Lora:wght@400..700` |
| Mona Sans | Google Fonts | `family=Mona+Sans:wdth,wght@75..125,200..900` |
| Space Grotesk | Google Fonts | `family=Space+Grotesk:wght@300..700` |
| General Sans | Fontshare | `https://api.fontshare.com/v2/css?f[]=general-sans@200,300,400,500,600,700&display=swap` |
| Satoshi | Fontshare | `https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap` |
| Fixel Display | self-hosted | files from `https://fixel.macpaw.com` |
| Inter, complete build | rsms.me | `https://rsms.me/inter/inter.css`, family name `InterVariable` |

The ranges above are what each family offers. Narrow them to the weights in use before shipping — `wght@400..600`, not the full axis. Combine Google families in one `<link>` with `&family=` between them and `&display=swap` at the end.

A face from Fontshare, rsms.me or self-hosting costs a second stylesheet request, outside the one-link rule above. Use one only when that face is the brief's stated opinion, and say so in your summary; otherwise pick the nearest Google-hosted face from the tables above.

## Registering a pairing

```css
@theme {
    --font-display: 'Fraunces', ui-serif, Georgia, serif;
    --font-sans: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
    --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}
```

Every token ends in a system fallback of the same classification, so the swap from fallback to web font moves the layout as little as possible. After changing a pairing, recheck display tracking and leading against [Type](../foundations/type.md): a serif usually wants less negative tracking than a grotesque, and an optically small face wants a larger size for the same presence.

## Check

- The text face has a real regular, bold and italic in the weights loaded, a generous x-height, and normal width; it reads as an even gray in a blurred paragraph.
- The pair is clearly harmonious or clearly contrasting, never two near-identical faces or two neighboring weights.
- Fragile display faces appear only at heading sizes, and mono appears only in code, compared numbers and a technical brand's labels.
- Where two faces share a line, their x-heights match.
