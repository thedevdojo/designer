#!/usr/bin/env node
/*
 * Designer mark sheet — puts a logo mark through the tests a mark has to pass.
 *
 *   node scripts/mark-sheet.mjs <mark.svg> [more.svg ...] [--out mark-sheet.html] [--name "Site name"]
 *
 * Writes one static HTML page showing each mark at 16, 24, 32 and 64px, in its own tones and
 * flattened to a single colour, on a light and a dark background, and beside the site name.
 * Open it in a browser (or capture it) and look: a mark that does not read at 16px in one
 * colour falls back to a wordmark and an initial favicon. No dependencies.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i === -1 ? fallback : args[i + 1];
};
const files = args.filter((a, i) => a.endsWith('.svg') && !(args[i - 1] || '').startsWith('--'));
if (!files.length) {
  console.error('usage: node scripts/mark-sheet.mjs <mark.svg> [more.svg ...] [--out mark-sheet.html] [--name "Site name"]');
  process.exit(2);
}
const out = flag('out', 'mark-sheet.html');
const name = flag('name', 'Site name');

// Static geometry only: anything that could run or fetch is a reason to reject the mark.
const UNSAFE = /<\s*(script|foreignObject|image|iframe|use|style|animate|set)\b|\son\w+\s*=|href\s*=|url\s*\(|<!ENTITY/i;

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sized = (svg, px, flat) => {
  let s = svg.replace(/<\?xml[^>]*\?>|<!--[\s\S]*?-->|<title>[\s\S]*?<\/title>/g, '').trim();
  s = s.replace(/<svg\b([^>]*)>/, (m, attrs) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')} width="${px}" height="${px}" aria-hidden="true">`);
  if (flat) s = s.replace(/\s(fill-|stroke-)?opacity="[^"]*"/g, '');
  return s;
};

const sizes = [16, 24, 32, 64];
let problems = 0;
const rows = files.map((file) => {
  const svg = readFileSync(file, 'utf8');
  const label = path.basename(file);
  const notes = [];
  if (UNSAFE.test(svg)) notes.push('contains something other than static geometry (script, link, image, style or animation)');
  if (!/viewBox="/.test(svg)) notes.push('has no viewBox');
  if (/(fill|stroke|stop-color)="#|rgb\(|hsl\(/i.test(svg)) notes.push('has a colour literal; use currentColor and opacity so it works in any palette');
  if (Buffer.byteLength(svg) > 2048) notes.push(`is ${Buffer.byteLength(svg)} bytes; a mark this size is usually too detailed for 16px`);
  problems += notes.length;
  if (UNSAFE.test(svg)) return `<section><h2>${esc(label)}</h2><p class="bad">Not shown: ${esc(notes.join('; '))}.</p></section>`;
  const strip = (flat) => sizes.map((px) => `<span class="cell">${sized(svg, px, flat)}<small>${px}</small></span>`).join('');
  const panel = (cls) => `<div class="panel ${cls}">
      <div class="row"><em>as drawn</em>${strip(false)}</div>
      <div class="row"><em>one colour</em>${strip(true)}</div>
      <div class="row lockup">${sized(svg, 22, false)}<strong>${esc(name)}</strong></div>
      <div class="row tab"><span class="fav">${sized(svg, 16, true)}</span><span>${esc(name)}</span></div>
    </div>`;
  return `<section><h2>${esc(label)}</h2>${notes.length ? `<p class="bad">${esc(notes.join('; '))}.</p>` : ''}
    <div class="pair">${panel('light')}${panel('dark')}</div></section>`;
});

writeFileSync(out, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mark sheet</title>
<style>
  body{margin:0;padding:32px;font:14px/1.4 ui-sans-serif,system-ui,sans-serif;background:#f4f4f5;color:#18181b}
  h1{font-size:18px;margin:0 0 4px} p{margin:0 0 24px;color:#52525b;max-width:70ch}
  h2{font:12px ui-monospace,monospace;color:#52525b;margin:0 0 8px}
  section{margin-bottom:28px} .pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .panel{padding:20px;border-radius:10px;display:grid;gap:14px}
  .light{background:#fff;color:#18181b;border:1px solid #e4e4e7} .dark{background:#111113;color:#fafafa}
  .row{display:flex;align-items:flex-end;gap:20px} .row em{width:70px;font-style:normal;font-size:11px;opacity:.55}
  .cell{display:grid;justify-items:center;gap:4px} small{font-size:10px;opacity:.5}
  .lockup{align-items:center;gap:8px} .lockup strong{font-size:17px;letter-spacing:-.01em}
  .tab{align-items:center;gap:8px;font-size:12px;padding:6px 10px;border-radius:8px 8px 0 0;width:max-content;background:color-mix(in srgb,currentColor 8%,transparent)}
  .fav{display:grid} .bad{color:#b91c1c;margin:0 0 8px}
  @media (max-width:720px){.pair{grid-template-columns:1fr}}
</style></head><body>
<h1>Mark sheet</h1>
<p>Each mark at 16, 24, 32 and 64px, as drawn and flattened to one colour, on light and dark, beside the name and in a browser tab. Keep a mark only if the 16px one-colour version still reads as the same shape on both backgrounds.</p>
${rows.join('\n')}
</body></html>
`);
console.log(`Wrote ${out} (${files.length} mark${files.length === 1 ? '' : 's'})${problems ? `, ${problems} note${problems === 1 ? '' : 's'} to read at the top of each section` : ''}.`);
