// /path/to/your/project/src/services/ollamaService.js
// (This is a placeholder, actual implementation depends on your reference files)

const OLLAMA_API_BASE_URL = 'http://localhost:11434/api'; // Default Ollama API endpoint

export const ollamaService = {
  /**
   * Checks if the Ollama server is reachable and responsive.
   * @returns {Promise<boolean>} True if reachable, false otherwise.
   */
  async isOllamaReachable() {
    try {
      const response = await fetch(`${OLLAMA_API_BASE_URL}/tags`); // A simple endpoint to check server status
      return response.ok;
    } catch (error) {
      console.error("[ollamaService] isOllamaReachable error:", error);
      return false;
    }
  },

  /**
   * Lists available models on the Ollama server.
   * @returns {Promise<Array<Object>>} An array of model objects.
   */
  async listModels() {
    try {
      const response = await fetch(`${OLLAMA_API_BASE_URL}/tags`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.models || [];
    } catch (error) {
      console.error("[ollamaService] listModels error:", error);
      return [];
    }
  },

  /**
   * Sends a prompt to a specified Ollama model and returns the response.
   * @param {string} modelName The name of the Ollama model to use (e.g., 'llama2').
   * @param {string} prompt The text prompt to send.
   * @param {Object} options Additional options for the Ollama API call (e.g., format, temperature).
   * @returns {Promise<string|Object>} The parsed response from the model.
   */
  async generate(modelName, prompt, options = {}) {
    try {
      const response = await fetch(`${OLLAMA_API_BASE_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: modelName,
          prompt: prompt,
          stream: false, // We want a single, complete response for analysis
          ...options,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      // Ollama's /generate endpoint returns a JSON object with a 'response' field for non-streaming
      return data.response;
    } catch (error) {
      console.error(`[ollamaService] generate error with model ${modelName}:`, error);
      throw error; // Re-throw to allow calling code to handle
    }
  },

  /**
   * Generates embeddings for a given text using a specified Ollama model.
   * @param {string} modelName The name of the Ollama model to use (e.g., 'nomic-embed-text').
   * @param {string} text The text to embed.
   * @returns {Promise<Array<number>>} An array of numbers representing the embedding.
   */
  async generateEmbedding(modelName, text) {
    try {
      const response = await fetch(`${OLLAMA_API_BASE_URL}/embeddings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: modelName,
          prompt: text,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.embedding;
    } catch (error) {
      console.error(`[ollamaService] generateEmbedding error with model ${modelName}:`, error);
      throw error;
    }
  }
};
