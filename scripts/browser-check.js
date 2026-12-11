/*
 * Designer browser check — the in-page half.
 *
 * Dependency-free. Evaluate this file in a rendered page (Playwright, Puppeteer,
 * a browser extension, the devtools console) and it defines `window.__designerCheck`.
 *
 *   __designerCheck.run()            -> { failures: [...], warnings: [...] }  overflow, clipped text, images
 *   __designerCheck.prepareFocus()   -> number of focusable controls (records how each looks at rest)
 *   __designerCheck.probeFocus()     -> describes the focused control and whether it looks different
 *   __designerCheck.motion()         -> { failures, warnings } for animations still running (call under reduced motion)
 *
 * Failures are defects whatever the design intends. Warnings are for a person to weigh.
 * The check has no opinion about taste.
 */
(() => {
  const MAX = 12; // findings reported per rule, so one bug does not flood the report

  const visible = (el) => {
    if (!el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) === 0) return false;
    if (s.clip !== 'auto' || (s.clipPath && s.clipPath !== 'none' && r.width <= 2)) return false; // screen-reader-only text
    return true;
  };

  const describe = (el) => {
    let d = el.tagName.toLowerCase();
    if (el.id) d += '#' + el.id;
    const cls = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.');
    if (cls) d += '.' + cls;
    const text = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '').trim().replace(/\s+/g, ' ');
    if (text) d += ' "' + text.slice(0, 48) + (text.length > 48 ? '…' : '') + '"';
    return d;
  };

  const hasOwnText = (el) => {
    for (const n of el.childNodes) if (n.nodeType === 3 && n.nodeValue.trim().length > 1) return true;
    return false;
  };

  const clipsX = (s) => /hidden|clip/.test(s.overflowX);
  const clipsY = (s) => /hidden|clip/.test(s.overflowY);

  const clippingAncestor = (el) => {
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/hidden|clip|auto|scroll/.test(s.overflowX)) return p;
    }
    return null;
  };

  function overflow(out) {
    const vw = document.documentElement.clientWidth;
    const docWide = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
    const pageScrolls = docWide > vw + 1;
    const culprits = [];
    const clipped = [];
    for (const el of document.body.querySelectorAll('*')) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right <= vw + 1) continue;
      const anc = clippingAncestor(el);
      if (!anc) culprits.push(el);
      else if (hasOwnText(el) && r.left < vw && r.right > vw + 8 && !/auto|scroll/.test(getComputedStyle(anc).overflowX)) clipped.push(el);
    }
    if (pageScrolls) {
      // report the outermost offenders only
      const top = culprits.filter((el) => !culprits.includes(el.parentElement)).slice(0, MAX);
      out.failures.push({
        rule: 'overflow',
        message: `The page scrolls sideways: content is ${docWide}px wide in a ${vw}px viewport.`,
        elements: top.map(describe),
      });
    }
    for (const el of clipped.slice(0, MAX)) {
      out.warnings.push({ rule: 'overflow-clipped', message: 'Text runs past the viewport and is cut off by an ancestor.', element: describe(el) });
    }
  }

  function clippedText(out) {
    let f = 0, w = 0;
    for (const el of document.body.querySelectorAll('*')) {
      if (!hasOwnText(el) || !visible(el)) continue;
      const s = getComputedStyle(el);
      if (s.display === 'inline') continue;
      const lh = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.2;
      const overX = clipsX(s) && el.scrollWidth > el.clientWidth + 1;
      const overY = clipsY(s) && el.scrollHeight > el.clientHeight + Math.max(4, lh * 0.5);
      if (!overX && !overY) continue;
      const ellipsis = s.textOverflow === 'ellipsis';
      const clamp = s.webkitLineClamp && s.webkitLineClamp !== 'none';
      if ((overX && ellipsis) || (overY && clamp)) {
        if (w++ < MAX) out.warnings.push({ rule: 'text-truncated', message: 'Text is truncated ' + (clamp ? 'by a line clamp.' : 'with an ellipsis.'), element: describe(el) });
      } else if (f++ < MAX) {
        out.failures.push({ rule: 'text-clipped', message: `Text is cut off by its own box (${overX ? 'sideways' : 'at the bottom'}) with no ellipsis or scroll.`, element: describe(el) });
      }
    }
  }

  function images(out) {
    const count = { broken: 0, alt: 0, size: 0, up: 0 };
    for (const img of document.images) {
      const src = img.currentSrc || img.getAttribute('src') || '';
      const label = describe(img) + (src ? ' ' + src.slice(0, 80) : '');
      if (!src) {
        if (count.broken++ < MAX) out.failures.push({ rule: 'image-broken', message: 'An <img> has no source.', element: label });
        continue;
      }
      if (img.complete && img.naturalWidth === 0) {
        if (count.broken++ < MAX) out.failures.push({ rule: 'image-broken', message: 'An image failed to load.', element: label });
        continue;
      }
      if (!img.hasAttribute('alt') && count.alt++ < MAX) out.warnings.push({ rule: 'image-alt', message: 'An <img> has no alt attribute (use alt="" when it is decorative).', element: label });
      const svg = /\.svg(\?|#|$)/i.test(src) || src.startsWith('data:image/svg');
      if (!svg && (!img.hasAttribute('width') || !img.hasAttribute('height')) && count.size++ < MAX) {
        out.warnings.push({ rule: 'image-dimensions', message: 'An <img> has no width and height attributes, so the page can jump while it loads.', element: label });
      }
      if (!svg && img.complete && visible(img)) {
        const shown = img.getBoundingClientRect().width;
        if (img.naturalWidth && shown > img.naturalWidth * 1.25 && count.up++ < MAX) {
          out.warnings.push({ rule: 'image-upscaled', message: `An image ${img.naturalWidth}px wide is shown at ${Math.round(shown)}px.`, element: label });
        }
      }
    }
  }

  // ---- keyboard focus ------------------------------------------------------

  const FOCUSABLE = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
  const rest = new WeakMap();

  const look = (el) => {
    // only properties that are actually painted count: an outline colour with no outline is not a visible change
    const pick = (s) => {
      const outline = s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0 ? 'none' : [s.outlineStyle, s.outlineWidth, s.outlineColor, s.outlineOffset].join(' ');
      const border = [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth].every((w) => parseFloat(w) === 0) ? 'none' : s.borderColor + ' ' + s.borderWidth;
      const underline = s.textDecorationLine === 'none' ? 'none' : s.textDecorationLine + ' ' + s.textDecorationColor + ' ' + s.textDecorationThickness;
      return [outline, s.boxShadow, border, s.backgroundColor, s.backgroundImage, s.color, underline, s.opacity, s.transform, s.filter].join('|');
    };
    const parts = [pick(getComputedStyle(el)), pick(getComputedStyle(el, '::before')), pick(getComputedStyle(el, '::after'))];
    // a ring is often drawn on a wrapper (focus-within) or a sibling (peer)
    for (let p = el.parentElement, i = 0; p && i < 3; p = p.parentElement, i++) parts.push(pick(getComputedStyle(p)));
    for (const sib of [el.previousElementSibling, el.nextElementSibling]) if (sib) parts.push(pick(getComputedStyle(sib)), pick(getComputedStyle(sib, '::before')), pick(getComputedStyle(sib, '::after')));
    return parts.join('||');
  };

  const focusables = () => [...document.querySelectorAll(FOCUSABLE)].filter((el) => !el.disabled && visible(el));

  function prepareFocus() {
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    const list = focusables();
    for (const el of list) rest.set(el, look(el));
    return list.length;
  }

  function probeFocus() {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement) return { none: true };
    const r = el.getBoundingClientRect();
    const known = rest.has(el);
    return {
      element: describe(el),
      known,
      changed: known ? rest.get(el) !== look(el) : true,
      offscreen: r.right < 0 || r.bottom < 0 || r.left > innerWidth || r.width < 2 || r.height < 2,
      key: (() => { if (!el.__dck) el.__dck = Math.random().toString(36).slice(2); return el.__dck; })(),
    };
  }

  // ---- reduced motion ------------------------------------------------------

  function motion() {
    const out = { failures: [], warnings: [] };
    const anims = typeof document.getAnimations === 'function' ? document.getAnimations() : [];
    let n = 0;
    for (const a of anims) {
      if (a.playState !== 'running' || !a.effect) continue;
      const t = a.effect.getComputedTiming();
      const loops = t.iterations === Infinity;
      const long = Number(t.duration) > 200;
      if (!loops && !long) continue;
      const target = a.effect.target;
      if (target && !visible(target)) continue;
      if (n++ < MAX) out.failures.push({
        rule: 'reduced-motion',
        message: `With reduced motion requested, an animation still ${loops ? 'loops' : 'runs for ' + Math.round(Number(t.duration)) + 'ms'}` + (a.animationName ? ` (${a.animationName}).` : '.'),
        element: target ? describe(target) : '(unknown)',
      });
    }
    if (getComputedStyle(document.documentElement).scrollBehavior === 'smooth') {
      out.warnings.push({ rule: 'reduced-motion-scroll', message: 'Smooth scrolling is still on with reduced motion requested.', element: 'html' });
    }
    return out;
  }

  function run() {
    const out = { failures: [], warnings: [] };
    overflow(out);
    clippedText(out);
    images(out);
    return out;
  }

  window.__designerCheck = { run, prepareFocus, probeFocus, motion, focusableCount: () => focusables().length };
})();
