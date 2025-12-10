// __tests__/ideaAnalyzer.test.js
import { analyze } from '../ideaAnalyzer';

describe('ideaAnalyzer', () => {
  test('should increase connectivity score for ideas sharing a common keyword', () => {
    const ideas = [
      { id: 1, originalText: "This is about apples.", score: 0, metrics: { uniqueness: 0, connectivity: 0 }, dependencies: [] },
      { id: 2, originalText: "I like apples and oranges.", score: 0, metrics: { uniqueness: 0, connectivity: 0 }, dependencies: [] },
      { id: 3, originalText: "Bananas are yellow.", score: 0, metrics: { uniqueness: 0, connectivity: 0 }, dependencies: [] },
      { id: 4, originalText: "Oranges are citrus.", score: 0, metrics: { uniqueness: 0, connectivity: 0 }, dependencies: [] },
    ];

    const analyzedIdeas = analyze(ideas);

    // Expect ideas 1 and 2 to have increased connectivity due to "apples"
    // Expect ideas 2 and 4 to have increased connectivity due to "oranges"
    // This test will fail initially because the analyze function does not yet implement this logic.
    expect(analyzedIdeas[0].metrics.connectivity).toBeGreaterThan(0); // Idea 1 (apples)
    expect(analyzedIdeas[1].metrics.connectivity).toBeGreaterThan(0); // Idea 2 (apples, oranges)
    expect(analyzedIdeas[2].metrics.connectivity).toBe(0);            // Idea 3 (bananas)
    expect(analyzedIdeas[3].metrics.connectivity).toBeGreaterThan(0); // Idea 4 (oranges)

    // Further assertions will be added as the implementation progresses.
  });
});