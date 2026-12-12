# Designer

**Designer.dev by DevDojo** ([designer.dev](https://designer.dev)): the design handbook for AI agents.

Designer helps an agent that creates, edits or reviews a website decide what good looks like, keep that decision through later edits, and check the result. The project still decides how the site is built.

## What's in it

- **`SKILL.md`**: the entry point. Short on purpose.
- **`playbooks.md`**: three ways to work. **Create** something new, **Edit** what's there and leave the rest alone, or **Review** it without touching anything.
- **Principles**: how to think, in six short essays.
- **Foundations**: type, color, layout, surfaces, shape and depth, icons, imagery, interaction, motion and markup.
- **Standards**: one file per component or pattern (header, hero, buttons, forms, pricing, footer and more), each ending in a Check list.
- **Reference**: typefaces, and what stands in when real content is missing.
- **`process/direction.md`**: a short design note, so later edits remember why a design works.
- **Examples**: three worked examples, read when useful: a type-led shopfront, a product-first page, and a scoped edit.
- **Scripts** (optional): a browser check for sideways overflow, clipped text, broken images, keyboard focus and reduced motion, at desktop and phone width. See [scripts/README.md](scripts/README.md).
- **Evals**: for maintainers. Routing and scope cases, design briefs, and results.

The examples are written in HTML with Tailwind CSS and semantic tokens named the shadcn way (`bg-background`, `text-muted-foreground`, `bg-primary`…). A project with its own stack and token names maps them; the rules stay the same.

## Use it

Copy this folder into your agent's skills folder as `designer`, for example `.claude/skills/designer` for Claude Code:

```bash
git clone https://github.com/thedevdojo/designer.git ~/.claude/skills/designer
```

Ask for it by name (`/designer`), or let the agent load it when it designs or reviews a page.

The scripts are optional and need Node 18+ and Playwright. Without them, Designer says the check wasn't run and carries on.

## In DevDojo

DevDojo uses Designer as the default design lead for the sites it builds. DevDojo passes plain context ("We're creating a new site") along with the user's brief, and Designer picks what to read. What a DevDojo site adds on top (its file format, fields, dialect, validation and publishing) lives in DevDojo's own build skill, not here.
