'use strict';

/**
 * Capitalize the first letter of each word in a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  if (!str) return str;
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Convert camelCase string to snake_case.
 * @param {string} str
 * @returns {string}
 */
function camelToSnake(str) {
  if (!str) return str;
  return str.replace(/([A-Z])/g, (char) => '_' + char.toLowerCase());
}

/**
 * Convert snake_case string to camelCase.
 * @param {string} str
 * @returns {string}
 */
function snakeToCamel(str) {
  if (!str) return str;
  return str.replace(/_([a-z])/g, (_, char) => char.toUpperCase());
}

/**
 * Truncate a string to maxLen characters, appending suffix if truncated.
 * @param {string} str
 * @param {number} maxLen
 * @param {string} suffix
 * @returns {string}
 */
function truncate(str, maxLen, suffix = '...') {
  if (!str || str.length <= maxLen) return str;
  return str.slice(0, maxLen - suffix.length) + suffix;
}

/**
 * Check if a string is a palindrome (ignores case and spaces).
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  if (!str) return true;
  const cleaned = str.toLowerCase().replace(/\s+/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

module.exports = { capitalize, camelToSnake, snakeToCamel, truncate, isPalindrome };
