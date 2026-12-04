'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const test = require('node:test');
const { COCO } = require('../server');

const browserData = { window: {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../public/objects.js'), 'utf8'), browserData);
const { TARGETS, ALIASES, LABEL_ID } = browserData.window;

function uniqueTargets(targets) {
  const found = new Map();
  for (const target of targets) {
    const key = target.all ? [...target.all].sort().join('+') : target.label;
    if (!found.has(key)) found.set(key, target);
  }
  return [...found.values()];
}

test('jumlah target per level dan Campur sesuai spesifikasi', () => {
  assert.equal(TARGETS.filter((target) => target.level === 1).length, 10);
  assert.equal(TARGETS.filter((target) => target.level === 2).length, 7);
  assert.equal(TARGETS.filter((target) => target.level === 3).length, 12);
  assert.equal(uniqueTargets(TARGETS).length, 29);
});

test('target memakai label COCO dan semua 80 label diterjemahkan', () => {
  assert.equal(COCO.size, 80);
  assert.deepEqual([...COCO].filter((label) => !LABEL_ID[label]), []);
  for (const target of TARGETS) {
    for (const label of target.all || [target.label]) assert.equal(COCO.has(label), true, label);
  }
});

test('tidak ada target ganda di mode Campur', () => {
  assert.equal(uniqueTargets(TARGETS).length, TARGETS.length);
});

test('alias tumbler menerima gelas kaki dan label person tetap disaring saat UI dibentuk', () => {
  assert.deepEqual([...ALIASES.cup], ['cup', 'wine glass']);
  assert.equal(LABEL_ID.person, 'orang');
});
