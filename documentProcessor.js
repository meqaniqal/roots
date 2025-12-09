// documentProcessor.js

function parse(text) {
    // Split the text by newlines.
    // Filter out any empty strings that might result from multiple newlines or leading/trailing newlines.
    const lines = text.split('\n').filter(line => line.trim() !== '');

    // Map each line to an Idea object.
    // For now, we'll just populate originalText and a basic ID.
    const ideas = lines.map((line, index) => ({
        id: index + 1, // Simple 1-based ID for now
        originalText: line.trim(),
        score: 0,
        metrics: {},
        dependencies: []
    }));

    return ideas;
}
export { parse };