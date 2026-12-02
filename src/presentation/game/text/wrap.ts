/** Greedy word wrap for fixed-width text. Honours explicit newlines and hard-splits overlong words. */
export function wrapText(text: string, maxChars: number): string[] {
  if (!Number.isInteger(maxChars) || maxChars < 1)
    throw new RangeError(`Invalid width: ${maxChars}`);
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.split(" ").filter((w) => w.length > 0)) {
      let remaining = word;
      while (remaining.length > maxChars) {
        if (line) lines.push(line);
        lines.push(remaining.slice(0, maxChars));
        remaining = remaining.slice(maxChars);
        line = "";
      }
      if (!line) line = remaining;
      else if (line.length + 1 + remaining.length <= maxChars) line += ` ${remaining}`;
      else {
        lines.push(line);
        line = remaining;
      }
    }
    lines.push(line);
  }
  return lines;
}

export function paginate<T>(items: readonly T[], perPage: number): T[][] {
  if (!Number.isInteger(perPage) || perPage < 1)
    throw new RangeError(`Invalid page size: ${perPage}`);
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += perPage) pages.push(items.slice(i, i + perPage));
  return pages;
}
