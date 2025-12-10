// ideaAnalyzer.js

function analyze(ideas) {
    // Create a deep copy of ideas to avoid modifying the original array
    const analyzedIdeas = ideas.map(idea => ({
        ...idea,
        metrics: { ...idea.metrics, connectivity: 0 } // Ensure connectivity metric exists and is reset
    }));

    // Simple keyword-matching heuristic for connectivity
    for (let i = 0; i < analyzedIdeas.length; i++) {
        const currentIdea = analyzedIdeas[i];
        const currentWords = new Set(currentIdea.originalText.toLowerCase().split(/\W+/).filter(word => word.length > 3)); // Filter out short words like "are"

        for (let j = i + 1; j < analyzedIdeas.length; j++) {
            const otherIdea = analyzedIdeas[j];
            const otherWords = new Set(otherIdea.originalText.toLowerCase().split(/\W+/).filter(word => word.length > 3));

            // Find common words
            let commonWordsCount = 0;
            for (const word of currentWords) {
                if (otherWords.has(word)) {
                    commonWordsCount++;
                }
            }

            // If common words are found, increase connectivity score for both ideas
            if (commonWordsCount > 0) {
                // A simple increment for now. We can refine the scoring later.
                currentIdea.metrics.connectivity += commonWordsCount;
                otherIdea.metrics.connectivity += commonWordsCount;
            }
        }
    }

    return analyzedIdeas;
}
export { analyze };