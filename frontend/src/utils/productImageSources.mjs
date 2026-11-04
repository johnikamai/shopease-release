import { productPhoto } from './productPhoto.mjs';

export function isPlaceholderImage(url) {
  if (typeof url !== 'string' || !url.trim()) return true;
  if (/^https?:\/\/(?:www\.)?(?:placehold\.co|via\.placeholder\.com)(?:\/|$)/i.test(url)) return true;
  return /^\/?images\/\d+\.(?:jpe?g|png|webp)$/i.test(url);
}

export function productImageSources(product) {
  const photo = productPhoto(product);
  // Stored URLs never resurrect a rejected, arbitrary or different-item image.
  return photo ? [photo] : [];
}

export function nextProductImage(product, failed = []) {
  return productImageSources(product).find(url => !failed.includes(url)) || null;
}
