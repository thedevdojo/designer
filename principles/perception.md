# Perception

People group, scan and decide by shortcuts that run before they read a word. A layout either feeds those shortcuts the right answer or makes the visitor work it out, and they rarely bother.

**Carry this into:** spacing a block, grouping controls, placing the action, deciding how many options to show, checking a page you think is finished.

## The idea

Nobody reads a page and then works out its structure. The eye sees structure first, from distance, alignment, color and edges, and only then reads what it has already grouped. If the spacing says two things belong together, they do, whatever the words say. So the job is not to explain the page but to arrange it so the first, automatic reading is the correct one.

The same shortcuts explain most "something feels off" reviews. A label floating halfway between two fields, a decorative icon someone tries to click, a key fact lost in the middle of a list: each is a perception problem before it is a design one.

## How things group

| Cue | What the eye concludes | Use it |
|---|---|---|
| Proximity | Close together means related | First, always. Space inside a group is visibly smaller than space between groups. It usually beats similarity. |
| Similarity | Same look means same kind | Second. Color reads strongest, then size, then shape; shape alone is weak. Like things share a treatment, unlike things differ. |
| Common region | Inside one boundary means one unit | Last. It overpowers the other cues, which is why a box can rescue controls that cannot move, and why boxing everything is clutter. See [Restraint](restraint.md). |
| Continuity | Things on one line or edge belong to one path | Align every element with at least one other. Flush text edges and shared baselines are invisible lines the eye follows. |
| Closure | A gap the eye can fill is not a gap | A cropped image, an element bleeding off the edge or a dashed outline still reads as whole. If finding the shape takes effort, it fails. |
| Common fate | Things that move together belong together | Elements in one group arrive or change at the same time, speed and direction. See [Motion](../foundations/motion.md). |
| Figure and ground | One thing sits in front, the rest behind | Make it unambiguous: text never merges with a busy image, and the empty space around an element is shaped as deliberately as the element. |

People also read the simplest structure available. Fewer parts, clear alignment and a repeated shape are understood faster and remembered better than a clever arrangement.

## How people decide and remember

- **Fitts's law: size and distance set the cost of a target.** The action people want most is large and close to where their attention already is; a destructive or rare one can be smaller and farther away. A close control sits where the thing that opened it was.
- **Hick's law: more options, slower simple decisions.** It applies to quick choices: a pair of actions, a plan picker, a dialog. Cut, group or recommend. It does not apply to lists people scan or search, such as a footer or a docs menu; those need good grouping and labels, not fewer entries.
- **Chunk what must be remembered, not what is scanned.** Three to five items is what people can hold while comparing (plans, steps, a code split into groups). A reference list that people search stays one list.
- **Von Restorff: the one different item is the one remembered.** That is how the recommended plan, the single filled button and the accent work. It stops working the moment two things are different.
- **Serial position: first and last are remembered, the middle fades.** Put the key item at the start of a list, or at the end where the choice is made right after it. Never bury it in the middle.
- **Recognition beats recall.** Show the options, the current state and the sensible default instead of asking people to remember them.
- **Things that look alike must act alike.** Colored headings, accent-colored decorative icons and badges styled like buttons get clicked. If it does nothing, it does not wear the action's clothes.

## Looking, not reading

- **The squint test.** Blur the page or shrink it to a thumbnail. Groups should read as distinct blobs, the focal point should survive, and the main action should be among the darkest or most saturated marks. See [Hierarchy](hierarchy.md).
- **Faces and eyes pull attention hardest.** A face looking toward the headline sends the reader there; one looking off the page takes them with it.
- **Light comes from above.** A lighter top edge and a shadow below read as raised; the reverse reads as pressed.
- **Align by mass, not by box.** A circle or a triangular icon looks too small or off-center when aligned by its bounding box; nudge it until it looks right.
- **Attractive reads as easier.** A well-made page earns patience and trust, and first impressions stick. Beauty buys patience, though, not function: it never excuses a confusing form. Match polish to purpose; a tool overdressed in marketing gloss loses trust the way a sloppy one does.

## Check

- Spacing alone shows the groups: inner gaps are visibly smaller than the gaps between groups, and boxes appear only where space was not enough.
- Every element aligns with at least one other; nothing sits a few pixels off a shared edge.
- No text sits on a background it can merge with.
- The most-wanted action is large and near; a destructive one is quieter and set apart from it.
- Quick choices offer few options; long scannable lists are grouped and labeled rather than cut.
- Exactly one item in any set is made different, and the key item in a list is first or last.
- Nothing decorative looks clickable, and nothing clickable looks decorative.
- Squinted at, the page still shows its groups, its focal point and its main action.
