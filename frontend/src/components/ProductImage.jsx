import { useState } from 'react';
import { nextProductImage } from '../utils/productImageSources.mjs';
import { useLanguage } from '../context/LanguageContext';
export { isPlaceholderImage } from '../utils/productImageSources.mjs';

/** One reviewed photo; a failure never shows a substitute item. */
export default function ProductImage({ product, className = '', alt, priority = false }) {
  const { t } = useLanguage();
  const [failures, setFailures] = useState({ key: '', urls: [] });
  const key = JSON.stringify([product?.id, product?.name, product?.brand, product?.category, product?.imageUrl]);
  const failed = failures.key === key ? failures.urls : [];
  const shown = nextProductImage(product, failed);
  if (!shown) return <span role="img" aria-label={t('catalog.photoUnavailable')}
    className={`inline-flex items-center justify-center bg-[var(--color-surface)] text-[var(--color-text-muted)] text-xs text-center p-3 ${className}`}>
    {t('catalog.photoUnavailable')}
  </span>;
  return <img
    src={shown}
    alt={alt ?? product?.name ?? 'Product'}
    loading={priority ? 'eager' : 'lazy'}
    decoding="async"
    onError={() => { if (shown) setFailures({ key, urls: [...failed, shown] }); }}
    className={className}
  />;
}
