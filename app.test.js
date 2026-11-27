const test = require('node:test');
const assert = require('node:assert');
const { getMessage } = require('./app');

test('pesan sambutan benar', () => {
  assert.strictEqual(getMessage(), 'Halo DevOps! Versi 1.0');
});
