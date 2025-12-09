// __tests__/documentProcessor.test.js
import { parse } from '../documentProcessor';

describe('documentProcessor', () => {
  test('should split a simple string by newlines into Idea objects', () => {
    const inputText = "Idea one.\nIdea two.\nIdea three.";
    const expectedIdeas = [
      { id: 1, originalText: "Idea one.", score: 0, metrics: {}, dependencies: [] },
      { id: 2, originalText: "Idea two.", score: 0, metrics: {}, dependencies: [] },
      { id: 3, originalText: "Idea three.", score: 0, metrics: {}, dependencies: [] },
    ];
    expect(parse(inputText)).toEqual(expectedIdeas);
  });

  test('should handle multiple newlines and trim whitespace', () => {
    const inputText = "  First idea.  \n\nSecond idea.\n\n\nThird idea. ";
    const expectedIdeas = [
      { id: 1, originalText: "First idea.", score: 0, metrics: {}, dependencies: [] },
      { id: 2, originalText: "Second idea.", score: 0, metrics: {}, dependencies: [] },
      { id: 3, originalText: "Third idea.", score: 0, metrics: {}, dependencies: [] },
    ];
    expect(parse(inputText)).toEqual(expectedIdeas);
  });

  test('should return an empty array for an empty string', () => {
    expect(parse("")).toEqual([]);
  });

  test('should return an empty array for a string with only whitespace/newlines', () => {
    expect(parse("   \n\n  \t ")).toEqual([]);
  });
});