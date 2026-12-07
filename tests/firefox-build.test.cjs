'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { build } = require('../scripts/build-firefox.cjs');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'viburency-firefox-'));
const { folder, archive, edgeArchive, manifest } = build(out);
test.after(() => fs.rmSync(out, { recursive: true, force: true }));

test('Firefox manifest swaps the service worker for background scripts', () => {
  assert.equal(manifest.background.service_worker, undefined);
  assert.equal(manifest.background.scripts.at(-1), 'background.js');
  assert.ok(manifest.browser_specific_settings.gecko.id);
  assert.ok(fs.statSync(archive).size > 0);
});

test('Background scripts load in order without importScripts', () => {
  const listener = { addListener() {} };
  const context = vm.createContext({
    chrome: { runtime: { onInstalled: listener, onMessage: listener }, alarms: { onAlarm: listener } },
    console, setTimeout, clearTimeout, URL, AbortController, Intl
  });
  for (const file of manifest.background.scripts) {
    vm.runInContext(fs.readFileSync(path.join(folder, file), 'utf8'), context, { filename: file });
  }
});

test('Edge zip is created', () => {
  assert.ok(fs.statSync(edgeArchive).size > 0);
});
