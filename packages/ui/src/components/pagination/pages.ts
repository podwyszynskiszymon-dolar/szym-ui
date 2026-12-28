export type PageItem = number | "gap-start" | "gap-end";

const range = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/** Page buttons to show. The length stays constant while paging, so buttons don't jump. */
export function getPageItems(page: number, total: number, siblings = 1): PageItem[] {
  // First, last, current, both gaps, and the siblings on each side.
  const slots = siblings * 2 + 5;
  if (total <= slots) return range(1, total);

  const edge = siblings * 2 + 3;
  if (page <= siblings + 3) return [...range(1, edge), "gap-end", total];
  if (page >= total - siblings - 2) return [1, "gap-start", ...range(total - edge + 1, total)];
  return [1, "gap-start", ...range(page - siblings, page + siblings), "gap-end", total];
}
