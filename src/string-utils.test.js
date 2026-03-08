'use strict';

const { capitalize, camelToSnake, snakeToCamel, truncate, isPalindrome } = require('./string-utils');

describe('capitalize', () => {
  test('capitalizes first letter of each word', () => {
    expect(capitalize('hello world')).toBe('Hello World');
  });

  test('handles single word', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('handles already capitalized string', () => {
    expect(capitalize('Hello World')).toBe('Hello World');
  });

  test('returns empty string unchanged', () => {
    expect(capitalize('')).toBe('');
  });

  test('handles single character', () => {
    expect(capitalize('a')).toBe('A');
  });
});

describe('camelToSnake', () => {
  test('converts camelCase to snake_case', () => {
    expect(camelToSnake('helloWorld')).toBe('hello_world');
  });

  test('handles multiple uppercase letters', () => {
    expect(camelToSnake('myVariableName')).toBe('my_variable_name');
  });

  test('returns lowercase string unchanged', () => {
    expect(camelToSnake('hello')).toBe('hello');
  });

  test('returns empty string unchanged', () => {
    expect(camelToSnake('')).toBe('');
  });
});

describe('snakeToCamel', () => {
  test('converts snake_case to camelCase', () => {
    expect(snakeToCamel('hello_world')).toBe('helloWorld');
  });

  test('handles multiple underscores', () => {
    expect(snakeToCamel('my_variable_name')).toBe('myVariableName');
  });

  test('returns string without underscores unchanged', () => {
    expect(snakeToCamel('hello')).toBe('hello');
  });

  test('returns empty string unchanged', () => {
    expect(snakeToCamel('')).toBe('');
  });
});

describe('truncate', () => {
  test('truncates long string with default suffix', () => {
    expect(truncate('Hello, World!', 8)).toBe('Hello...');
  });

  test('returns string unchanged if within maxLen', () => {
    expect(truncate('Hello', 10)).toBe('Hello');
  });

  test('uses custom suffix', () => {
    expect(truncate('Hello, World!', 8, '---')).toBe('Hello---');
  });

  test('returns empty string unchanged', () => {
    expect(truncate('', 5)).toBe('');
  });

  test('handles exact length match', () => {
    expect(truncate('Hello', 5)).toBe('Hello');
  });
});

describe('isPalindrome', () => {
  test('returns true for palindrome', () => {
    expect(isPalindrome('racecar')).toBe(true);
  });

  test('ignores case', () => {
    expect(isPalindrome('Racecar')).toBe(true);
  });

  test('ignores spaces', () => {
    expect(isPalindrome('race car')).toBe(true);
  });

  test('returns false for non-palindrome', () => {
    expect(isPalindrome('hello')).toBe(false);
  });

  test('returns true for empty string', () => {
    expect(isPalindrome('')).toBe(true);
  });

  test('returns true for single character', () => {
    expect(isPalindrome('a')).toBe(true);
  });
});
