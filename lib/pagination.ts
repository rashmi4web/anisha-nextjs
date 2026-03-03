export const PAGE_SIZE = 50;

export function toInt(v: string | null | undefined, fallback: number) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

export function calcSkip(page: number) {
  return (page - 1) * PAGE_SIZE;
}
