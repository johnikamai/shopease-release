import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesCatalogCategory } from '../src/utils/catalogFilters.js';
test('Fashion filtering never includes another category just because specifications list a subcategory', () => {
  const automotive={category:'Automotive',specifications:'Category: Automotive, Subcategory: Car Detailing, Brand: 3M'};
  assert.equal(matchesCatalogCategory(automotive,'Fashion'),false);
  assert.equal(matchesCatalogCategory(automotive,'Automotive'),true);
  assert.equal(matchesCatalogCategory(automotive,'Car Detailing'),true);
  assert.equal(matchesCatalogCategory(automotive,'Car'),false);
  assert.equal(matchesCatalogCategory({category:'Fashion',specifications:'Subcategory: Dresses | Brand: Example'},'Dresses'),true);
});
