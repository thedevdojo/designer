# Designer

**Designer, by DevDojo** ([designer.dev](https://designer.dev)) is an open-source design skill for AI coding agents. It gives an agent what a senior designer brings to a website: a decision before any code, the craft knowledge for each part of the page, and a way to check the result.

It is a *lead* skill. It owns the visual direction of a build, works with whatever framework and tokens the project already has, and finishes with or without an image generator, a stock catalog or a browser.

## What is in it

- **Process**: write a short direction note before building; plan the page from evidence, not a fixed list of sections; borrow one thing from a reference and leave the rest; ask for pictures as a shot list and fill them from an honest source ladder; critique the rendered page and stop.
- **Principles, foundations and standards**: how to think, the primitives (type, colour, layout, surfaces, shape, icons, imagery, interaction, motion, markup), and one file per component (header, hero, buttons, forms, pricing, footer and more). Every file ends in a Check list.
- **Two lenses**: Typography, and Layout & Rhythm. Narrow passes that fix one concern on an existing page and protect everything else.
- **Six annotated references**: original compositions with what to borrow, what not to copy, when each fails, phone behaviour, and a before and after.
- **Assets**: forty Lucide icons, fifteen two-tone marks as style references, and fifteen CC0 and public-domain photographs with a catalog index.
- **Scripts**: a browser check (overflow, clipped text, broken images, keyboard focus, reduced motion), a photo picker that does not repeat itself, a contact sheet, and a mark sheet. Plain Node.

`SKILL.md` is the entry point.

## Install

Copy this folder into your agent's skills folder as `designer-dev`:

```bash
git clone https://github.com/thedevdojo/designer.git ~/.claude/skills/designer-dev
```

For one project, use `.claude/skills/designer-dev` inside it. Other agents that read the Agent Skills format take the same folder in their own skills directory. Then ask for it by name (`/designer-dev`), or let the agent load it when it designs or reviews a page.

The scripts need Node 18 or later. The browser check also needs Playwright or an installed Chrome:

```bash
npm i -D playwright && npx playwright install chromium
```

Nothing else is required. With no browser, the skill says the check was not run and carries on.

## Use

```text
/designer-dev Design a landing page for Larch Coffee, a neighbourhood café. Here is their menu and two photos.
/designer-dev Try a different direction for the hero.
/designer-dev Typography lens on the pricing page.
/designer-dev Review this page at desktop and phone width.
```

A build leaves its notes in `.designer/` at the project root: the direction note, the shot list, a record of where every picture came from and its licence, and the last browser-check result. Later passes read them, which is how a design keeps its idea through refinement.

## In a builder

Designer is written to sit under a host's own build instructions: the host owns framework syntax, editable content, files and publishing; Designer owns the look. [process/host-interface.md](process/host-interface.md) is the contract: what a host may supply (brand assets, tokens, references, an image provider, a catalog, rendering, validation), what happens when each is missing, and the run record Designer hands back.

DevDojo uses Designer as the default design lead for the sites it builds. What a DevDojo site adds on top lives in DevDojo's own build skill, not here.

## Does it work?

[evals/](evals/README.md) holds the method for proving it: small hero-plus-one-section builds on contrasting briefs, with and without the skill, reviewed blind at phone and desktop width, with a record of what actually loaded. Results, including the cases where the default did not win, are published there as they are run.

## Licence

MIT for the skill. Bundled icons are ISC (Lucide); bundled photographs are CC0 or public domain. See [NOTICE.md](NOTICE.md).
