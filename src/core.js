export const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png']);
export const ACCEPTED_PDF_TYPE = 'application/pdf';

export function validateFiles(files, type) {
  const allowed = type === 'pdf' ? [ACCEPTED_PDF_TYPE] : [...ACCEPTED_IMAGE_TYPES];
  return [...files].map(file => ({ file, valid: allowed.includes(file.type) }));
}

export function moveItem(items, from, to) {
  if (from < 0 || to < 0 || from >= items.length || to >= items.length) return [...items];
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function safeFilename(name) {
  return name.replace(/[^a-z0-9._-]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 100) || 'download';
}

export function imageDimensions(width, height, pageWidth, pageHeight, fit = false) {
  if (fit) return { width, height, pageWidth: width, pageHeight: height };
  const scale = Math.min(pageWidth / width, pageHeight / height);
  return { width: width * scale, height: height * scale, pageWidth, pageHeight };
}
