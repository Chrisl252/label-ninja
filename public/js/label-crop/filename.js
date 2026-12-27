// Download file name for the 4x6 output. Named after the label you added, so a seller with
// several downloads in a folder can tell them apart. Pure: tested in Node.

const SIZE_TAG = { '4x6': '4x6', '100x150': '100x150mm' };
const SAMPLE_PREFIX = /^sample/i;

/** "UPS Label (3).PDF" -> "ups-label-3"; empty when nothing usable is left. */
export function slugName(name) {
  const base = String(name || '').replace(/\.[a-z0-9]{1,5}$/i, '');
  return base.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/g, '');
}

/** One source file -> "<name>-4x6.pdf"; several (or unusable names) -> "shipping-labels-4x6.pdf". */
export function outputFileName(sourceNames, size = '4x6') {
  const tag = SIZE_TAG[size] || SIZE_TAG['4x6'];
  const unique = [...new Set((sourceNames || []).filter(Boolean))];
  const slug = unique.length === 1 && !SAMPLE_PREFIX.test(unique[0]) ? slugName(unique[0]) : '';
  return `${slug || 'shipping-labels'}-${tag}.pdf`;
}
