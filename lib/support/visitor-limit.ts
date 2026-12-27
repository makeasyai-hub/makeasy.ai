// A light brake per visitor, kept in this server's memory. It resets when the server restarts;
// the firm limit for the whole demo is the daily cap in the Make.com scenario.
const DAY = 24 * 60 * 60 * 1000;

export function createLimiter(max: number, windowMs = DAY) {
  const seen = new Map<string, { count: number; until: number }>();
  return (visitor: string, now = Date.now()): boolean => {
    for (const [key, entry] of seen) if (entry.until <= now) seen.delete(key);
    const entry = seen.get(visitor) ?? { count: 0, until: now + windowMs };
    if (entry.count >= max) return false;
    seen.set(visitor, { ...entry, count: entry.count + 1 });
    return true;
  };
}
