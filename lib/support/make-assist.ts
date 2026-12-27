// Make.com scenario "Makeasy Assist — customer support agent for website demo".
// It holds the AI step, the ticket store and the daily cap. MAKE_ASSIST_KEY must match the key in its filters.
const HOOK = 'https://hook.eu1.make.com/01vgu1neibrqx5qul4ldkmp4ddq5t2mv';

export const makeAssistKey = () => process.env.MAKE_ASSIST_KEY;

export async function callMakeAssist(body: Record<string, string>): Promise<Record<string, unknown>> {
  const res = await fetch(HOOK, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, key: makeAssistKey() }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) throw new Error(`Make replied with ${res.status}`);
  return res.json();
}
