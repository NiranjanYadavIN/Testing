const SVG_NS = "http://www.w3.org/2000/svg";

export function sanitizeSvgMarkup(markup: string): string {
  if (!markup.trim()) return "";

  try {
    const document = new DOMParser().parseFromString(markup, "image/svg+xml");
    if (document.getElementsByTagName("parsererror").length > 0) return "";

    const root = document.documentElement;
    if (root.localName.toLowerCase() !== "svg") return "";
    // Some valid SVG snippets omit the XML namespace declaration. Normalize those
    // snippets so the browser still treats the serialized preview as SVG.
    if (root.namespaceURI && root.namespaceURI !== SVG_NS) return "";
    if (!root.namespaceURI) root.setAttribute("xmlns", SVG_NS);

    // SVG can execute script through script elements, foreignObject, and event attributes.
    document.querySelectorAll("script, foreignObject, iframe, object, embed, animate, animateMotion, animateTransform, set").forEach(node => node.remove());

    document.querySelectorAll("*").forEach(element => {
      Array.from(element.attributes).forEach(attribute => {
        const name = attribute.name.toLowerCase();
        const value = attribute.value.trim();

        if (name.startsWith("on")) {
          element.removeAttribute(attribute.name);
          return;
        }

        if (name === "xml:base" || /url\(\s*['"]?(?!#)[^)]+\)/i.test(value)) {
          element.removeAttribute(attribute.name);
          return;
        }

        if (name === "href" || name === "xlink:href" || name === "src") {
          const safeFragment = value.startsWith("#");
          const safeRasterData = /^data:image\/(?:png|jpe?g|gif|webp);base64,/i.test(value);
          if (!safeFragment && !safeRasterData) element.removeAttribute(attribute.name);
          return;
        }

        if (name === "style" && /url\(\s*['"]?(?!#)[^)]+\)|@import|expression\s*\(/i.test(value)) {
          element.removeAttribute(attribute.name);
        }
      });
    });

    // Block external stylesheet/resource loads while retaining local SVG gradients and filters.
    document.querySelectorAll("style").forEach(style => {
      const css = style.textContent || "";
      if (/@import|url\(\s*['"]?(?!#)[^)]+\)/i.test(css)) style.remove();
    });

    return new XMLSerializer().serializeToString(root);
  } catch {
    return "";
  }
}
