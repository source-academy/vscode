// Lightweight Markdown → HTML helper for the VS Code Webview.
// Uses `showdown` (≈12 kB gzipped, no React peer-deps) for robust CommonMark
// conversion
// Keeps dependency surface minimal (one package)

import DOMPurify from "dompurify";
import { Converter } from "showdown";

// A singleton converter instance (Showdown initialisation is expensive)
const converter = new Converter({
  tables: true,
  simplifiedAutoLink: true,
  strikethrough: true,
  tasklists: true,
  openLinksInNewWindow: true,
});

export function markdownToHtml(markdown: string): string {
  const rawHtml = converter.makeHtml(markdown);
  // DOMPurify drops `target` by default, which openLinksInNewWindow sets.
  return DOMPurify.sanitize(rawHtml, { ADD_ATTR: ["target"] });
}

export default markdownToHtml;
