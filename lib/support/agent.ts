import samples from '../../content/support/samples.json' with { type: 'json' };

// Rules for the Make Assist demo that do not depend on the AI model: what it is
// allowed to read, and what happens to a reply the approved entries do not back up.

export type Entry = { id: string; source: string; title: string; text: string };
export type Turn = { role: 'customer' | 'agent'; text: string };
export type TicketDraft = { subject: string; category: string; priority: string; summary: string };
export type Decision = {
  action: 'answer' | 'clarify' | 'handoff';
  reply: string;
  sources: { source: string; title: string; text: string }[];
  ticket: TicketDraft | null;
};
type Business = { name: string; about: string; entries: Entry[] };

export const OWN_BUSINESS = 'own';
export const MAX_OWN_TEXT = 4000;
export const MAX_MESSAGE = 500;
const MAX_TURNS = 8;
const CATEGORIES = ['Order', 'Billing', 'Account', 'Technical', 'Product', 'Course', 'Complaint', 'Other'];
const PRIORITIES = ['High', 'Normal', 'Low'];
const UNSUPPORTED_REPLY = 'I don’t have approved information that answers that, so I don’t want to guess. I can open a ticket and a person will take it from here.';

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Splits pasted FAQs into entries at blank lines. The first line of each block is its title. */
export function splitOwnText(own: string): Entry[] {
  return own.slice(0, MAX_OWN_TEXT).split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean)
    .map((block, i) => ({ id: `own-${i + 1}`, source: 'Your text', title: block.split('\n')[0].slice(0, 80), text: block }));
}

export function findBusiness(id: unknown, ownText: unknown): Business | null {
  if (id === OWN_BUSINESS) {
    const own = text(ownText, MAX_OWN_TEXT);
    if (own.length < 40) return null;
    return { name: 'Visitor’s own business', about: 'The business described in the approved information.', entries: splitOwnText(own) };
  }
  return samples.find((s) => s.id === id) ?? null;
}

export function readTurns(value: unknown): Turn[] {
  if (!Array.isArray(value)) return [];
  return value.slice(-MAX_TURNS).flatMap((turn): Turn[] => {
    const said = text(turn?.text, 600);
    return said && (turn.role === 'customer' || turn.role === 'agent') ? [{ role: turn.role, text: said }] : [];
  });
}

export function buildContent(business: Business, turns: Turn[], message: string): string {
  const entries = business.entries.map((e) => `[${e.id}] ${e.title} (${e.source})\n${e.text}`).join('\n\n');
  const history = turns.map((t) => `${t.role === 'customer' ? 'Customer' : 'Agent'}: ${t.text}`).join('\n') || 'None yet.';
  return `BUSINESS: ${business.name}. ${business.about}\n\nAPPROVED INFORMATION\n${entries}\n\nCONVERSATION SO FAR\n${history}\n\nCUSTOMER MESSAGE\n${message}`;
}

const numbersIn = (value: string) => (value.replace(/(\d),(?=\d{3})/g, '$1').match(/\d+(?:\.\d+)?/g) ?? []).map(Number);

/** Turns the model's raw output into a decision, handing over whenever an answer is not backed up. */
export function checkDecision(raw: unknown, business: Business, turns: Turn[], message: string): Decision | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const data = raw as Record<string, unknown>;
  const reply = text(data.reply, 900);
  if (!reply || !['answer', 'clarify', 'handoff'].includes(data.action as string)) return null;
  const ids = Array.isArray(data.source_ids) ? data.source_ids : [];
  const used = business.entries.filter((e) => ids.includes(e.id));
  const said = [...turns.filter((t) => t.role === 'customer').map((t) => t.text), message].join('\n');
  const known = new Set(numbersIn(`${used.map((e) => `${e.title}\n${e.text}`).join('\n')}\n${said}`));
  const backedUp = numbersIn(reply).every((n) => known.has(n)) && (data.action !== 'answer' || used.length > 0);
  const action = backedUp ? (data.action as Decision['action']) : 'handoff';
  const draft = (typeof data.ticket === 'object' && data.ticket !== null ? data.ticket : {}) as Record<string, unknown>;
  return {
    action,
    reply: backedUp ? reply : UNSUPPORTED_REPLY,
    sources: backedUp ? used.map(({ source, title, text: body }) => ({ source, title, text: body })) : [],
    ticket: action === 'handoff' ? readTicket({ ...draft, subject: draft.subject || message.slice(0, 60), summary: text(draft.summary, 500) || `Customer asked: ${message}` }) : null,
  };
}

export function readTicket(value: unknown): TicketDraft {
  const draft = (typeof value === 'object' && value !== null ? value : {}) as Record<string, unknown>;
  return {
    subject: text(draft.subject, 90) || 'Customer needs a person',
    category: CATEGORIES.includes(draft.category as string) ? (draft.category as string) : 'Other',
    priority: PRIORITIES.includes(draft.priority as string) ? (draft.priority as string) : 'Normal',
    summary: text(draft.summary, 500),
  };
}

export function readContact(body: Record<string, unknown>) {
  const name = text(body.name, 100);
  const email = text(body.email, 150);
  return name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { name, email } : null;
}
