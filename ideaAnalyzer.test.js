import { ollamaService } from './services/ollamaService.js'; // Assuming ollamaService is in src/services
import { analyze } from './ideaAnalyzer.js'; // Import the analyze function

// Increase Jest's default timeout for this test suite, as Ollama calls can take longer.
// This is a good practice for integration tests involving external services.
jest.setTimeout(30000); // 30 seconds

describe('ideaAnalyzer.js - Ollama Integration', () => {
  // This test verifies that the Ollama server is reachable before proceeding with AI-driven analysis.
  // It's an integration test that requires the Ollama server to be running (e.g., via start-ollama-cors.sh/.bat).
  it('should confirm Ollama server is reachable', async () => {
    console.log("[ideaAnalyzer.test.js] Checking Ollama server reachability...");
    const isReachable = await ollamaService.isOllamaReachable();
    // If Ollama is not running, this test will fail, indicating a setup issue.
    // This is a prerequisite for all subsequent AI-powered tests.
    expect(isReachable).toBe(true);
    console.log(`[ideaAnalyzer.test.js] Ollama server is reachable: ${isReachable}`);
  });
});