import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

// Render actual page modules, catching hook initialization/closure dependency
// errors without HTTP requests, browser effects or a newly added DOM library.
const root = fileURLToPath(new URL('../', import.meta.url));
const server = await createServer({ root, server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
const { LanguageProvider } = await server.ssrLoadModule('/src/context/LanguageContext.jsx');
const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const values = new Map([['customerId', '42'], ['role', 'CUSTOMER']]);
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
  getItem: key => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, String(value)),
  removeItem: key => values.delete(key),
} });
after(async () => {
  await server.close();
  if (originalStorage) Object.defineProperty(globalThis, 'localStorage', originalStorage);
  else delete globalThis.localStorage;
});
const pages = ['admin/AdminPayments', 'admin/AdminProducts', 'admin/AdminCategories',
  'admin/AdminCustomers', 'admin/AdminReports', 'admin/AdminDashboard', 'admin/AdminOrders',
  'staff/StaffDashboard', 'staff/StaffApprovals', 'staff/StaffTasks', 'staff/StaffProfile', 'Account', 'Orders'];
for (const page of pages) {
  test(`${page} initializes in all supported locales`, async () => {
    const { default: Page } = await server.ssrLoadModule(`/src/pages/${page}.jsx`);
    values.set('role', page.startsWith('admin/') ? 'ADMIN' : page.startsWith('staff/') ? 'STAFF' : 'CUSTOMER');
    for (const locale of ['en', 'hi', 'es']) {
      values.set('shopease.locale', locale);
      const html = renderToString(React.createElement(MemoryRouter, null,
        React.createElement(LanguageProvider, null, React.createElement(Page))));
      assert(html.length > 0, `${page}/${locale} renders content`);
    }
  });
}

const { default: ThemeSwitcher } = await server.ssrLoadModule('/src/components/ThemeSwitcher.jsx');
test('saved theme is reflected in the first render', () => {
  values.set('shopease-theme', 'ocean');
  assert.match(renderToString(React.createElement(ThemeSwitcher)), />Ocean</);
  values.delete('shopease-theme');
});
test('unknown saved themes fall back to the default', () => {
  values.set('shopease-theme', 'untrusted-theme');
  assert.match(renderToString(React.createElement(ThemeSwitcher)), />Lavender</);
  values.delete('shopease-theme');
});
test('blocked storage does not crash theme initialization', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Storage blocked'); } });
  try { assert.match(renderToString(React.createElement(ThemeSwitcher)), />Lavender</); }
  finally { Object.defineProperty(globalThis, 'localStorage', descriptor); }
});

const { default: Cart } = await server.ssrLoadModule('/src/pages/Cart.jsx');
const { CartProvider } = await server.ssrLoadModule('/src/context/CartContext.jsx');
for (const populated of [false, true]) {
  test(`cart initializes with ${populated ? 'a populated' : 'an empty'} subtotal`, () => {
    values.set('role', 'CUSTOMER'); values.set('shopease.locale', 'en');
    values.set('shopease_cart_42', JSON.stringify(populated ? [{ product: { id: 1039, name: 'Verification item', price: 100, stockQuantity: 3 }, quantity: 1 }] : []));
    try {
      const html = renderToString(React.createElement(MemoryRouter, null,
        React.createElement(LanguageProvider, null, React.createElement(CartProvider, null, React.createElement(Cart)))));
      assert(html.length > 0);
      if (populated) assert.match(html, /Verification item/);
    } finally { values.delete('shopease_cart_42'); }
  });
}
