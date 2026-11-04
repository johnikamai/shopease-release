import reviewed from './reviewedProductPhotos.json' with { type: 'json' };

// Exact identities only: a name suffix is not evidence of a matching SKU.
export function normalizePhotoName(value) {
  let name = String(value || '').trim().normalize('NFC');
  for (let attempt = 0; attempt < 2; attempt++) {
    if (!/[\u00c2\u00c3]/.test(name) || [...name].some(c => c.codePointAt(0) > 255)) break;
    try {
      const decoded = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(name, c => c.charCodeAt(0)));
      if (decoded === name) break;
      name = decoded.normalize('NFC');
    } catch { break; }
  }
  return name;
}
const byName = new Map(reviewed.map(row => [normalizePhotoName(row.name), row]));

export function productPhotoReview(product) {
  if (!product) return null;
  const row = byName.get(normalizePhotoName(product.name));
  if (!row) return null;
  if (product.id != null && Number(product.id) !== row.id) return null;
  // Partial recommendation DTOs omit brand/category. When supplied, both must
  // match. Reusing a name with different metadata requires another review.
  if (product.brand != null && normalizePhotoName(product.brand) !== normalizePhotoName(row.brand)) return null;
  if (product.category != null && normalizePhotoName(product.category) !== normalizePhotoName(row.category)) return null;
  return row;
}

export function productPhoto(product) {
  return productPhotoReview(product)?.photo || null;
}
