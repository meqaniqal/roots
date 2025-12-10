// /Users/sheldonlawrence/Downloads/collect/documentProcessor.test.js
import { parse } from './documentProcessor.js'; // Import the 'parse' function from documentProcessor.js
import * as fc from 'fast-check'; // Import the fast-check library for property-based testing

describe('documentProcessor.js', () => {
  
  // This is an example traditional TDD test, verifying a specific, hard-coded input.
  it('should split a simple string by newlines and create Idea objects', () => {
    const text = "Idea one\nIdea two\nIdea three"; // Define a fixed input string
    const ideas = parse(text); // Call the function to test
    expect(ideas.length).toBe(3); // Assert the number of ideas returned
    // Assert(test against expected and report on) the exact structure and content of each generated Idea object
    expect(ideas[0]).toEqual({ id: 1, originalText: 'Idea one', score: 0, metrics: {}, dependencies: [] });
    expect(ideas[1]).toEqual({ id: 2, originalText: 'Idea two', score: 0, metrics: {}, dependencies: [] });
    expect(ideas[2]).toEqual({ id: 3, originalText: 'Idea three', score: 0, metrics: {}, dependencies: [] });
  });

  // --- fast-check property-based tests ---

  // Describe the fastcheck test to be done:
  it('should generate one Idea object for each non-empty, non-whitespace line', () => {
    // fc.assert is the fastcheck test function. It runs the property a user-specified number of times with randomized generated inputs.
    fc.assert(
      // fc.property defines the property to test and the arbitraries (generators) for its inputs.
      fc.property(
        // Arbitrary 1: Generates an array of strings. Each string represents a potential line of text.
        // minLength: 0, maxLength: 50 for each string, chars: alphanumeric + space.
        // The array itself can have between 0 and 20 lines (specified in last argument for fc.array).
        fc.array(fc.string({ minLength: 0, maxLength: 50, chars: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ' }), { minLength: 0, maxLength: 20 }),
        // Arbitrary 2: Generates an array of newline characters. Used to intersperse newlines in the input.
        // minLength: 0, maxLength: 5 for the array. Each element is a constant '\n'.
        fc.array(fc.constant('\n'), { minLength: 0, maxLength: 5 }),
        // This is the property function. It receives generated 'lines' and 'newlines' arrays.
        //the syntax means (param1, param2) => passed to { function body }
        (lines, newlines) => {
          let inputText = ''; // initialize string builder
          let expectedNonEmptyLines = 0; // initialize non-empty line counter

          // Loop through the generated 'lines' to construct the 'inputText'. Add all lines, but count only non-empty lines.
          for (let i = 0; i < lines.length; i++) {
            inputText += lines[i]; 
            if (lines[i].trim().length > 0) { 
              expectedNonEmptyLines++;
            }
            if (i < lines.length - 1) { // Add newlines between lines, using the generated newlines array
              inputText += newlines[i % newlines.length]; // prevent index i out of bounds by cycling through newlines
            }
          }
          // Add extra leading/trailing whitespace and newlines to test boundary conditions.
          // These should be ignored by the parse function's filtering logic.
          inputText = '  ' + newlines[0] + inputText + newlines[newlines.length - 1] + '   ';

          const ideas = parse(inputText); // Call the 'parse' function with the constructed input

          // Calculate the actual number of non-empty, non-whitespace lines in the final inputText
          // This is the ground truth for comparison.
          const actualNonEmptyLines = inputText.split('\n').filter(line => line.trim() !== '').length;

          // Assert that the number of generated Idea objects matches the actual count of valid lines
          expect(ideas.length).toBe(actualNonEmptyLines);
        }
      )
    );
  });

  // Fastcheck test #2
  it('should ensure each Idea\'s originalText is the trimmed version of its input line', () => {
    fc.assert(
      fc.property(
        // Arbitrary: Generates an array of strings, each representing a line.
        // These strings can have leading/trailing spaces.
        fc.array(fc.string({ minLength: 0, maxLength: 50, chars: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ' }), { minLength: 0, maxLength: 20 }),
        // Property function: receives the generated 'lines' array.
        (lines) => {
          const inputText = lines.join('\n'); // Join the lines with newlines to form the input text
          const ideas = parse(inputText); // Call the 'parse' function

          // Filter and trim the original lines to get the expected 'originalText' values
          const expectedTrimmedLines = inputText.split('\n').filter(line => line.trim() !== '');

          // Assert that the number of ideas matches the number of expected trimmed lines
          expect(ideas.length).toBe(expectedTrimmedLines.length);
          // Iterate through the generated ideas and compare their 'originalText' with the expected trimmed lines
          for (let i = 0; i < ideas.length; i++) {
            expect(ideas[i].originalText).toBe(expectedTrimmedLines[i].trim());
          }
        }
      )
    );
  });

  // Fastcheck test #3:
  it('should initialize Idea objects with correct default properties (id, score, metrics, dependencies)', () => {
    fc.assert(
      fc.property(
        // Arbitrary: Generates a single string of varying length and content, representing the entire document.
        fc.string({ minLength: 0, maxLength: 200, chars: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 \n' }),
        // Property function: receives the generated 'inputText'.
        (inputText) => {
          const ideas = parse(inputText); // Call the 'parse' function

          // Iterate through each generated Idea object, supplying each idea and its index as parameters
          ideas.forEach((idea, index) => {
            // Assert that the 'id' is sequential and 1-based
            expect(idea.id).toBe(index + 1);
            // Assert that 'score' is initialized to 0
            expect(idea.score).toBe(0);
            // Assert that 'metrics' is an empty object
            expect(idea.metrics).toEqual({});
            // Assert that 'dependencies' is an empty array
            expect(idea.dependencies).toEqual([]);
          });
        }
      )
    );
  });
});
