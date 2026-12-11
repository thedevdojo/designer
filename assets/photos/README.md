# The local photo pack

Fifteen photographs that ship with the skill, so a build with no image provider and no network can still place a real picture where one honestly fits. It is the offline half of the catalog described in [process/images.md](../../process/images.md); a host may connect a larger, API-backed catalog that answers the same query.

Every file is CC0 or public domain, taken from Wikimedia Commons, resized to 1600px wide and saved as WebP. None needs a credit; the photographer and source page are recorded anyway, in [catalog.json](catalog.json) and below.

## What it covers, and what it does not

Cafés and coffee, a formal dining room, a workshop wall, coast, forest, mountains, desert sky, and two paper textures.

It has **no** offices, clinics, shops, classrooms, kitchens, homes, vehicles, products or people. For those subjects the picker answers "no strong match", and that is the intended result: the shot goes to the owner's own photographs, a generator the host allows, a connected catalog, or an explicit slot. Fifteen pictures cannot illustrate every business, and a near miss is worse than an honest gap.

| Id | Subject | Role | Shape | Licence | Source |
|---|---|---|---|---|---|
| `cafe-interior-01` | bright café interior, white walls, wooden floor, empty tables by the windows | hero, section | square 1:1 | CC0-1.0 | [RegionVisitor90](https://commons.wikimedia.org/wiki/File:Mawson_Cafe,_Meadows_20250128-104353.jpg) |
| `cafe-interior-02` | café interior corner filled with hanging plants, a bench and small tables | section, detail | landscape 4:3 | CC0-1.0 | [Andy Li](https://commons.wikimedia.org/wiki/File:Interior_of_Garden_Caf%C3%A9_Brighton_2023-12-30.jpg) |
| `cafe-table-01` | long wooden café table with one cup, the room soft in the background | hero, section | landscape 3:2 | CC0-1.0 | [Luke Chesser lukechesser](https://commons.wikimedia.org/wiki/File:Coffee_in_Montreal_(Unsplash).jpg) |
| `coffee-cup-01` | single ceramic cup of coffee on a plain white table, soft shadow | hero, detail | portrait 2:3 | CC0-1.0 | [Genaro35](https://commons.wikimedia.org/wiki/File:Coffee_Cup_on_Modern_Table.jpg) |
| `coffee-cup-02` | cappuccino in a green cup and saucer on a worn dark wooden table | section, detail | landscape 3:2 | CC0-1.0 | [Clem Onojeghuo clemono2](https://commons.wikimedia.org/wiki/File:Frothy_coffee_in_a_green_cup_(Unsplash).jpg) |
| `coast-01` | rocky sea coast with cliffs on the left and open water under a cloudy sky | hero, section | landscape 4:3 | CC0-1.0 | [SpartanDav](https://commons.wikimedia.org/wiki/File:Black_Sea_coast_(Anapa._High_coast).jpg) |
| `desert-dusk-01` | desert plain at dusk, low horizon, pink clouds in a deep blue sky | hero, section | landscape 3:2 | Public-Domain | [Joshua Tree National Park](https://commons.wikimedia.org/wiki/File:Queen_Valley_and_Ryan_Mountain_at_sunset_(50785620012).jpg) |
| `dining-room-01` | formal dining room with white tablecloths, chandeliers and tall windows | hero, section | landscape 3:2 | CC0-1.0 | [Michael D Beckwith](https://commons.wikimedia.org/wiki/File:The_Athenaeum_Dining_Room.jpg) |
| `forest-path-01` | dirt path curving through a bright green deciduous forest | hero, section | landscape 3:2 | CC0-1.0 | [Zed Can77](https://commons.wikimedia.org/wiki/File:Forest_path_surrounded_by_green_trees.jpg) |
| `forest-pines-01` | dense pine trunks in low warm light, an overgrown track between them | section, texture | landscape 3:2 | CC0-1.0 | [Kirill Nechmonya nech](https://commons.wikimedia.org/wiki/File:Overgrown_forest_path_(Unsplash).jpg) |
| `mountain-meadow-01` | yellow wildflowers in a valley meadow below snow-capped mountains, clear blue sky | hero, section | landscape 3:2 | Public-Domain | [USFWS Mountain Prairie](https://commons.wikimedia.org/wiki/File:Mountain_Valley_Spring_(52582062215).jpg) |
| `mountain-snow-01` | snow-covered mountain face above dark conifer forest in winter | hero, section | landscape 3:2 | Public-Domain | [USFWS Mountain Prairie](https://commons.wikimedia.org/wiki/File:Snow_Valley_Mountain_(53364175057).jpg) |
| `paper-aged-01` | aged cream paper with soft stains and fold marks | texture | portrait 4:5 | Public-Domain | [Unknown](https://commons.wikimedia.org/wiki/File:Old_paper7.jpg) |
| `paper-green-01` | crumpled olive green paper | texture | landscape 3:2 | Public-Domain | [Photos Public Domain](https://commons.wikimedia.org/wiki/File:Crumpled_olive_green_paper.jpg) |
| `tools-wall-01` | woodworking hand tools hung in rows on a workshop wall | section, detail | landscape 3:2 | Public-Domain | [Igor Trepeshchenok](https://commons.wikimedia.org/wiki/File:Werkstatt_Werkzeuge_work_shop_tools_690038.jpg) |

## Adding to it

Add a picture only after the contact sheet (`node scripts/contact-sheet.mjs`) shows a brief with no strong match that a photograph would truly serve; fix the index first if the sheet shows repeats.

1. The picture must be CC0, public domain, or under terms that allow redistribution inside an open-source package. Record the licence, the licence URL, the author and the source page. No record, no entry.
2. No identifiable people, no readable business names or signs, no brand marks, no watermarks.
3. Resize to 1600px wide, WebP, under about 300KB: `cwebp -q 74 -resize 1600 0 -metadata none in.jpg -o img/name-01.webp`.
4. Index it by what it is *for*: `subject`, `use`, `role`, `orientation`, `composition` (where the subject sits, where the quiet space is, how calm it is from 0 to 1), `people`, `tone`, and `alt`.
5. Run the contact sheet again and look at it.

A catalog entry may also point at a remote file (`"file": "https://…"`) with `"redistribute": false`; the picker then reports the match and leaves fetching and licensing to the host.
