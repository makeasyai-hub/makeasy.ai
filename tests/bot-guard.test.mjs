import assert from 'node:assert/strict';
import { test } from 'node:test';
import { looksLikeBot, visitorOf } from '../lib/security/bot-guard.ts';
import { readDemoRequest } from '../lib/security/demo-request.ts';

test('lets a person through and stops a filled trap or a too-fast send', () => {
  assert.equal(looksLikeBot({ hp_check: '', form_ms: 9000 }, 2000), false);
  assert.equal(looksLikeBot({ hp_check: 'http://spam.example', form_ms: 9000 }, 2000), true);
  assert.equal(looksLikeBot({ hp_check: '', form_ms: 300 }, 2000), true);
  assert.equal(looksLikeBot({ hp_check: '' }, 2000), true);
  assert.equal(looksLikeBot({ form_ms: '9000' }, 2000), true);
});

test('reads the visitor IP from the first forwarded address', () => {
  assert.equal(visitorOf('203.0.113.7, 10.0.0.1'), '203.0.113.7');
  assert.equal(visitorOf(null), 'unknown');
});

test('keeps only the demo fields Make expects', () => {
  const d = readDemoRequest({ agent: 'pulse', email: ' a@b.co ', topic: 'AI for clinics', tone: 'casual', page: 'agents/linkedin', demo_key: 'x', extra: 1 });
  assert.deepEqual(d, { agent: 'pulse', email: 'a@b.co', topic: 'AI for clinics', tone: 'casual', page: 'agents/linkedin' });
});

test('refuses a demo request with a bad agent, email or topic', () => {
  assert.equal(readDemoRequest({ agent: 'other', email: 'a@b.co', topic: 'Hello' }), null);
  assert.equal(readDemoRequest({ agent: 'spark', email: 'not-an-email', topic: 'Hello' }), null);
  assert.equal(readDemoRequest({ agent: 'spark', email: 'a@b.co', topic: 'Hi' }), null);
});

test('drops an unknown tone and an odd page', () => {
  const d = readDemoRequest({ agent: 'spark', email: 'a@b.co', topic: 'Launch day', tone: 'angry', page: 'https://x' });
  assert.equal(d.tone, undefined);
  assert.equal(d.page, 'agents');
});
