// __tests__/documentProcessor.test.js
import { parse } from '../documentProcessor';

describe('documentProcessor', () => {
  test('parse function should return the input text for now', () => {
    const inputText = "This is a test document.";
    expect(parse(inputText)).toBe(inputText);
  });
});