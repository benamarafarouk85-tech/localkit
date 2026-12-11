import test from 'node:test';
import assert from 'node:assert/strict';
import { validateFiles, moveItem, safeFilename, imageDimensions } from './core.js';

test('file validation accepts the supported exact MIME types', () => {
  assert.deepEqual(validateFiles([{ name: 'a.pdf', type: 'application/pdf' }], 'pdf').map(x => x.valid), [true]);
  assert.deepEqual(validateFiles([{ name: 'a.svg', type: 'image/svg+xml' }], 'image').map(x => x.valid), [false]);
  assert.deepEqual(validateFiles([{ name: 'a.jpg', type: 'image/jpeg' }, { name: 'b.png', type: 'image/png' }], 'image').map(x => x.valid), [true, true]);
});

test('moveItem reorders without mutating its input and ignores invalid indexes', () => {
  const input = ['a', 'b', 'c']; assert.deepEqual(moveItem(input, 0, 2), ['b', 'c', 'a']); assert.deepEqual(input, ['a', 'b', 'c']); assert.deepEqual(moveItem(input, 9, 0), input);
});

test('safeFilename removes unsafe characters and has a fallback', () => {
  assert.equal(safeFilename('my report #1.pdf'), 'my-report-1.pdf'); assert.equal(safeFilename('!!!'), 'download');
});

test('image dimensions preserve aspect ratio on A4 and match image size in fit mode', () => {
  const a4 = imageDimensions(1200, 600, 595, 842); assert.equal(a4.width / a4.height, 2); assert.ok(a4.width <= 595 && a4.height <= 842);
  assert.deepEqual(imageDimensions(1200, 600, 595, 842, true), { width: 1200, height: 600, pageWidth: 1200, pageHeight: 600 });
});
