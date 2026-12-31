// Checks a live demo request (Make Pulse / Make Spark) and keeps only the fields Make expects.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TONES = new Set(['professional', 'casual', 'educational', 'inspirational']);

export type DemoRequest = {
  agent: 'pulse' | 'spark';
  email: string;
  topic: string;
  company?: string;
  tone?: string;
  page: string;
};

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export function readDemoRequest(body: Record<string, unknown>): DemoRequest | null {
  const agent = body.agent;
  if (agent !== 'pulse' && agent !== 'spark') return null;
  const email = text(body.email, 150);
  const topic = text(body.topic, 300);
  if (!EMAIL.test(email) || topic.length < 3) return null;
  const company = text(body.company, 100);
  const tone = text(body.tone, 30);
  const page = text(body.page, 60);
  return {
    agent,
    email,
    topic,
    ...(company ? { company } : {}),
    ...(TONES.has(tone) ? { tone } : {}),
    page: /^agents\/[a-z-]+$/.test(page) ? page : 'agents',
  };
}
