// Light checks that drop obvious bots before a request reaches Make.com or Formspree.
// Real visitors never see the trap field and always take longer than the minimum time.

/** Name of the hidden field that people never see. Bots that fill every field fill this one too. */
export const TRAP_FIELD = 'hp_check';

/** How long the form was on screen before it was sent, in milliseconds. */
export const TIME_FIELD = 'form_ms';

export function looksLikeBot(body: Record<string, unknown>, minMs: number): boolean {
  const trap = body[TRAP_FIELD];
  if (typeof trap === 'string' && trap.trim() !== '') return true;
  const ms = body[TIME_FIELD];
  return typeof ms !== 'number' || !Number.isFinite(ms) || ms < minMs;
}

/** The first address in x-forwarded-for, which Vercel sets to the visitor's IP. */
export function visitorOf(forwardedFor: string | null): string {
  return forwardedFor?.split(',')[0].trim() || 'unknown';
}
