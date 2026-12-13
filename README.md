# Designer

**Designer, by DevDojo** ([designer.dev](https://designer.dev)) is a design skill for AI coding agents. It teaches an agent what a senior designer brings to each part of a website, and gives it a Check list to hold its own work to.

It comes in three layers and a reference shelf:

- **Principles**: how to think, in eight short essays, including how to choose a direction and how to redesign without losing what worked.
- **Foundations**: type, color, spacing, layout, composition, surfaces, shape and depth, backgrounds, decoration, icons, imagery, interaction, motion, accessibility, performance and markup.
- **Standards**: one file per component or pattern (header, hero, buttons, copy, forms, states, overlays, pricing, charts, app screens, FAQ, footer and more), each ending in a Check list.
- **Reference**: directions, page plans, typefaces, stand-in content, generic tells, viewport checks, building from a comp and section references.

It assumes HTML with Tailwind CSS and semantic design tokens named the shadcn way (`bg-background`, `text-muted-foreground`, `bg-primary`…). `SKILL.md` is the entry point.

## Use it

Copy this folder into your agent's skills folder as `designer`, for example `.claude/skills/designer` for Claude Code, and ask for it by name (`/designer`) or let the agent load it when it designs or reviews a page.

## In DevDojo

DevDojo uses Designer as the default design lead for every site it builds. What a DevDojo site adds on top (its file format, fields, dialect and checks) lives in DevDojo's own build skill, not here.
