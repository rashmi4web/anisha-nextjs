export function parseMultiValueTextarea(input: string): string[] {
  if (!input) return [];
  return input
    .split(/[\n,]+/g) // comma OR newline
    .map(s => s.trim())
    .filter(Boolean);
}

export function uniqueStrings(values: string[]): string[] {
  return Array.from(new Set(values.map(v => v.trim()).filter(Boolean)));
}
