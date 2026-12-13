# People

Faces on a page: the team grid, the member card, and the small round photo that sits beside a quote, a byline or a "joined by 1,400 others" line. The thing to get right is that every face on the page gets the same treatment — one shape, one edge, a short scale of sizes — so people read as part of the design and not as pasted-in photos.

**Reach for this when:** building a team or about block, a member card with name, role and bio, an avatar next to a testimonial or author line, an overlapping stack of avatars, choosing stand-in people for defaults

## The thinking

A photograph of a person is the least controllable thing on a page. It arrives with its own background, its own lighting and its own crop, and it will be replaced by the owner with something shot on a phone. The design's job is to contain it: a fixed aspect box, a cover crop, a hairline edge that separates a pale backdrop from a pale background, and text around it that does not depend on what the photo looks like.

Stand-in people add a second constraint. An avatar host returns whichever face lives behind an id, and a generated portrait is whoever the model drew. Nothing in the copy can assume who shows up.

## Team grids and member cards

- The list of people is a list: `<ul role="list">` with one `<li>` per person, laid out as a grid. Names are not headings unless the card links to a profile page.
- Photo boxes are square or portrait — `aspect-square` or `aspect-[4/5]` with `object-cover`. A face is taller than it is wide; a landscape box either shrinks the face to a third of the frame or crops the forehead, and a row of them looks like video thumbnails.
- One radius for every photo on the page: fully round for avatars, the card radius for portraits. Mixing circles and rounded squares reads as two libraries.
- Text tiers: name `text-foreground font-medium`, role `text-sm text-muted-foreground` directly under it, an optional bio in `text-sm text-foreground/78` held to two or three lines by a max width, not by truncation. Social icons are `text-muted-foreground/80` going to `text-foreground` on hover, each with a 44px hit area.
- When the name is printed next to the photo the image takes `alt=""`; repeating the name makes a screen reader say it twice. A face with no visible name gets the name as its alt.
- Column counts come from the content: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4` with left-aligned rows holds for seven people as well as eight. Centering a short last row looks deliberate for one count and wrong for the next.

## Avatar sizes

| Displayed | Where |
|---|---|
| 24px | overlapping stacks in a meta line, table rows |
| 32px | bylines, comments, a nav account chip |
| 40px | testimonial attribution |
| 48–64px | a featured quote, an author block |
| 72–80px | a compact team list |

Request twice the displayed size so it stays sharp on dense screens. The house avatar URL asks for 160px (`https://i.pravatar.cc/160?img=N`), which covers everything up to 80px on screen. A portrait larger than that is no longer an avatar — it is a generated raster saved with the site, per imagery.md. With no image generator connected, design the team block at avatar scale (a compact list with 72–80px faces) instead of stretching small files into large cards.

Every `<img>` carries `width` and `height`, `loading="lazy"` below the fold, and `shrink-0` when it sits in a flex row beside text that can wrap.

## Edges, rings and stacks

- A photo with a light background dissolves into a light page background. Give each avatar a 1px inset edge: `outline-1 -outline-offset-1 outline-border`. An outline adds no size, follows the radius, and because `border` is low-alpha ink it darkens the rim on a light design and lightens it on a dark one without a second rule. On a `bg-foreground` band use `outline-background/15`.
- Overlapping stacks (`flex -space-x-2`) need a 2px ring in the color of the surface they sit on, so each face appears cut out of the next: `ring-2 ring-background` on the page, `ring-card` inside a card, `ring-foreground` on the dark band. The common slip is moving a stack onto a different surface and leaving the old ring color, which shows up as a pale halo.
- In a stack the ring replaces the inset edge; using both doubles the rim.
- A trailing count ("+12") is a circle of the same size in `bg-muted text-muted-foreground text-xs`, with the same ring. Its number is written as content, not counted from the faces that happen to render.
- Photographs stay in full color. Some hosts offer a grayscale flag; imagery.md's position is that bright, true-color pictures are the contrast that makes a page work, unless the design declares one treatment for every picture.
- A row of blank or placeholder portrait frames for a team with no photographs is a tell. Set the team in type (names and roles as a list) until portraits exist.

## Stand-in people

Names have to suit any face: Alex Rivera, Jordan Ellis, Sam Whitlock, Riley Chen, Casey Morgan, Taylor Brooks, Jamie Patel, Quinn Alvarez, Robin Hayes, Avery Kim, Drew Nakamura, Rowan Castillo. Pair each with a specific role and a US city where a location is shown. Bios and quotes avoid "he" and "she" for the same reason.

Where the faces come from is the source ladder in [reference/stand-in-content.md](../reference/stand-in-content.md): the owner's real portraits, then an image generator when one is available (anonymous head-and-shoulders, one lighting setup, 1:1, saved with the site), then one hotlinked avatar host — the house default is `https://i.pravatar.cc/160?img=N`, N from 1 to 70. One style per page, a different id per person: a face that appears as a customer in the testimonials and again as an engineer on the team page breaks the fiction.

## In practice

Each person carries a name, role, bio, photo and any links, and the list will grow and shrink. A stand-in photo is a generated portrait saved with the site or the hotlinked avatar `https://i.pravatar.cc/160?img=N` with N from 1 to 70. The owner's replacement will be any shape and size, which is why the aspect box and `object-cover` do the work rather than the file. Hosts and ids are in [reference/stand-in-content.md](../reference/stand-in-content.md). A real business's own site has no stand-in people at all — real names only, an initials mark until their portrait arrives. Stand-in names are worth varying between builds: the same dozen names on every page become their own tell.

## Check

- Every photo box on the page is square or portrait, and all avatars share one shape.
- Each avatar has a visible hairline rim against its surface; no face bleeds into the background.
- In a stack, the ring color matches the surface behind it exactly — no halo.
- Roles are a tier quieter than names; bios never truncate with an ellipsis.
- No avatar id repeats on the page, none is above 70, and every hotlinked avatar comes from the one host at `/160`.
- Default names would suit any of the faces, and no default sentence uses a gendered pronoun.
