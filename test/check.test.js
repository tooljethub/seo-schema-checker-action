'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { checkHtml } = require('../src/check');

const valid = '<!doctype html><html><head><title>Example Product Guide</title>' +
  '<meta name="description" content="A useful example product guide for testing schema checks.">' +
  '<link rel="canonical" href="https://example.com/">' +
  '<meta property="og:title" content="Example">' +
  '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"Example","offers":{"@type":"Offer","price":"9.99","priceCurrency":"USD"}}</script>' +
  '</head><body><h1>Example</h1>' + 'x'.repeat(6000) + '</body></html>';

test('valid Product schema passes', () => {
  const result = checkHtml(valid, 'https://example.com/');
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.info.schemaTypes[0], 'Product');
});

test('invalid JSON-LD fails', () => {
  const result = checkHtml('<title>Test title here</title><meta name="description" content="Description"><h1>Hi</h1><script type="application/ld+json">{bad}</script>');
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('is invalid JSON')));
});

test('missing SEO essentials fail', () => {
  const result = checkHtml('<html><body>Hello</body></html>');
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Missing <title>')));
  assert.ok(result.warnings.some((warning) => warning.includes('No JSON-LD schema found')));
});

test('FAQ questions are counted', () => {
  const html = valid.replace('</body>', '<script type="application/ld+json">{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Why?"}]}</script></body>');
  assert.equal(checkHtml(html).info.faqSchemaQuestions, 1);
});
