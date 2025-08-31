export function validatePositiveNumber(value: unknown): number | null;
export function validatePositiveNumber(value: unknown, fallback: number): number;
export function validatePositiveNumber(value: unknown, fallback?: number): number | null {
  if (Number.isNaN(Number(value))) return fallback ?? null;
  if (Number(value) < 0) return fallback ?? null;

  return Number(value);
}
