// Lightweight Markdown → HTML helper for the VS Code Webview.
// Uses `showdown` (≈12 kB gzipped, no React peer-deps) for robust CommonMark
// conversion
// Keeps dependency surface minimal (one package)

import sanitizeHtml from "sanitize-html";
import { Converter } from "showdown";

// A singleton converter instance (Showdown initialisation is expensive)
const converter = new Converter({
  tables: true,
  simplifiedAutoLink: true,
  strikethrough: true,
  tasklists: true,
  openLinksInNewWindow: true,
});

// This runs in the extension host, which has no DOM.
const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: [...sanitizeHtml.defaults.allowedTags, "img", "input", "del"],
  allowedAttributes: {
    ...sanitizeHtml.defaults.allowedAttributes,
    a: ["href", "name", "target", "rel"],
    code: ["class"],
    input: ["type", "checked", "disabled"],
    th: ["style"],
    td: ["style"],
    li: ["style"],
  },
  allowedStyles: {
    "*": {
      "text-align": [/^(left|center|right)$/],
      "list-style-type": [/^none$/],
    },
  },
};

export function markdownToHtml(markdown: string): string {
  return sanitizeHtml(converter.makeHtml(markdown), sanitizeOptions);
}

export default markdownToHtml;
