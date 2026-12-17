const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../src/app');

let server;
let baseUrl;

// Start the app on a free port before the tests, and stop it afterwards
before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('GET /health returns 200 and status ok', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('GET /tax returns 5% tax for a valid amount', async () => {
  const res = await fetch(`${baseUrl}/tax?amount=1000`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { amount: 1000, tax: 50 });
});

test('NEGATIVE: GET /tax rejects bad amounts with 400', async () => {
  for (const query of ['', '?amount=', '?amount=abc', '?amount=-100']) {
    const res = await fetch(`${baseUrl}/tax${query}`);
    assert.equal(res.status, 400, `expected 400 for "/tax${query}"`);
    assert.deepEqual(await res.json(), { error: 'amount must be a number, 0 or more' });
  }
});
