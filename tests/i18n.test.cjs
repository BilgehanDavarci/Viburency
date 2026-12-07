'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({});
for (const file of ['locales-1.js', 'locales-2.js', 'locales-3.js', 'i18n.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'shared', file), 'utf8'), context, { filename: file });
}
const { VIBURENCY_KEYS: keys, VIBURENCY_LANGUAGES: languages, VIBURENCY_LOCALES: locales, resolveLanguage, createTranslator } = context;
const placeholders = line => (line.match(/\{\w+\}/g) || []).sort().join();

test('Every menu language has every line with the same placeholders', () => {
  const english = locales.en.trim().split('\n');
  assert.equal(english.length, keys.length);
  assert.deepEqual(Object.keys(locales).sort(), Array.from(languages, ([code]) => code).sort());
  for (const [code] of languages) {
    const lines = locales[code].trim().split('\n');
    assert.equal(lines.length, keys.length, `${code} has ${lines.length} lines`);
    lines.forEach((line, index) => {
      assert.ok(line.trim(), `${code}: ${keys[index]} is empty`);
      assert.equal(placeholders(line), placeholders(english[index]), `${code}: ${keys[index]} placeholders`);
    });
  }
});

test('Language choice falls back to the browser language, then English', () => {
  assert.equal(resolveLanguage('de', 'fr-FR'), 'de');
  assert.equal(resolveLanguage(undefined, 'pt-BR'), 'pt');
  assert.equal(resolveLanguage(undefined, 'nn-NO'), 'nb');
  assert.equal(resolveLanguage(undefined, 'iw'), 'he');
  assert.equal(resolveLanguage(undefined, 'kmr'), 'ku');
  assert.equal(resolveLanguage(undefined, 'eu-ES'), 'eu');
  assert.equal(resolveLanguage(undefined, 'xx'), 'en');
});

test('Language list tags are short codes', () => {
  assert.equal(context.languageTag('en'), 'ENG');
  assert.equal(context.languageTag('tr'), 'TR');
});

test('Placeholders are filled in', () => {
  assert.equal(createTranslator('en')('convertToCode', { code: 'EUR' }), 'Convert to EUR');
  assert.equal(createTranslator('de')('convertToCode', { code: 'EUR' }), 'In EUR umrechnen');
});
