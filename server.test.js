const test = require('node:test');
const assert = require('node:assert');
const { info } = require('./server');

test('info names the service', () => {
  assert.strictEqual(info().service, 'payments-webhook-cn580005');
});
