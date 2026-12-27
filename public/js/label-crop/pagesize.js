// Is this page already a shipping label, rather than a letter or A4 page with a label on it?
// Such pages are kept whole: trimming to the ink would cut the address off a label that has no
// border. Pure: tested in Node.

const PT = 72;
const MAX_SHORT_IN = 4.5; // 4 x 6, 4 x 6.75 and 100 x 150 mm label stock
const MIN_SHORT_IN = 3.5;
const MAX_LONG_IN = 7;
const MIN_LONG_IN = 5.5;
const LABEL_ASPECT = 2 / 3;
const ASPECT_SLACK = 0.02; // letter is 0.773 and A4 is 0.707, both well outside

/** kind 'pdf' measures in points; images have no real size, so only their shape is checked. */
export function isLabelSized(kind, w, h) {
  const short = Math.min(w, h), long = Math.max(w, h);
  if (!(short > 0)) return false;
  if (kind !== 'pdf') return Math.abs(short / long - LABEL_ASPECT) <= ASPECT_SLACK;
  return short >= MIN_SHORT_IN * PT && short <= MAX_SHORT_IN * PT && long >= MIN_LONG_IN * PT && long <= MAX_LONG_IN * PT;
}

/** The single-label plan for a page, or null when the normal crop planning should run.
 *  detect() is only called for images. */
export function wholePagePlan(kind, w, h, detect) {
  if (!isLabelSized(kind, w, h)) return null;
  // A picture may be a screenshot that happens to have this shape: trust a border if there is one.
  if (kind !== 'pdf' && detect()?.method === 'frame') return null;
  const full = { x: 0, y: 0, w: 1, h: 1 };
  return [{ role: 'label', rect: full, auto: { ...full }, note: 'already label size', slot: 1, slots: 1 }];
}
