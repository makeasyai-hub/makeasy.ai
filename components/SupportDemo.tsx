"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Headset } from 'lucide-react';
import samples from '../content/support/samples.json';
import { SectionHeading } from './GridMarkers';
import { MagneticButton } from './MagneticButton';
import { BotTrap, trapValue } from './BotTrap';
import { TIME_FIELD, TRAP_FIELD } from '../lib/security/bot-guard';

type Source = { source: string; title: string; text: string };
type Draft = { subject: string; category: string; priority: string; summary: string };
type Message = { role: 'customer' | 'agent'; text: string; action?: 'answer' | 'clarify' | 'handoff'; seconds?: number };
type Ticket = Draft & { id: string; name: string };

const OWN = 'own';
const LABEL_COLOR = { answer: 'text-[#9fd8ae]', clarify: 'text-[#b5b5b5]', handoff: 'text-[#ff9a6b]' };
const PANEL = 'min-w-0 rounded-2xl bg-[#181818] border border-white/12 p-5 sm:p-7';
const FIELD = 'w-full min-w-0 rounded-lg bg-[#101010] border border-white/15 px-4 py-3 text-base text-[#f2f2f2] placeholder:text-[#808080] focus:border-[#ff6320]';
const BUBBLE = 'max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed wrap-anywhere';
const AGENT_BUBBLE = `${BUBBLE} self-start rounded-bl-sm bg-[#262626] text-[#ececec]`;
const LABELS = { answer: 'Answered from approved information', clarify: 'Asked for more detail', handoff: 'Needs a person' };

async function post(body: object) {
  const started = performance.now();
  try {
    const res = await fetch('/api/support', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(50_000),
    });
    return { ...(await res.json()), seconds: (performance.now() - started) / 1000 };
  } catch {
    return { ok: false, message: 'Could not reach the demo. Please check your connection and try again.' };
  }
}

export function SupportDemo() {
  const [business, setBusiness] = useState(samples[0].id);
  const [ownText, setOwnText] = useState('');
  const [ownReady, setOwnReady] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [sources, setSources] = useState<Source[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [contact, setContact] = useState({ name: '', email: '', ok: false });
  const [busy, setBusy] = useState<'' | 'ask' | 'ticket'>('');
  const [error, setError] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const chat = useRef(0);
  const draftShownAt = useRef(0);

  const sample = samples.find((s) => s.id === business);
  const replies = messages.filter((m) => m.role === 'agent');
  const count = (action: Message['action']) => replies.filter((m) => m.action === action).length;
  const opened = draft ? null : ticket;
  const shown = draft ?? ticket;
  const times = replies.flatMap((m) => (m.seconds === undefined ? [] : [m.seconds]));
  const average = times.length ? `${(times.reduce((sum, t) => sum + t, 0) / times.length).toFixed(1)} s` : '–';

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages, busy, draft]);
  useEffect(() => { if (draft) draftShownAt.current = Date.now(); }, [draft]);

  function restart() {
    chat.current += 1;
    setMessages([]); setSources([]); setDraft(null); setTicket(null); setQuestion(''); setError(''); setBusy('');
  }
  function choose(id: string) { restart(); setOwnReady(false); setBusiness(id); }

  async function ask(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    const current = chat.current;
    const turns = messages.map(({ role, text: said }) => ({ role, text: said }));
    setMessages((m) => [...m, { role: 'customer', text: message }]);
    setQuestion(''); setError(''); setDraft(null); setBusy('ask');
    const data = await post({ action: 'ask', business, message, turns, ownText: business === OWN ? ownText : undefined });
    if (chat.current !== current) return;
    setBusy('');
    if (!data.ok) {
      setMessages((m) => m.slice(0, -1)); setQuestion(message);
      setError(data.message ?? 'Something went wrong. Please try again.');
      return;
    }
    setMessages((m) => [...m, { role: 'agent', text: data.reply, action: data.action, seconds: data.seconds }]);
    setSources(data.sources);
    setDraft(data.ticket);
  }

  async function openTicket(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft || busy) return;
    const trap = trapValue(e.currentTarget);
    const current = chat.current;
    setBusy('ticket'); setError('');
    const lastQuestion = messages.filter((m) => m.role === 'customer').at(-1)?.text;
    const data = await post({ action: 'ticket', business, ticket: draft, question: lastQuestion, name: contact.name, email: contact.email, contactOk: contact.ok,
      [TRAP_FIELD]: trap, [TIME_FIELD]: Date.now() - draftShownAt.current });
    if (chat.current !== current) return;
    setBusy('');
    if (!data.ok) { setError(data.message ?? 'The ticket was not saved. Please try again.'); return; }
    setTicket(data); setDraft(null);
    setMessages((m) => [...m, { role: 'agent', text: `Ticket ${data.id} is open and waiting for a person, with a summary of your question. This is a demo, so nobody will reply to it.` }]);
  }

  return <section id="live-demo" data-clarity-mask="true" className="surface-carbon py-20 md:py-28 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <SectionHeading dark label="LIVE DEMO" title="Be the customer." accent="See what your team sees."
        description="These are real answers from the live agent. The businesses are samples." />

      <div role="group" aria-label="Choose a business" className="flex flex-wrap gap-2 mb-6">
        {[...samples.map((s) => [s.id, s.label]), [OWN, 'Use my own FAQs']].map(([id, label]) =>
          <button key={id} type="button" aria-pressed={business === id} onClick={() => choose(id)}
            className={`px-4 py-2.5 rounded-full text-sm border transition-colors cursor-pointer ${business === id
              ? 'bg-[#ff6320] text-[#111111] border-[#ff6320] font-semibold' : 'bg-white/[0.03] text-[#d0d0d0] border-white/15 hover:border-white/35'}`}>{label}</button>)}
      </div>

      {business === OWN && !ownReady ? <form className={`${PANEL} max-w-3xl space-y-4`} onSubmit={(e) => { e.preventDefault(); setOwnReady(true); }}>
        <label htmlFor="own-text" className="block font-display text-xl font-semibold text-[#f2f2f2]">Paste a few of your FAQs or policies</label>
        <p className="text-sm leading-relaxed text-[#b0b0b0]">Leave an empty line between topics. Make Assist will answer from this text only. Please leave out private or customer information.</p>
        <textarea id="own-text" rows={9} required minLength={40} maxLength={4000} value={ownText} onChange={(e) => setOwnText(e.target.value)} className={FIELD}
          placeholder={'Do you offer free delivery?\nYes, on orders above $50.\n\nHow do I book a call?\nUse the booking page on our website.'} />
        <MagneticButton type="submit" size="lg">Start the chat</MagneticButton>
      </form> : <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section aria-label="Customer chat" className={`${PANEL} lg:col-span-7`}>
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <span aria-hidden="true" className="w-10 h-10 rounded-lg bg-[#ff6320] text-[#111111] flex items-center justify-center"><Headset className="w-6 h-6" /></span>
            <div><b className="block font-display text-base text-[#f2f2f2]">Make Assist</b><span className="text-xs text-[#a6a6a6]">{sample ? sample.name : 'Answering from your text'}</span></div>
            {messages.length > 0 && <button type="button" onClick={restart} className="ml-auto rounded-md border border-white/20 px-3 py-2 text-xs text-[#d0d0d0] hover:border-white/45 cursor-pointer">Start again</button>}
          </div>
          <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className="h-[420px] overflow-y-auto flex flex-col gap-3 py-5 pr-1">
            <p className={AGENT_BUBBLE}>Hello! I’m an AI support assistant. What can I help you with?</p>
            {messages.map((m, i) => <div key={i} className={m.role === 'agent' ? AGENT_BUBBLE : `${BUBBLE} self-end rounded-br-sm bg-[#ff6320] text-[#111111]`}>{m.text}
              {m.action && <small data-decision={m.action} className={`block mt-2 text-xs ${LABEL_COLOR[m.action]}`}>{LABELS[m.action]} · {m.seconds?.toFixed(1)} s</small>}</div>)}
            {busy === 'ask' && <p className={`${AGENT_BUBBLE} text-[#a6a6a6]`}>Checking the approved information…</p>}
            {draft && <form onSubmit={openTicket} data-ticket-form className="relative rounded-xl border border-[#ff6320]/50 p-4 sm:p-5 space-y-3.5 text-sm text-[#e0e0e0]">
              <BotTrap />
              <b className="block font-display text-base text-[#f2f2f2]">Open a ticket for a person</b>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1.5"><span>Your name</span><input required maxLength={100} autoComplete="name" className={FIELD} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} /></label>
                <label className="block space-y-1.5"><span>Email address</span><input required type="email" maxLength={150} autoComplete="email" className={FIELD} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} /></label>
              </div>
              <label className="flex items-center gap-2.5"><input type="checkbox" className="w-4.5 h-4.5 shrink-0 accent-[#ff6320]" checked={contact.ok} onChange={(e) => setContact({ ...contact, ok: e.target.checked })} />MakeasyAI may contact me about this agent</label>
              <p className="text-xs text-[#a6a6a6]">This is a demo ticket. MakeasyAI stores it with your name and email.</p>
              <MagneticButton type="submit" disabled={busy !== ''} showArrow={busy !== 'ticket'}>{busy === 'ticket' ? 'Opening the ticket…' : 'Open the ticket'}</MagneticButton>
            </form>}
          </div>
          {error && <p role="alert" className="mb-3 p-4 rounded-xl bg-red-950/60 border border-red-400/30 text-sm text-red-200">{error}</p>}
          {!messages.length && sample && <div role="group" aria-label="Example questions" className="flex flex-wrap gap-2 mb-4">
            {sample.suggestions.map((s) => <button key={s} type="button" disabled={busy !== ''} onClick={() => ask(s)}
              className="rounded-2xl border border-white/20 bg-white/[0.04] px-3.5 py-2.5 text-left text-[13px] leading-snug text-[#e0e0e0] hover:border-[#ff6320] cursor-pointer">{s}</button>)}</div>}
          <form className="flex items-center gap-2.5" onSubmit={(e) => { e.preventDefault(); ask(question); }}>
            <label className="sr-only" htmlFor="support-question">Your question</label>
            <input id="support-question" value={question} maxLength={500} autoComplete="off" placeholder="Ask as a customer would…" className={FIELD} onChange={(e) => setQuestion(e.target.value)} />
            <button type="submit" disabled={busy !== '' || !question.trim()} className="shrink-0 rounded-lg bg-[#ff6320] px-5 py-3 text-sm font-semibold text-[#111111] hover:bg-[#ff7438] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">Send</button>
          </form>
        </section>

        <aside aria-label="What your team sees" className={`${PANEL} lg:col-span-5`}>
          <h3 className="font-display text-xl font-semibold text-[#f2f2f2] mb-4">What your team sees</h3>
          <dl className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4">
            {[['Average reply', average], ['Answered', count('answer')], ['Handed over', count('handoff')]].map(([term, value]) =>
              <div key={term} className="px-3 first:pl-0"><dt className="text-xs text-[#a6a6a6]">{term}</dt><dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#f2f2f2]">{value}</dd></div>)}
          </dl>
          <h4 className="mt-6 mb-2.5 text-sm font-semibold text-[#f2f2f2]">Source of the last reply</h4>
          {sources.length ? sources.map((s) => <details key={s.title} className="mb-2 rounded-xl border border-white/12 px-4 py-3 text-sm">
            <summary className="cursor-pointer text-[#f2f2f2]">{s.title}<span className="block text-xs text-[#a6a6a6] mt-0.5">{s.source}. Select to read it.</span></summary>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[#bdbdbd]">{s.text}</p></details>)
            : <p className="text-[13px] leading-relaxed text-[#a6a6a6]">{replies.length ? 'No approved entry was used for the last reply.' : 'Ask a question to see which approved entry the reply came from.'}</p>}
          <h4 className="mt-6 mb-2.5 text-sm font-semibold text-[#f2f2f2]">Ticket</h4>
          {shown ? <article data-ticket className="rounded-xl border border-[#ff6320]/50 p-4 wrap-anywhere">
            <div className="flex items-start justify-between gap-3 text-[13px]"><b className="text-[#ff9a6b]">{opened ? opened.id : 'Draft, not opened yet'}</b>
              <span className={`rounded-full px-2.5 py-0.5 text-xs ${shown.priority === 'High' ? 'bg-[#ff6320] text-[#111111]' : 'bg-white/10 text-[#e0e0e0]'}`}>{shown.priority}</span></div>
            <h5 className="mt-2 font-display text-lg font-semibold text-[#f2f2f2]">{shown.subject}</h5>
            <p className="mt-1 text-[13px] leading-relaxed text-[#cfcfcf]">{shown.summary}</p>
            <p className="mt-2.5 text-xs text-[#a6a6a6]">{shown.category}{opened ? ` · From ${opened.name} · Waiting for a person` : ''}</p>
          </article> : <p className="text-[13px] leading-relaxed text-[#a6a6a6]">Ask for a refund, or something the business hasn’t covered, to see a handover.</p>}
          <p className="mt-6 mb-5 pt-5 border-t border-white/10 text-[13px] leading-relaxed text-[#a6a6a6]">For your business, tickets would go to the helpdesk or inbox your team already uses.</p>
          <MagneticButton href="/contact?interest=Make%20Assist">Ask about Make Assist</MagneticButton>
        </aside>
      </div>}

      {sample && <details className="mt-6 text-sm text-[#d0d0d0]"><summary className="cursor-pointer py-2 underline underline-offset-4 hover:text-[#ff6320]">Read everything this sample agent is allowed to use</summary>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 pt-5">{sample.entries.map((e) => <article key={e.id}>
          <h4 className="font-semibold text-[#f2f2f2]">{e.title}</h4><p className="text-xs text-[#a6a6a6] mt-0.5 mb-1.5">{e.source}</p><p className="text-[13px] leading-relaxed text-[#bdbdbd]">{e.text}</p></article>)}</div></details>}
    </div>
  </section>;
}
