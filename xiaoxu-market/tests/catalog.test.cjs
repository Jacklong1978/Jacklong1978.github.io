const test = require('node:test');
const assert = require('node:assert/strict');
const { products, filterProducts } = require('../catalog.js');

test('returns the full product catalogue when no filters are selected', () => {
  assert.equal(filterProducts(products, {}).length, products.length);
});
test('searches Chinese product names and supplier names', () => {
  assert.deepEqual(filterProducts(products, { query: '蓝牙耳机' }).map((p) => p.id), ['p02']);
  assert.deepEqual(filterProducts(products, { query: '泉州启航' }).map((p) => p.id), ['p01']);
});
test('combines category, query, and supplier mode filters', () => {
  const result = filterProducts(products, { category: '家居日用', query: '陶瓷', mode: 'factory' });
  assert.deepEqual(result.map((p) => p.id), ['p03']);
});
test('supports stock, factory, and new-arrival views', () => {
  assert.ok(filterProducts(products, { mode: 'stock' }).every((p) => p.stock));
  assert.ok(filterProducts(products, { mode: 'factory' }).every((p) => p.factory));
  assert.ok(filterProducts(products, { mode: 'new' }).every((p) => p.isNew));
});
test('returns an empty result when no product matches', () => {
  assert.deepEqual(filterProducts(products, { query: '不存在的商品' }), []);
});