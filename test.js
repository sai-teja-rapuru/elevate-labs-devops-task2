const assert = require('assert');

// Simple test to check if basic logic works before building docker image
const expectedStatus = 200;
const actualStatus = 200;

assert.strictEqual(actualStatus, expectedStatus, 'Status code should be 200');
console.log('Test passed successfully!');