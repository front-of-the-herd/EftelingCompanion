/**
 * Mulberry32 seeded PRNG — deterministic random numbers from a numeric seed.
 * Same seed always produces the same sequence of floats in [0, 1).
 */
export function createSeededRandom(seed: number) {
  let s = seed
  return function (): number {
    s |= 0
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Convert a YYYY-MM-DD date string into a numeric seed. */
export function dateSeed(dateStr: string): number {
  // Strip dashes and parse as integer for a stable seed
  return parseInt(dateStr.replace(/-/g, ''), 10)
}

/** Pick a random integer in [min, max] using the given rng. */
export function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min
}

/** Pick a random element from an array using the given rng. */
export function randPick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)]
}
