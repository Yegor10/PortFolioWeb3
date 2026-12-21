import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_MESSAGE, buildLinks, buildMessage, type OrderInput, type OrderText } from './message.ts';

const text: OrderText = {
  greeting: 'Hi Yegor!',
  fallback: 'I would like to discuss a project.',
  what: 'I need',
  budget: 'Budget',
  deadline: 'Deadline',
  details: 'Details',
  signature: 'Name',
  subject: 'Project request',
};

const empty: OrderInput = { what: [], budget: '', deadline: '', details: '', name: '' };

test('empty input is still a complete sentence', () => {
  assert.equal(buildMessage(empty, text), 'Hi Yegor! I would like to discuss a project.');
});

test('whitespace-only fields count as empty', () => {
  assert.equal(buildMessage({ ...empty, details: '  \n ', name: ' ' }, text), 'Hi Yegor! I would like to discuss a project.');
});

test('full input lists every line in order', () => {
  const message = buildMessage(
    { what: ['Website', 'Telegram bot'], budget: '€300–800', deadline: '2–4 weeks', details: 'A shop for my bakery.', name: 'Anna' },
    text,
  );
  assert.equal(
    message,
    ['Hi Yegor!', 'I need: Website, Telegram bot', 'Budget: €300–800', 'Deadline: 2–4 weeks', 'Details: A shop for my bakery.', 'Name: Anna'].join('\n'),
  );
});

test('missing lines are left out', () => {
  assert.equal(buildMessage({ ...empty, what: ['Website'] }, text), 'Hi Yegor!\nI need: Website');
});

test('long details are trimmed with an ellipsis', () => {
  const message = buildMessage({ ...empty, what: ['Website'], details: 'x'.repeat(5000), name: 'Anna' }, text);
  assert.ok(message.length <= MAX_MESSAGE, `length ${message.length}`);
  assert.ok(message.includes('…'));
  assert.ok(message.endsWith('Name: Anna'));
});

test('trimming never splits an emoji', () => {
  const message = buildMessage({ ...empty, details: '😀'.repeat(3000) }, text);
  assert.doesNotThrow(() => encodeURIComponent(message));
});

test('links carry special characters intact', () => {
  const links = buildLinks('a & b #1\n+', 'S');
  assert.equal(links.whatsapp, 'https://wa.me/380935038216?text=a%20%26%20b%20%231%0A%2B');
  assert.equal(links.telegram, 'https://t.me/hi_juliet?text=a%20%26%20b%20%231%0A%2B');
  assert.equal(links.email, 'mailto:yehor.student@gmail.com?subject=S&body=a%20%26%20b%20%231%0D%0A%2B');
});

test('links decode back to the message', () => {
  const message = 'Привіт, Єгоре!\nПотрібно: сайт 😀';
  const links = buildLinks(message, 'Запит');
  assert.equal(decodeURIComponent(links.whatsapp.split('text=')[1] ?? ''), message);
  assert.ok(links.email.includes(`subject=${encodeURIComponent('Запит')}`));
});
