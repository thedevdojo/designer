---
name: designer
description: Use when creating, editing or reviewing a website or a part of one (a page, a header, a hero, a pricing table, a form, a footer) and you need to know how it should look and how to check it. A design handbook for AI agents: three playbooks (create, edit, review) on top of principles (how to think), foundations (type, colour, layout, surfaces, shape, icons, imagery, interaction, motion, markup) and standards (one file per component or pattern, each with a Check list). Written for HTML and Tailwind CSS with semantic design tokens; a project with its own stack maps the names.
---

# Designer

Designer is a design handbook for AI agents that create, edit, and review websites. It helps you decide what good looks like. The project still decides how the site is built.

## What are we working on?

Not every button needs a new design system. If the user wants something new, [**create**](playbooks.md#create) it. If they want to change what’s there, [**edit**](playbooks.md#edit) it and leave the rest alone. If they want feedback, [**review**](playbooks.md#review) it without touching anything. Read the matching section in [playbooks.md](playbooks.md) and get to work.

## How do we start?

Read the brief first. If there’s already a design, look at it and read the project’s design notes, if it has any. Keep what the user didn’t ask you to rethink. If you’re starting from scratch, use the goal, content, and references they’ve given you to choose a direction.

When this handbook and the work pull in different directions, the user’s design intent wins, then the project’s own constraints, then the handbook. See [when a request disagrees](principles/when-a-request-disagrees.md).

## How to use the handbook

- [Principles](principles/) explain why a design decision works.
- [Foundations](foundations/) cover type, color, layout, motion, and the other building blocks of a design.
- [Standards](standards/) show what good looks like for things like buttons, forms, and section openers.
- [References](reference/) are for lookups, like finding a type pairing or sourcing a stand-in image.

Each folder opens with a short map of its files. Use the project’s conventions and existing tokens. Map token names when they differ ([the vocabulary](foundations/markup-and-utilities.md#the-vocabulary-these-files-use)). Read what the task needs, not the whole handbook.

## What did we learn?

Before you wrap up, ask whether anything we learned is worth carrying forward. If it only matters to this site, keep it in the project’s design notes. If it would help on other sites, propose a small addition to the relevant handbook file. If there’s nothing new, you’re done.
