#!/usr/bin/env node
/*
 * Designer browser check — the runner.
 *
 *   node scripts/check.mjs <url-or-html-file> [--out check.json] [--widths 1440,390] [--shots dir]
 *   node scripts/check.mjs <url-or-html-file> --capture-only --shots dir     captures only, no report
 *   node scripts/check.mjs <url-or-html-file> --only layout,focus             run some checks, not all
 *
 * Checks: layout (overflow, clipped text, images, script errors) · focus (keyboard focus) · motion (reduced motion)
 *
 * Loads the page at each width, runs scripts/browser-check.js inside it, walks the page
 * with the Tab key, and reloads it with reduced motion requested.
 *
 * Exit code: 0 no hard failures · 1 hard failures · 2 the page or a browser could not be loaded.
 *
 * Needs Playwright (`npm i -D playwright && npx playwright install chromium`). Hosts with their
 * own browser can skip this file and evaluate browser-check.js directly.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i === -1 ? fallback : args[i + 1];
};
const target = args.find((a, i) => !a.startsWith('--') && !(args[i - 1] || '').startsWith('--'));
if (!target) {
  console.error('usage: node scripts/check.mjs <url-or-html-file> [--out check.json] [--widths 1440,390] [--shots dir] [--only layout,focus,motion] [--capture-only]');
  process.exit(2);
}
const widths = String(flag('widths', '1440,390')).split(',').map(Number).filter(Boolean);
const heights = { 390: 844 };
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const captureOnly = args.includes('--capture-only');
const shots = flag('shots', captureOnly ? '.designer/shots' : null);
const CHECKS = ['layout', 'focus', 'motion'];
const only = String(flag('only', CHECKS.join(','))).split(',').map((s) => s.trim()).filter(Boolean);
const unknown = only.filter((c) => !CHECKS.includes(c));
if (unknown.length) {
  console.error(`Unknown check: ${unknown.join(', ')}. Choose from ${CHECKS.join(', ')}.`);
  process.exit(2);
}
const runs = (name) => only.includes(name);

async function loadPlaywright() {
  for (const base of [process.cwd() + '/', here + '/']) {
    for (const name of ['playwright', 'playwright-core']) {
      try { return createRequire(base)(name); } catch {}
    }
  }
  return null;
}

const pw = await loadPlaywright();
if (!pw) {
  console.error('Browser check not run: Playwright is not installed here.\n  npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const inPage = readFileSync(path.join(here, 'browser-check.js'), 'utf8');
const result = { url, checkedAt: new Date().toISOString(), widths, checks: only, failures: [], warnings: [] };
const add = (kind, width, items) => { for (const it of items) result[kind].push({ width, ...it }); };

let browser;
let launchError;
// Playwright's own Chromium first, then a Chrome or Edge already installed on the machine
for (const options of [{}, { channel: 'chrome' }, { channel: 'msedge' }]) {
  try { browser = await pw.chromium.launch(options); break; } catch (e) { launchError = launchError || e; }
}
if (!browser) {
  console.error('Browser check not run: could not start a browser.\n  ' + String(launchError.message).split('\n')[0] + '\n  npx playwright install chromium');
  process.exit(2);
}

async function open(width, reducedMotion) {
  const context = await browser.newContext({
    viewport: { width, height: heights[width] || 900 },
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  const errors = [];
  const failed = [];
  page.on('pageerror', (e) => errors.push(String(e.message).split('\n')[0]));
  page.on('requestfailed', (r) => { if (['stylesheet', 'script', 'font'].includes(r.resourceType())) failed.push(`${r.resourceType()} ${r.url().slice(0, 120)}`); });
  page.on('response', (r) => { if (r.status() >= 400 && ['stylesheet', 'script', 'font'].includes(r.request().resourceType())) failed.push(`${r.request().resourceType()} ${r.status()} ${r.url().slice(0, 120)}`); });
  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  // scroll through once so lazy images and scroll-triggered content load
  await page.evaluate(async () => {
    const step = Math.max(200, innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); }
    scrollTo({ top: 0, behavior: 'instant' }); // instant, so a page with smooth scrolling is really back at the top
    await new Promise((r) => setTimeout(r, 150));
  });
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  await page.evaluate(() => Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000); }))));
  await page.addScriptTag({ content: inPage });
  return { context, page, errors, failed };
}

try {
  for (const width of widths) {
    const { context, page, errors, failed } = await open(width, false);

    if (shots) {
      mkdirSync(shots, { recursive: true });
      // the first screen as a visitor sees it, then the whole page (a sticky header can sit oddly in the long one)
      await page.screenshot({ path: path.join(shots, `view-${width}.png`) });
      await page.screenshot({ path: path.join(shots, `page-${width}.png`), fullPage: true });
    }
    if (captureOnly) { await context.close(); continue; }

    if (runs('layout')) {
      const basic = await page.evaluate(() => window.__designerCheck.run());
      add('failures', width, basic.failures);
      add('warnings', width, basic.warnings);
      add('failures', width, [...new Set(errors)].map((m) => ({ rule: 'page-error', message: 'Uncaught script error: ' + m })));
      add('warnings', width, [...new Set(failed)].map((m) => ({ rule: 'request-failed', message: 'A resource failed to load: ' + m })));
    }

    if (runs('focus')) await focusCheck(page, width);
    await context.close();

    // reduced motion: a fresh load with the preference set
    if (runs('motion')) {
      const rm = await open(width, true);
      await rm.page.waitForTimeout(600);
      const motion = await rm.page.evaluate(() => window.__designerCheck.motion());
      add('failures', width, motion.failures);
      add('warnings', width, motion.warnings);
      await rm.context.close();
    }
  }
} catch (e) {
  console.error('Browser check not run: ' + String(e.message).split('\n')[0]);
  await browser.close();
  process.exit(2);
}
await browser.close();

async function focusCheck(page, width) {
  // keyboard focus: real Tab presses, with transitions off so the focused look is settled
  await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' });
  const total = await page.evaluate(() => window.__designerCheck.prepareFocus());
  const seen = new Set();
  const unchanged = [];
  const offscreen = [];
  const limit = Math.min(total + 5, 150);
  for (let i = 0; i < limit; i++) {
    await page.keyboard.press('Tab');
    const p = await page.evaluate(() => window.__designerCheck.probeFocus());
    if (p.none) { if (seen.size) break; continue; }
    if (seen.has(p.key)) break;
    seen.add(p.key);
    if (!p.changed) unchanged.push(p.element);
    if (p.offscreen) offscreen.push(p.element);
  }
  add('failures', width, unchanged.slice(0, 12).map((el) => ({ rule: 'focus-invisible', message: 'A control looks exactly the same when focused from the keyboard.', element: el })));
  add('warnings', width, offscreen.slice(0, 12).map((el) => ({ rule: 'focus-offscreen', message: 'Keyboard focus lands on something off screen or with no size.', element: el })));
  if (total > 0 && seen.size < Math.min(total, limit) * 0.6) {
    add('warnings', width, [{ rule: 'focus-reach', message: `Tab reached ${seen.size} of ${total} visible controls.` }]);
  }
}

if (captureOnly) {
  console.log(`Captured ${widths.map((w) => `${path.join(shots, `view-${w}.png`)} (first screen), ${path.join(shots, `page-${w}.png`)} (full page)`).join(', ')}`);
  process.exit(0);
}

const out = flag('out', null);
if (out) {
  mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  writeFileSync(out, JSON.stringify(result, null, 2) + '\n');
}

const line = (f) => `  [${f.width}px] ${f.rule}: ${f.message}${f.element ? '\n      ' + f.element : ''}${f.elements && f.elements.length ? '\n      ' + f.elements.join('\n      ') : ''}`;
console.log(`Designer browser check — ${url}\nChecks: ${only.join(', ')} at ${widths.join(', ')}px`);
console.log(`\nHard failures: ${result.failures.length}`);
for (const f of result.failures) console.log(line(f));
console.log(`\nWarnings: ${result.warnings.length}`);
for (const f of result.warnings) console.log(line(f));
if (out && existsSync(out)) console.log(`\nWritten to ${out}`);
process.exit(result.failures.length ? 1 : 0);
