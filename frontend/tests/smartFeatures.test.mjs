import test from 'node:test';
import assert from 'node:assert/strict';
import { pixelDescriptor, imageDistance } from '../src/utils/visualPixels.js';
import { generateComparisonVerdict } from '../src/utils/comparisonVerdict.js';
import { buildProductBundle } from '../src/utils/bundleEngine.js';

test('identical image pixels rank ahead of different colours without name or category input', () => {
  const red = pixelDescriptor(Uint8Array.from([255,0,0,255,255,0,0,255]));
  const blue = pixelDescriptor(Uint8Array.from([0,0,255,255,0,0,255,255]));
  assert.equal(imageDistance(red,red),0);
  assert(imageDistance(red,blue)>0.5);
});
test('transparency is composited consistently with the white canvas background', () => {
  const transparent = pixelDescriptor(Uint8Array.from([0,0,0,0]));
  const white = pixelDescriptor(Uint8Array.from([255,255,255,255]));
  assert.equal(imageDistance(transparent,white),0);
});
test('comparison uses actual recorded reviews rather than inventing an unrated score', () => {
  const result = generateComparisonVerdict([{id:1,name:'Budget',price:100},{id:2,name:'Rated',price:200,averageRating:4,reviewCount:2}]);
  assert.equal(result.bestPriceProduct.id,1);
  assert.equal(result.topPerf.id,2);
  assert.equal(result.bestValue.id,2);
});
test('comparison handles missing prices and ratings honestly', () => {
  const result=generateComparisonVerdict([{id:1,name:'A'},{id:2,name:'B'}]);
  assert.equal(result.bestPriceProduct,null);
  assert.equal(result.topPerf,null);
  assert.match(result.summary,/no recorded customer ratings/i);
});

test('bundle suggestions do not substitute an unrelated SSD for a missing phone charger', () => {
  const phone={id:1039,name:'Samsung Galaxy S24',category:'Mobiles',price:74999,stockQuantity:4};
  const ssd={id:1045,name:'Samsung 980 PRO SSD 1TB',category:'Electronics',price:12499,stockQuantity:4};
  assert.equal(buildProductBundle(phone,[phone,ssd]),null);
});

test('a named in-stock accessory can form a bundle without certifying compatibility', () => {
  const phone={id:1,name:'Recorded phone',category:'Mobiles',price:100,stockQuantity:2};
  const charger={id:2,name:'USB-C charger',category:'Electronics',price:20,stockQuantity:2};
  const bundle=buildProductBundle(phone,[phone,charger]);
  assert.deepEqual(bundle.allItems.map(p=>p.id),[1,2]);
  assert.equal(bundle.bundleDiscount,6);assert.equal(bundle.bundlePrice,114);
  assert.equal(buildProductBundle(phone,[phone,{...charger,stockQuantity:0}]),null);
});
