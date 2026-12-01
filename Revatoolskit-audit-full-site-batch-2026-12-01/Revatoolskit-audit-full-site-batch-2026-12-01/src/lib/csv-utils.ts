export function detectCsvDelimiter(text: string): string {
  const candidates = [",", "\t", ";", "|"];
  const counts = new Map(candidates.map((candidate) => [candidate, 0]));
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        index += 1;
      } else {
        quoted = !quoted;
      }
      continue;
    }
    if (!quoted && (character === "\n" || character === "\r")) break;
    if (!quoted && counts.has(character)) {
      counts.set(character, (counts.get(character) || 0) + 1);
    }
  }

  return candidates.reduce((best, candidate) =>
    (counts.get(candidate) || 0) > (counts.get(best) || 0) ? candidate : best
  , ",");
}

export function parseCsv(text: string, delimiter = ","): string[][] {
  if (delimiter.length !== 1) {
    throw new Error("CSV delimiter must be one character.");
  }

  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  let closedQuote = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (index === 0 && character === "\uFEFF") continue;

    if (quoted) {
      if (character === '"') {
        if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          quoted = false;
          closedQuote = true;
        }
      } else {
        field += character;
      }
      continue;
    }

    if (character === delimiter) {
      row.push(field);
      field = "";
      closedQuote = false;
      continue;
    }

    if (character === "\n" || character === "\r") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      closedQuote = false;
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      continue;
    }

    if (character === '"' && field.length === 0 && !closedQuote) {
      quoted = true;
      continue;
    }

    if (closedQuote) {
      if (character.trim() === "") continue;
      throw new Error("Unexpected characters after a quoted CSV field.");
    }

    if (character === '"') {
      throw new Error("Unexpected quote inside an unquoted CSV field. Escape quotes by doubling them.");
    }

    field += character;
  }

  if (quoted) {
    throw new Error("CSV contains an unclosed quoted field.");
  }

  if (row.length > 0 || field.length > 0 || closedQuote || (text.length > 0 && text.endsWith(delimiter))) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

export function safeSpreadsheetCell(value: string): string {
  const leadingTrimmed = value.replace(/^[\u0000-\u0020\uFEFF]+/, "");
  const isPlainNumber = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(leadingTrimmed);
  if (!isPlainNumber && /^[=+@-]/.test(leadingTrimmed)) {
    return "'" + value;
  }
  if (/^[\u0000-\u001F\uFEFF]/.test(value)) {
    return "'" + value;
  }
  return value;
}

export function escapeCsvCell(value: string, delimiter = ",", forceQuote = false): string {
  const escaped = value.replace(/"/g, '""');
  const needsQuotes =
    forceQuote ||
    escaped.includes(delimiter) ||
    escaped.includes('"') ||
    escaped.includes("\n") ||
    escaped.includes("\r") ||
    /^\s|\s$/.test(escaped);
  return needsQuotes ? '"' + escaped + '"' : escaped;
}

export function uniqueCsvHeaders(headers: string[]): string[] {
  const used = new Set<string>();
  const counts = new Map<string, number>();

  return headers.map((rawHeader, index) => {
    const base = rawHeader.trim() || "column_" + (index + 1);
    let candidate = base;
    let suffix = counts.get(base) || 1;

    while (used.has(candidate)) {
      suffix += 1;
      candidate = base + "_" + suffix;
    }

    counts.set(base, suffix);
    used.add(candidate);
    return candidate;
  });
}
