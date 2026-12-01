const REMOVE_ELEMENTS = [
  "script",
  "iframe",
  "frame",
  "frameset",
  "object",
  "embed",
  "applet",
  "base",
  "link",
  "foreignobject",
  "audio",
  "video",
  "source",
  "track",
  "template",
  "form",
  "animate",
  "animateTransform",
  "set",
];

const SAFE_DATA_IMAGE = /^data:image\/(?:png|jpe?g|gif|webp);base64,/i;

function isSafeResourceUrl(value: string): boolean {
  const url = value.trim();
  if (!url) return true;
  if (/^(?:javascript|vbscript):/i.test(url)) return false;
  if (/^data:/i.test(url)) return SAFE_DATA_IMAGE.test(url);
  if (/^(?:https?:|blob:|#)/i.test(url)) return true;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return false;
  return true;
}

function sanitizeCss(css: string): string {
  return css
    .replace(/@import\b[^;]*;?/gi, "")
    .replace(/expression\s*\([^)]*\)/gi, "")
    .replace(/-moz-binding\s*:[^;]+;?/gi, "")
    .replace(/url\s*\(([^)]*)\)/gi, (match, rawValue: string) => {
      const value = rawValue.trim().replace(/^(['"])(.*)\1$/, "$2");
      return /^(?:#|blob:)/i.test(value) || SAFE_DATA_IMAGE.test(value) ? match : "none";
    });
}

/**
 * Remove script-capable markup and dangerous attributes before rendering user HTML
 * in the live document for PDF capture. External image URLs can still be requested;
 * callers should disclose this to users.
 */
export function sanitizeHtmlForPdf(source: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(source, "text/html");

  const removeTags = new Set(REMOVE_ELEMENTS.map((tag) => tag.toLowerCase()));
  doc.querySelectorAll("*").forEach((node) => {
    if (removeTags.has(node.tagName.toLowerCase())) node.remove();
  });
  doc.querySelectorAll("meta[http-equiv]").forEach((node) => node.remove());

  doc.querySelectorAll("*").forEach((element) => {
    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.name.toLowerCase();
      const value = attribute.value;

      if (
        name.startsWith("on") ||
        name === "srcdoc" ||
        name === "formaction" ||
        name === "action" ||
        name === "srcset"
      ) {
        element.removeAttribute(attribute.name);
        continue;
      }

      if (name === "style") {
        element.setAttribute(attribute.name, sanitizeCss(value));
        continue;
      }

      const tagName = element.tagName.toLowerCase();
      if (["src", "href", "poster", "data", "xlink:href", "background"].includes(name)) {
        const isImageSource = name === "src" && tagName === "img";
        const isAnchor = name === "href" && tagName === "a";
        const isLocalReference = value.trim().startsWith("#");
        const allowed =
          isSafeResourceUrl(value) &&
          (isImageSource || isAnchor || isLocalReference || SAFE_DATA_IMAGE.test(value));
        if (!allowed) element.removeAttribute(attribute.name);
      }
    }

    if (element.tagName.toLowerCase() === "img") {
      element.setAttribute("referrerpolicy", "no-referrer");
    }
  });

  doc.querySelectorAll("img[src]").forEach((image) => {
    image.setAttribute("referrerpolicy", "no-referrer");
  });

  const styles = Array.from(doc.querySelectorAll("style"))
    .map((style) => sanitizeCss(style.textContent || ""))
    .filter(Boolean)
    .map((css) => `<style>${css}</style>`)
    .join("");
  doc.querySelectorAll("style").forEach((style) => style.remove());

  return styles + doc.body.innerHTML;
}

