import { PDFDocument } from 'pdf-lib';
import QRCode from 'qrcode';
import { imageDimensions } from './core.js';

export async function mergePdfFiles(files) {
  const output = await PDFDocument.create();
  for (const file of files) {
    if (file.size > 100 * 1024 * 1024) throw new Error(`${file.name} is over the 100 MB per-file limit.`);
    const source = await PDFDocument.load(await file.arrayBuffer());
    const pages = await output.copyPages(source, source.getPageIndices());
    pages.forEach(page => output.addPage(page));
  }
  return output.save();
}

export async function imagesToPdf(files, pageSize = 'a4') {
  const output = await PDFDocument.create();
  for (const file of files) {
    if (file.size > 40 * 1024 * 1024) throw new Error(`${file.name} is over the 40 MB per-image limit.`);
    const bytes = await file.arrayBuffer();
    const embedded = file.type === 'image/png' ? await output.embedPng(bytes) : await output.embedJpg(bytes);
    const dimensions = imageDimensions(embedded.width, embedded.height, 595.28, 841.89, pageSize === 'fit');
    const page = output.addPage([dimensions.pageWidth, dimensions.pageHeight]);
    page.drawImage(embedded, { x: (dimensions.pageWidth - dimensions.width) / 2, y: (dimensions.pageHeight - dimensions.height) / 2, width: dimensions.width, height: dimensions.height });
  }
  return output.save();
}

export function qrCodeDataUrl(value, width = 512) {
  if (!value.trim()) throw new Error('Enter some text or a URL to make a QR code.');
  return QRCode.toDataURL(value, { width, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#14243a', light: '#ffffff' } });
}
