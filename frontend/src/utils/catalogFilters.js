export function matchesCatalogCategory(product, selected) {
  if (selected === 'All' || product.category === selected) return true;
  const subcategory = String(product.specifications || '').match(/(?:^|[,|])\s*Subcategory:\s*([^,|]+)/i)?.[1]?.trim();
  return Boolean(subcategory && subcategory.toLowerCase() === selected.toLowerCase());
}
