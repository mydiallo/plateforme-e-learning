import { toPng } from 'html-to-image';
import html2canvas from 'html2canvas';

/**
 * Generates a crisp Retina (2x) PNG data URL from a dedicated white-background report node.
 * Uses html-to-image first and cleanly falls back to html2canvas if needed.
 */
export async function captureReportPngDataUrl(element: HTMLElement): Promise<string> {
  // Ensure fonts and layout settled before capture
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  try {
    const dataUrl = await toPng(element, {
      pixelRatio: 2,
      backgroundColor: '#FFFFFF',
      cacheBust: true,
      skipFonts: true,
      style: {
        margin: '0',
        boxShadow: 'none',
      },
    });
    if (dataUrl && dataUrl.startsWith('data:image/png;base64,')) {
      return dataUrl;
    }
    throw new Error('Invalid PNG output from html-to-image');
  } catch (primaryErr) {
    console.warn('html-to-image fallback triggered:', primaryErr);
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#FFFFFF',
      useCORS: true,
      logging: false,
    });
    return canvas.toDataURL('image/png', 1.0);
  }
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

export function buildReportFilename(shortCode: string, completedAt?: string): string {
  const dateObj = completedAt ? new Date(completedAt) : new Date();
  const dateStr = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(
    dateObj.getDate()
  ).padStart(2, '0')}`;
  return `resultat-${shortCode.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${dateStr}.png`;
}

export async function downloadReportPng(
  element: HTMLElement,
  shortCode: string,
  completedAt?: string
): Promise<string> {
  const dataUrl = await captureReportPngDataUrl(element);
  const filename = buildReportFilename(shortCode, completedAt);
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return filename;
}

export async function copyReportPngToClipboard(element: HTMLElement): Promise<boolean> {
  const dataUrl = await captureReportPngDataUrl(element);
  const blob = await dataUrlToBlob(dataUrl);
  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard && navigator.clipboard.write) {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  }
  return false;
}
