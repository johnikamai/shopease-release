import test from 'node:test';
import assert from 'node:assert/strict';
import { productImageSources, nextProductImage, isPlaceholderImage } from '../src/utils/productImageSources.mjs';
import reviewed from '../src/utils/reviewedProductPhotos.json' with { type: 'json' };

test('a verified image is shared by all DTOs and ignores obsolete stored images', () => {
  const row = reviewed[0];
  assert.deepEqual(productImageSources({ ...row, imageUrl: '/images/1.jpg' }), [row.photo]);
  assert.deepEqual(productImageSources({ name: row.name, imageUrl: 'https://untrusted.example/random.jpg' }), [row.photo]);
});

test('failed approved photos never fall through to a rejected database image', () => {
  const row = { ...reviewed[0], imageUrl: '/products/laptop-c.webp' };
  assert.equal(nextProductImage(row), row.photo);
  assert.equal(nextProductImage(row, [row.photo]), null);
});

test('hidden and unknown products cannot show arbitrary stale or unsafe image URLs', () => {
  for (const imageUrl of ['/products/wireless-earbuds-1.webp','/images/12.jpg','/images/487.jpg','https://example.com/random.jpg','javascript:alert(1)','//example.com/a','data:image/svg+xml,test']) {
    assert.deepEqual(productImageSources({ name: 'Wireless Earbuds', imageUrl }), []);
  }
});

test('legacy seed files and remote placeholders are identified as rejected imagery', () => {
  assert.equal(isPlaceholderImage('/images/12.jpg'), true);
  assert.equal(isPlaceholderImage('/images/487.jpg'), true);
  assert.equal(isPlaceholderImage('https://placehold.co/600x600'), true);
  assert.equal(isPlaceholderImage(reviewed[0].photo), false);
});
