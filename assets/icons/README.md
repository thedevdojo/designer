# Fallback icons

Forty outline icons from [Lucide](https://lucide.dev) (v1.90.0, ISC licence — see [LICENSE](LICENSE)), for sites that have no icon set of their own. A project's existing icon family always comes first; see [iconography](../../foundations/iconography.md).

`arrow-left` `arrow-right` `arrow-up-right` `calendar` `check` `chevron-down` `chevron-left` `chevron-right` `circle-alert` `circle-check` `clock` `credit-card` `download` `external-link` `globe` `heart` `info` `link` `lock` `mail` `map-pin` `menu` `minus` `moon` `phone` `play` `plus` `quote` `rss` `search` `shield-check` `shopping-cart` `sparkles` `star` `sun` `upload` `user` `users` `x` `zap`

## Using one

Paste the paths inline, and include only the icons the site uses. Drop `xmlns` when inlining, add the size class and `aria-hidden="true"`, and set `stroke-width` for the size so every icon renders at the same weight:

| Shown at | Class | `stroke-width` | Renders as |
|---|---|---|---|
| 16px | `size-4` | `2.25` | 1.5px |
| 20px | `size-5` | `1.75` | about 1.5px |
| 24px | `size-6` | `1.5` | 1.5px |

```html
<svg viewBox="0 0 24 24" class="h-lh size-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor"
     stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
```

Need one that is not here? Take it from the same family at lucide.dev, never from a second family. Brand and integration marks (GitHub, Stripe, Slack) are not icons and are not in this set: see the integration-marks rule in [iconography](../../foundations/iconography.md).
