export function parsePdfPageRanges(input: string, pageCount: number): number[] {
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    throw new Error("The PDF has no readable pages.");
  }
  if (!input.trim()) {
    throw new Error("Enter at least one page number or range.");
  }

  const selected = new Set<number>();
  const tokens = input.split(",");

  for (const rawToken of tokens) {
    const token = rawToken.trim();
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(token);
    if (!match) {
      throw new Error("Invalid page range: " + token + ". Use formats such as 1-3, 5, 8-10.");
    }

    const start = Number(match[1]);
    const end = match[2] === undefined ? start : Number(match[2]);
    if (
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < 1 ||
      end > pageCount ||
      start > end
    ) {
      throw new Error("Page range is outside the PDF or has a reversed range: " + token);
    }

    for (let page = start; page <= end; page += 1) {
      selected.add(page);
    }
  }

  return Array.from(selected).sort((a, b) => a - b);
}

export function getPdfBaseName(fileName: string): string {
  return fileName.replace(/\.pdf$/i, "");
}
