# Designer

**Designer.dev by DevDojo** ([designer.dev](https://designer.dev)) is the design handbook for AI agents. It teaches an agent what a senior designer brings to each part of a website, and gives it a Check list to hold its own work to.

Three playbooks say how to use it: **Create** something new, **Edit** what's there and leave the rest alone, or **Review** it without touching anything. They live in `playbooks.md`. The handbook itself comes in three layers and a reference shelf:

- **Principles**: how to think, in six short essays.
- **Foundations**: type, colour, layout, surfaces, shape and depth, icons, imagery, interaction, motion and markup.
- **Standards**: one file per component or pattern (header, hero, buttons, forms, pricing, footer and more), each ending in a Check list.
- **Reference**: typefaces, and what stands in when real content is missing.

It assumes HTML with Tailwind CSS and semantic design tokens named the shadcn way (`bg-background`, `text-muted-foreground`, `bg-primary`…). `SKILL.md` is the entry point.

## Use it

Copy this folder into your agent's skills folder as `designer`, for example `.claude/skills/designer` for Claude Code, and ask for it by name (`/designer`) or let the agent load it when it designs or reviews a page.

## In DevDojo

DevDojo uses Designer as the default design lead for every site it builds. What a DevDojo site adds on top (its file format, fields, dialect and checks) lives in DevDojo's own build skill, not here.
