#!/usr/bin/env node
/*
 * Designer photo picker — fills one shot from the catalog without repeating itself.
 *
 *   node scripts/pick-photo.mjs --subject "cafe interior" [--use cafe] [--role hero]
 *        [--orientation landscape] [--space left] [--tone light] [--people none]
 *        [--slot hero] [--project .] [--dest images] [--catalog more.json] [--log usage.json]
 *        [--seed text] [--dry-run] [--json]
 *
 * Rules, in order:
 *   1. Filter to strong matches (subject and use first, then role, orientation, quiet space).
 *      No strong match is an answer: exit 3, and the shot falls to an explicit slot.
 *   2. A slot that was already filled in this project keeps its picture.
 *   3. A picture already used on the site is not offered again.
 *   4. Pictures used recently or often (the project record, and a host usage log if given) go last.
 *   5. Among what is left, the choice is seeded by the project, so it is stable for one
 *      project and different across projects.
 *
 * Copies the file into the project and appends to .designer/assets.json, unless --dry-run or
 * the entry's terms do not allow redistribution. No dependencies.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
export const BUNDLED = path.join(here, '..', 'assets', 'photos', 'catalog.json');

const STOP = new Set('a an the of in on at with and or for to from by its it is are near over under some one two wide tight close closeup shot photo photograph picture image view'.split(' '));
const SAME = [
  ['cafe', 'coffeeshop', 'coffeehouse', 'espresso'],
  ['restaurant', 'dining', 'bistro', 'eatery'],
  ['forest', 'wood', 'woodland', 'tree'],
  ['mountain', 'alpine', 'peak', 'summit'],
  ['coast', 'sea', 'ocean', 'shore', 'seaside', 'beach'],
  ['workshop', 'woodworking', 'carpentry', 'joinery', 'tool'],
  ['outdoor', 'nature', 'landscape', 'wilderness'],
  ['texture', 'backdrop', 'background', 'surface'],
  ['interior', 'room', 'inside'],
];
const canon = new Map();
for (const group of SAME) for (const w of group) canon.set(w, group[0]);

const words = (text) => String(text || '')
  .toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/coffee shop/g, 'coffeeshop').replace(/coffee house/g, 'coffeehouse')
  .split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w))
  .map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
  .map((w) => canon.get(w) || w);

const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};

export function loadCatalog(files = [BUNDLED]) {
  const photos = [];
  for (const file of files) {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    for (const p of data.photos || []) {
      // an entry without a rights record is not in the catalog
      if (!p.license || !p.origin) continue;
      photos.push({ ...p, _dir: path.dirname(file) });
    }
  }
  return photos;
}

/*
 * shot:    { subject, use, role, orientation, space, tone, people, slot }
 * context: { used: [ids already on this site], recent: { id: timesUsedLately }, seed: string, previous: id for this slot }
 */
export function pick(photos, shot, context = {}) {
  const used = new Set(context.used || []);
  const recent = context.recent || {};
  const want = [...new Set([...words(shot.subject), ...words(shot.use)])];
  if (!want.length) return { match: null, reason: 'The shot has no subject.' , shortlist: [] };

  if (context.previous) {
    const kept = photos.find((p) => p.id === context.previous);
    if (kept) return { match: kept, reason: 'This slot already has this picture; kept so the project stays stable.', shortlist: [kept.id] };
  }

  const scored = [];
  for (const p of photos) {
    const subject = new Set(words(p.subject));
    const use = new Set((p.use || []).flatMap(words));
    let hit = 0, weight = 0, useHit = false;
    for (const w of want) {
      if (use.has(w)) { hit++; weight += 3; useHit = true; }
      else if (subject.has(w)) { hit++; weight += 2; }
    }
    const coverage = hit / want.length;
    // strong match: most of what was asked for is there, and the picture is honestly usable for it
    if (coverage < 0.6 || !(useHit || hit >= 2)) continue;
    if (shot.role && !(p.role || []).includes(shot.role)) continue;
    if (shot.orientation && p.orientation !== shot.orientation && !(p.orientation === 'square' && shot.orientation !== 'portrait')) continue;
    const space = p.composition && p.composition.space;
    if (shot.space && shot.space !== 'none' && space !== shot.space && space !== 'all') continue;
    if (shot.tone && p.tone !== shot.tone) continue;
    if (p.people === 'identifiable') continue; // never stands in for anyone
    if (shot.people === 'none' && p.people !== 'none') continue;
    if (used.has(p.id)) continue;
    scored.push({ p, score: weight * coverage });
  }
  if (!scored.length) return { match: null, reason: 'No strong match in the catalog. Leave an explicit slot or recompose; do not force a weak picture.', shortlist: [] };

  const best = Math.max(...scored.map((s) => s.score));
  const strong = scored.filter((s) => s.score >= best * 0.75);
  const seed = String(context.seed || '') + '|' + String(shot.slot || shot.subject);
  strong.sort((a, b) =>
    (recent[a.p.id] || 0) - (recent[b.p.id] || 0) ||
    hash(seed + a.p.id) - hash(seed + b.p.id));
  return {
    match: strong[0].p,
    reason: strong.length > 1 ? `Chosen from ${strong.length} strong matches, least recently used first.` : 'The only strong match.',
    shortlist: strong.map((s) => s.p.id),
  };
}

// ---- command line ----------------------------------------------------------

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const all = (name) => args.flatMap((a, i) => (a === '--' + name ? [args[i + 1]] : []));
  const one = (name, fallback) => all(name)[0] ?? fallback;
  const has = (name) => args.includes('--' + name);

  const shot = { subject: one('subject'), use: one('use'), role: one('role'), orientation: one('orientation'), space: one('space'), tone: one('tone'), people: one('people'), slot: one('slot') };
  if (!shot.subject) {
    console.error('usage: node scripts/pick-photo.mjs --subject "cafe interior" [--role hero] [--orientation landscape] [--space left] [--slot hero] [--project .] [--dry-run] [--json]');
    process.exit(2);
  }
  const project = path.resolve(one('project', '.'));
  const recordFile = path.join(project, '.designer', 'assets.json');
  const record = existsSync(recordFile) ? JSON.parse(readFileSync(recordFile, 'utf8')) : [];
  const fromCatalog = record.filter((r) => r.source === 'catalog');
  const slot = shot.slot || shot.subject;
  const previous = fromCatalog.find((r) => r.slot === slot);

  const recent = {};
  const logFile = one('log');
  if (logFile && existsSync(logFile)) for (const [id, n] of Object.entries(JSON.parse(readFileSync(logFile, 'utf8')))) recent[id] = Number(n) || 0;

  const photos = loadCatalog([BUNDLED, ...all('catalog')]);
  const result = pick(photos, shot, {
    used: fromCatalog.filter((r) => r.slot !== slot).map((r) => r.id),
    recent,
    seed: one('seed', path.basename(project)),
    previous: previous && previous.id,
  });

  if (!result.match) {
    if (has('json')) console.log(JSON.stringify({ match: null, reason: result.reason }, null, 2));
    else console.log(result.reason);
    process.exit(3);
  }

  const p = result.match;
  const dest = one('dest', 'images');
  const local = path.posix.join(dest, path.basename(p.file));
  const entry = {
    slot, file: local, kind: 'illustrative', status: 'ready', source: 'catalog', id: p.id,
    origin: p.origin, license: p.license, credit: p.creditRequired ? p.credit : '', alt: p.alt,
    width: p.width, height: p.height,
  };
  let copied = false;
  if (!has('dry-run') && !previous) {
    if (p.redistribute && !/^https?:/.test(p.file)) {
      mkdirSync(path.join(project, dest), { recursive: true });
      copyFileSync(path.join(p._dir, p.file), path.join(project, local));
      copied = true;
    } else {
      entry.status = 'needed';
      entry.note = 'The source terms do not allow this file to be copied by the skill; the host must fetch or license it.';
    }
    mkdirSync(path.dirname(recordFile), { recursive: true });
    writeFileSync(recordFile, JSON.stringify([...record, entry], null, 2) + '\n');
    if (logFile) { recent[p.id] = (recent[p.id] || 0) + 1; writeFileSync(logFile, JSON.stringify(recent, null, 2) + '\n'); }
  }

  const img = `<img src="/${local}" alt="${p.alt.replace(/"/g, '&quot;')}" width="${p.width}" height="${p.height}">`;
  if (has('json')) console.log(JSON.stringify({ match: entry, reason: result.reason, shortlist: result.shortlist, composition: p.composition, tone: p.tone, img, copied }, null, 2));
  else {
    console.log(`${p.id} — ${p.subject}`);
    console.log(`  ${result.reason}`);
    console.log(`  ${p.orientation} ${p.ratio}, ${p.width}×${p.height}; subject ${p.composition.subject}, quiet space ${p.composition.space}; ${p.tone}, ${p.temperature}`);
    console.log(`  ${p.license}${p.creditRequired ? ' — credit required: ' + p.credit : ' — no credit required (' + p.credit + ')'}`);
    console.log(`  ${previous ? 'Already in the project' : copied ? 'Copied to ' + local + ' and recorded in .designer/assets.json' : has('dry-run') ? 'Dry run: nothing copied' : 'Not copied: see the note in .designer/assets.json'}`);
    console.log(`  ${img}`);
  }
}
