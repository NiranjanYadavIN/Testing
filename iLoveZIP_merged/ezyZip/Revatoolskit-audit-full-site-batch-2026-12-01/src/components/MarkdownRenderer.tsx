import React from "react";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Simple, ultra-clean and high-performance custom markdown renderer.
  // It handles:
  // - ## Header (h2)
  // - ### Header (h3)
  // - **Bold Text** (strong)
  // - `code` (code)
  // - Bullet lists starting with "- " or "* " (ul, li)
  // - Standard paragraphs (p)
  // This generates physical HTML tags (<h2>, <h3>, <strong>) which is 100% perfect for Google SEO Crawlers.

  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];

  const flushList = (key: number) => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`list-${key}`} className="list-disc pl-6 my-4 space-y-2 text-slate-600 text-sm md:text-base leading-relaxed">
          {currentList.map((item, idx) => (
            <li key={idx}>
              {parseInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  // Parses inline elements **bold** and `code`
  const parseInlineMarkdown = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let stateText = text;
    let index = 0;

    while (stateText.length > 0) {
      const boldMatch = stateText.match(/\*\*(.*?)\*\*/);
      const codeMatch = stateText.match(/`(.*?)`/);

      const boldIndex = boldMatch && boldMatch.index !== undefined ? boldMatch.index : -1;
      const codeIndex = codeMatch && codeMatch.index !== undefined ? codeMatch.index : -1;

      // Determine which tag comes first
      if (boldIndex !== -1 && (codeIndex === -1 || boldIndex < codeIndex)) {
        // Handle bold
        if (boldIndex > 0) {
          parts.push(<span key={index++}>{stateText.substring(0, boldIndex)}</span>);
        }
        parts.push(
          <strong key={index++} className="font-bold text-slate-900">
            {boldMatch ? boldMatch[1] : ""}
          </strong>
        );
        stateText = stateText.substring(boldIndex + (boldMatch ? boldMatch[0].length : 0));
      } else if (codeIndex !== -1) {
        // Handle code backticks
        if (codeIndex > 0) {
          parts.push(<span key={index++}>{stateText.substring(0, codeIndex)}</span>);
        }
        parts.push(
          <code key={index++} className="bg-slate-100 text-amber-750 px-1.5 py-0.5 rounded-md font-mono text-xs md:text-sm font-semibold border border-slate-200">
            {codeMatch ? codeMatch[1] : ""}
          </code>
        );
        stateText = stateText.substring(codeIndex + (codeMatch ? codeMatch[0].length : 0));
      } else {
        // No inline tags left
        parts.push(<span key={index++}>{stateText}</span>);
        break;
      }
    }

    return parts;
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Check header 3 (###)
    if (trimmed.startsWith("### ")) {
      flushList(index);
      const headerText = trimmed.replace("### ", "");
      elements.push(
        <h3 key={index} className="text-xl font-display font-bold text-slate-900 mt-8 mb-3">
          {parseInlineMarkdown(headerText)}
        </h3>
      );
    }
    // Check header 2 (##)
    else if (trimmed.startsWith("## ")) {
      flushList(index);
      const headerText = trimmed.replace("## ", "");
      elements.push(
        <h2 key={index} className="text-2xl font-display font-bold text-slate-900 mt-10 mb-4 border-b border-slate-100 pb-2">
          {parseInlineMarkdown(headerText)}
        </h2>
      );
    }
    // Check list item (- or *)
    else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const listItemText = trimmed.substring(2);
      currentList.push(listItemText);
    }
    // Check numbered list items (e.g. 1. )
    else if (/^\d+\.\s/.test(trimmed)) {
      flushList(index);
      const match = trimmed.match(/^(\d+)\.\s(.*)/);
      if (match) {
        elements.push(
          <div key={index} className="flex items-start space-x-3 my-4 pl-2">
            <span className="font-mono text-sm font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
              {match[1]}.
            </span>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed">
              {parseInlineMarkdown(match[2])}
            </p>
          </div>
        );
      }
    }
    // Empty line counts as margin split
    else if (trimmed === "") {
      flushList(index);
    }
    // Standard paragraph
    else {
      flushList(index);
      elements.push(
        <p key={index} className="text-slate-600 text-sm md:text-base leading-relaxed my-3">
          {parseInlineMarkdown(trimmed)}
        </p>
      );
    }
  });

  // Final list cleanup
  flushList(lines.length);

  return <div className="space-y-2">{elements}</div>;
}
