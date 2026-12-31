import { randomInt } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { buildContent, checkDecision, findBusiness, MAX_MESSAGE, readContact, readTicket, readTurns } from '../../../lib/support/agent';
import { callMakeAssist, makeAssistKey } from '../../../lib/support/make-assist';
import { createLimiter } from '../../../lib/support/visitor-limit';
import { looksLikeBot, visitorOf } from '../../../lib/security/bot-guard';

const mayAsk = createLimiter(20);
const mayOpenTicket = createLimiter(4);
const fail = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });
// Typing a name and an email takes longer than this, even with autofill.
const MIN_TICKET_MS = 1500;
const LIMIT = 'You have reached today’s limit for this free demo. Talk to us to see it with your own business.';

export async function POST(req: NextRequest) {
  if (!makeAssistKey()) {
    console.error('MAKE_ASSIST_KEY is not set');
    return fail('The live demo is unavailable right now. Please contact us to see Make Assist.', 503);
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (typeof body !== 'object' || body === null) throw new Error('Not an object');
  } catch {
    return fail('That request could not be read.', 400);
  }
  const visitor = visitorOf(req.headers.get('x-forwarded-for'));
  try {
    if (body.action === 'ask') return await ask(body, visitor);
    if (body.action === 'ticket') return await openTicket(body, visitor);
    return fail('Unknown request.', 400);
  } catch (error) {
    console.error('Make Assist demo failed', error);
    return fail('The demo could not reach the support agent. Please try again in a moment.', 502);
  }
}

async function ask(body: Record<string, unknown>, visitor: string) {
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > MAX_MESSAGE) return fail(`Please write a question of up to ${MAX_MESSAGE} characters.`, 400);
  const business = findBusiness(body.business, body.ownText);
  if (!business) return fail('Please choose a sample business, or paste at least a few lines of your own FAQs.', 400);
  if (!mayAsk(visitor)) return fail(LIMIT, 429);
  const turns = readTurns(body.turns);
  // Make places this string in the AI request as it is, so it has to be valid JSON already.
  const data = await callMakeAssist({ action: 'ask', content_json: JSON.stringify(buildContent(business, turns, message)) });
  if (data.reason === 'demo_busy') return fail(LIMIT, 429);
  const decision = checkDecision(data.result, business, turns, message);
  if (!decision) throw new Error('The agent sent no usable decision');
  return NextResponse.json({ ok: true, ...decision });
}

async function openTicket(body: Record<string, unknown>, visitor: string) {
  if (looksLikeBot(body, MIN_TICKET_MS)) return fail('Please try again.', 400);
  const contact = readContact(body);
  if (!contact) return fail('Please enter your name and a valid email address.', 400);
  if (!mayOpenTicket(visitor)) return fail(LIMIT, 429);
  const ticket = readTicket(body.ticket);
  const own = body.business === 'own';
  const business = own ? 'Visitor’s own FAQs' : findBusiness(body.business, '')?.name;
  if (!business) return fail('Please choose a sample business.', 400);
  const id = `MA-${randomInt(100000, 1000000)}`;
  const data = await callMakeAssist({
    action: 'ticket', ticket_id: id, business, customer_name: contact.name, customer_email: contact.email, ...ticket,
    question: typeof body.question === 'string' ? body.question.trim().slice(0, MAX_MESSAGE) : '',
    contact_ok: body.contactOk === true ? 'Yes' : 'No',
    // Addresses at example.com can never be a real enquiry, so our own tests stay out of the lead sheet.
    test_label: /@example\.com$/i.test(contact.email) ? 'TEST, no row' : '',
  });
  if (data.saved !== true) throw new Error('The ticket was not saved');
  return NextResponse.json({ ok: true, id, ...ticket, name: contact.name });
}
