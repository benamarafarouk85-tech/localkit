import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { mergePdfFiles, imagesToPdf, qrCodeDataUrl } from './generate.js';

const asFile = (name, type, bytes) => new File([bytes], name, { type });

test('PDF merger combines pages from separate PDFs', async () => {
  const a = await PDFDocument.create(); a.addPage([100, 200]);
  const b = await PDFDocument.create(); b.addPage([200, 300]); b.addPage([300, 400]);
  const mergedBytes = await mergePdfFiles([asFile('a.pdf', 'application/pdf', await a.save()), asFile('b.pdf', 'application/pdf', await b.save())]);
  const merged = await PDFDocument.load(mergedBytes);
  assert.equal(merged.getPageCount(), 3);
  assert.deepEqual(merged.getPages().map(page => page.getSize()), [{ width: 100, height: 200 }, { width: 200, height: 300 }, { width: 300, height: 400 }]);
});

test('image converter produces A4 or fit-sized PDF pages', async () => {
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXioAAAAASUVORK5CYII=', 'base64');
  for (const [size, expected] of [['a4', [595.28, 841.89]], ['fit', [1, 1]]]) {
    const bytes = await imagesToPdf([asFile('pixel.png', 'image/png', png)], size);
    const pdf = await PDFDocument.load(bytes); const page = pdf.getPage(0).getSize();
    assert.ok(Math.abs(page.width - expected[0]) < 0.1);
    assert.ok(Math.abs(page.height - expected[1]) < 0.1);
  }
});

test('QR generator returns a PNG data URL and rejects empty content', async () => {
  const data = await qrCodeDataUrl('https://example.com', 128);
  assert.match(data, /^data:image\/png;base64,/);
  assert.throws(() => qrCodeDataUrl('   '), /Enter some text/);
});
