// Works out where the six objects sit, in pixels inside the hero section.
// It measures the real hero content (logo, headline, text, buttons) and keeps
// every object clear of it, so nothing is ever covered at any screen size.
//
// Order: brackets, lens, neural, chart, cube, phone.

export type Slot = { x: number; y: number; r: number };
type Rect = { l: number; t: number; r: number; b: number };

const GAP = 18;
const NAV_H = 80;

function rectOf(el: Element | null, section: DOMRect, shrinkX = 0): Rect | null {
  if (!el) return null;
  const b = el.getBoundingClientRect();
  if (!b.width || !b.height) return null;
  const sx = b.width * shrinkX;
  return { l: b.left - section.left + sx, t: b.top - section.top, r: b.right - section.left - sx, b: b.bottom - section.top };
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function overlaps(s: Slot, r: Rect) {
  return s.x + s.r + GAP > r.l && s.x - s.r - GAP < r.r && s.y + s.r + GAP > r.t && s.y - s.r - GAP < r.b;
}

// Move a slot sideways (away from the page centre) until it clears all content.
// If it can't fit inside the section, shrink it a little and try again.
function resolve(slot: Slot, rects: Rect[], W: number, H: number): Slot {
  let s = { ...slot };
  for (let attempt = 0; attempt < 8; attempt++) {
    for (let i = 0; i < 6; i++) {
      const hitRect = rects.find((r) => overlaps(s, r));
      if (!hitRect) break;
      const mid = (hitRect.l + hitRect.r) / 2;
      s.x = s.x < mid ? hitRect.l - s.r - GAP : hitRect.r + s.r + GAP;
    }
    // objects turn in 3D, so leave a little extra room at the screen edges
    const margin = 10 + s.r * 0.2;
    s.x = clamp(s.x, s.r + margin, W - s.r - margin);
    s.y = clamp(s.y, NAV_H + s.r + 8, H - s.r - margin);
    if (!rects.some((r) => overlaps(s, r))) return s;
    s = { ...slot, r: s.r * 0.88, x: slot.x, y: slot.y };
  }
  return s;
}

export function computeSlots(section: HTMLElement): Slot[] | null {
  const S = section.getBoundingClientRect();
  const W = S.width;
  const H = S.height;
  if (!W || !H) return null;

  const q = (sel: string) => section.querySelector(sel);
  // The logo image has transparent padding, so its visible mark is narrower than its box.
  const logo = rectOf(q("[data-hero-logo]"), S, 0.2);
  const lines = Array.from(section.querySelectorAll("[data-testid=text-hero-headline] span.inline-block")).map((el) => rectOf(el, S)).filter(Boolean) as Rect[];
  const badge = rectOf(q("[data-hero-badge]"), S);
  const para = rectOf(q("[data-hero-text]"), S);
  const cta = rectOf(q("[data-testid=button-hero-cta]"), S);
  const link = rectOf(q("[data-testid=link-hero-services]"), S);
  const scroll = rectOf(q("[data-hero-scroll]"), S);
  if (!logo || !lines.length || !para || !cta) return null;

  const rects = [logo, badge, ...lines, para, cta, link, scroll].filter(Boolean) as Rect[];
  const head: Rect = { l: Math.min(...lines.map((l) => l.l)), t: lines[0].t, r: Math.max(...lines.map((l) => l.r)), b: lines[lines.length - 1].b };
  const logoMid = (logo.t + logo.b) / 2;
  const headMid = (head.t + head.b) / 2;
  const ctaMid = (cta.t + cta.b) / 2;
  const contentBottom = Math.max(cta.b, link?.b ?? 0);
  const bandBottom = scroll ? scroll.t - 8 : H - 20;
  const bandMid = (contentBottom + bandBottom) / 2;
  const bandRoom = Math.max(0, (bandBottom - contentBottom) / 2 - GAP);

  let raw: Slot[];

  if (W >= 1024) {
    // Desktop: objects orbit the content in the side gutters
    const cx = W / 2;
    const spread = Math.min(cx, 800);
    const R = clamp(W * 0.055, 42, 105);
    raw = [
      { x: cx - spread * 0.62, y: logo.t + (logo.b - logo.t) * 0.38, r: R * 0.9 },
      { x: cx + spread * 0.6, y: logoMid + 12, r: R * 1.0 },
      { x: cx - spread * 0.8, y: headMid + 12, r: R * 1.15 },
      { x: cx + spread * 0.8, y: headMid + 34, r: R * 0.95 },
      { x: cx - spread * 0.62, y: ctaMid + 22, r: R * 0.72 },
      { x: cx + spread * 0.66, y: ctaMid + 4, r: R * 0.95 },
    ];
  } else if (W >= 640) {
    // Tablet: beside the logo and headline, two in the band below the buttons
    const R = clamp(W * 0.075, 36, 64);
    const bandR = Math.min(R * 0.85, bandRoom);
    raw = [
      { x: W * 0.13, y: logoMid - 30, r: R * 0.9 },
      { x: W * 0.87, y: logoMid - 6, r: R },
      { x: W * 0.09, y: headMid, r: R * 0.85 },
      { x: W * 0.91, y: headMid + 10, r: R * 0.85 },
      { x: W * 0.27, y: bandMid, r: Math.min(R * 0.72, bandRoom) },
      { x: W * 0.73, y: bandMid, r: bandR },
    ];
  } else {
    // Phone: two flank the logo, four float in a row beneath the buttons
    const R = clamp(W * 0.1, 26, 40);
    const bandR = Math.min(R * 0.9, bandRoom);
    raw = [
      { x: W * 0.11, y: logoMid - 18, r: R * 0.9 },
      { x: W * 0.89, y: logoMid + 10, r: R * 0.95 },
      { x: W * 0.14, y: bandMid - 4, r: bandR },
      { x: W * 0.38, y: bandMid + 6, r: bandR * 0.92 },
      { x: W * 0.62, y: bandMid - 2, r: bandR * 0.8 },
      { x: W * 0.86, y: bandMid + 4, r: bandR },
    ];
  }

  return raw.map((s) => resolve(s, rects, W, H));
}
