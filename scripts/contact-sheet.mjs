#!/usr/bin/env node
/*
 * Designer contact sheet — proves the photo selection before anyone adds more photos.
 *
 *   node scripts/contact-sheet.mjs [--briefs briefs.json] [--catalog more.json] [--out contact-sheet.html]
 *
 * Runs about ten unrelated briefs through the picker, each as its own project, and writes one
 * HTML page of the results. Look for two things: the same file under different briefs, and the
 * same visual recipe under different files. The script counts the first; the second needs eyes.
 * "No match" is a correct result for a brief the catalog cannot honestly illustrate.
 *
 * A briefs file is a JSON array of { "brief": "...", "shots": [ { "slot", "subject", "use", "role", "orientation", "space" } ] }.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { BUNDLED, loadCatalog, pick } from './pick-photo.mjs';

const args = process.argv.slice(2);
const all = (name) => args.flatMap((a, i) => (a === '--' + name ? [args[i + 1]] : []));
const out = all('out')[0] || 'contact-sheet.html';

const DEFAULT_BRIEFS = [
  { brief: 'Neighbourhood café', shots: [{ slot: 'hero', subject: 'cafe interior', role: 'hero', orientation: 'landscape' }, { slot: 'menu', subject: 'coffee cup', use: 'cafe', role: 'detail' }] },
  { brief: 'Specialty coffee roaster', shots: [{ slot: 'hero', subject: 'coffee cup', use: 'coffee roaster', role: 'hero' }, { slot: 'story', subject: 'cafe table', use: 'cafe' }] },
  { brief: 'Family dental practice', shots: [{ slot: 'hero', subject: 'dental clinic reception', use: 'dentist', role: 'hero' }, { slot: 'team', subject: 'dentist portrait', use: 'dentist' }] },
  { brief: 'Project-management software', shots: [{ slot: 'hero', subject: 'team at office desk', use: 'software', role: 'hero' }] },
  { brief: 'Hotel restaurant', shots: [{ slot: 'hero', subject: 'restaurant dining room', role: 'hero', orientation: 'landscape' }] },
  { brief: 'Hiking guide company', shots: [{ slot: 'hero', subject: 'mountain landscape', use: 'hiking', role: 'hero', orientation: 'landscape' }, { slot: 'trail', subject: 'forest path', use: 'hiking' }] },
  { brief: 'Coastal retreat', shots: [{ slot: 'hero', subject: 'sea coast', use: 'retreat', role: 'hero' }, { slot: 'evening', subject: 'dusk sky landscape', use: 'retreat', space: 'top' }] },
  { brief: 'Furniture maker', shots: [{ slot: 'hero', subject: 'woodworking workshop tools', use: 'craft' }, { slot: 'timber', subject: 'pine forest', use: 'timber' }] },
  { brief: 'Letterpress stationery shop', shots: [{ slot: 'backdrop', subject: 'paper texture', use: 'stationery', role: 'texture' }] },
  { brief: 'Yoga studio', shots: [{ slot: 'hero', subject: 'yoga class studio', use: 'yoga', role: 'hero' }, { slot: 'calm', subject: 'forest nature', use: 'wellness' }] },
  { brief: 'Ski school', shots: [{ slot: 'hero', subject: 'snow mountain', use: 'skiing', role: 'hero' }] },
  { brief: 'Accountancy firm', shots: [{ slot: 'hero', subject: 'accountant meeting office', use: 'accounting', role: 'hero' }] },
];

const briefsFile = all('briefs')[0];
const briefs = briefsFile ? JSON.parse(readFileSync(briefsFile, 'utf8')) : DEFAULT_BRIEFS;
const photos = loadCatalog([BUNDLED, ...all('catalog')]);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const seen = new Map(); // photo id -> briefs that drew it
const recent = {};      // the usage log a hosted builder would keep across builds
let filled = 0, empty = 0;
const sections = briefs.map((b) => {
  const used = [];
  const cells = b.shots.map((shot) => {
    const r = pick(photos, shot, { used, recent, seed: b.brief });
    const spec = [shot.subject, shot.role, shot.orientation, shot.space && 'space ' + shot.space].filter(Boolean).join(' · ');
    if (!r.match) {
      empty++;
      return `<figure class="none"><div class="slot">No strong match<br><small>leave a slot or recompose</small></div><figcaption><b>${esc(shot.slot)}</b> ${esc(spec)}</figcaption></figure>`;
    }
    filled++;
    used.push(r.match.id);
    recent[r.match.id] = (recent[r.match.id] || 0) + 1;
    seen.set(r.match.id, [...(seen.get(r.match.id) || []), b.brief]);
    const src = /^https?:/.test(r.match.file) ? r.match.file : pathToFileURL(path.join(r.match._dir, r.match.file)).href;
    return `<figure data-id="${esc(r.match.id)}"><img src="${esc(src)}" alt="" loading="lazy"><figcaption><b>${esc(shot.slot)}</b> ${esc(spec)}<br><code>${esc(r.match.id)}</code> · ${r.shortlist.length} strong</figcaption></figure>`;
  });
  return `<section><h2>${esc(b.brief)}</h2><div class="row">${cells.join('')}</div></section>`;
});

const repeats = [...seen].filter(([, list]) => list.length > 1);
const summary = `${briefs.length} briefs · ${filled} shots filled · ${empty} with no strong match · ${repeats.length} photo${repeats.length === 1 ? '' : 's'} used by more than one brief`;

writeFileSync(out, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Photo contact sheet</title>
<style>
  body{margin:0;padding:28px;font:13px/1.4 ui-sans-serif,system-ui,sans-serif;background:#f4f4f5;color:#18181b}
  h1{font-size:18px;margin:0 0 4px} p{margin:0 0 6px;color:#52525b;max-width:80ch} ul{margin:0 0 20px;padding-left:18px;color:#b45309}
  main{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:18px;margin-top:20px}
  section{background:#fff;border:1px solid #e4e4e7;border-radius:10px;padding:12px}
  h2{font-size:13px;margin:0 0 8px} .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  figure{margin:0} img,.slot{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:6px;display:block}
  .slot{display:grid;place-content:center;text-align:center;border:1px dashed #a1a1aa;color:#71717a;background:#fafafa}
  figcaption{font-size:11px;color:#52525b;margin-top:4px} code{font-size:10px}
</style></head><body>
<h1>Photo contact sheet</h1>
<p>${esc(summary)}</p>
<p>Look for the same file under different briefs (listed below), and for the same visual recipe under different files. Fix the index or the selection rules before adding photographs. An empty slot is the right answer when nothing in the catalog honestly fits.</p>
${repeats.length ? `<ul>${repeats.map(([id, list]) => `<li><code>${esc(id)}</code> — ${esc(list.join(', '))}</li>`).join('')}</ul>` : ''}
<main>
${sections.join('\n')}
</main>
</body></html>
`);
console.log(summary);
for (const [id, list] of repeats) console.log(`  repeat: ${id} — ${list.join(', ')}`);
console.log(`Wrote ${out}`);
