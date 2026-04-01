// Assertion helpers for Playwright tests
const { expect } = require('@playwright/test');

/**
 * Expects an array to contain a value
 * @param {Array} arr - The array to check
 * @param {*} value - The value expected in the array
 */
function expectArrayToContain(arr, value) {
  expect(arr).toContain(value);
}

/**
 * Expects text to match (case-insensitive)
 * @param {string} received - The received text
 * @param {string} expected - The expected text
 */
function expectTextToMatch(received, expected) {
  expect(received.toLowerCase()).toBe(expected.toLowerCase());
}

module.exports = { expectArrayToContain, expectTextToMatch };
