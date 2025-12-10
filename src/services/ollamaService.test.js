// /path/to/your/project/src/services/ollamaService.test.js

import { ollamaService } from './ollamaService';

// Mock fetch to simulate API responses without actually hitting the network
// In a real scenario, for integration tests, you might want to run Ollama locally
// and hit the actual endpoint, but for unit tests, mocking is better.

const GENERATION_MODEL = 'phi3:latest';
const EMBEDDING_MODEL = 'nomic-embed-text:latest';
global.fetch = jest.fn();

describe('ollamaService', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('isOllamaReachable', () => {
    test('should return true if Ollama server is reachable', async () => {
      fetch.mockResolvedValueOnce({ ok: true });
      const result = await ollamaService.isOllamaReachable();
      expect(result).toBe(true);
      expect(fetch).toHaveBeenCalledWith('http://localhost:11434/api/tags');
    });

    test('should return false if Ollama server is not reachable', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));
      const result = await ollamaService.isOllamaReachable();
      expect(result).toBe(false);
    });
  });

  describe('listModels', () => {
    test('should return an array of models if the API call is successful', async () => {
      const mockModels = [{ name: 'llama2:latest' }, { name: 'nomic-embed-text:latest' }];
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ models: mockModels }),
      });
      const result = await ollamaService.listModels();
      expect(result).toEqual(mockModels);
      expect(fetch).toHaveBeenCalledWith('http://localhost:11434/api/tags');
    });

    test('should return an empty array if fetching models fails', async () => {
      fetch.mockResolvedValueOnce({ ok: false, status: 500 });
      const result = await ollamaService.listModels();
      expect(result).toEqual([]);
    });
  });

  describe('generate', () => {
    test('should return a valid text response from the generative model', async () => {
      const mockResponse = { response: 'This is a generated idea.' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      });
      const result = await ollamaService.generate(GENERATION_MODEL, 'What is the capital of France?');
      expect(result).toBe(mockResponse.response);
      expect(fetch).toHaveBeenCalledWith('http://localhost:11434/api/generate', expect.any(Object));
      const fetchBody = JSON.parse(fetch.mock.calls[0][1].body);
      expect(fetchBody.model).toBe(GENERATION_MODEL);
      expect(fetchBody.prompt).toBe('What is the capital of France?');
    });

    test('should throw an error if text generation fails', async () => {
      fetch.mockResolvedValueOnce({ ok: false, status: 500 });
      await expect(ollamaService.generate(GENERATION_MODEL, 'Generate error')).rejects.toThrow('HTTP error! status: 500');
    });
  });

  describe('generateEmbedding', () => {
    test('should return an array of numbers for embeddings', async () => {
      const mockEmbedding = [0.1, 0.2, 0.3, 0.4]; // Example embedding
      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ embedding: mockEmbedding }),
      });
      const textToEmbed = "This is a test sentence for embedding.";
      const result = await ollamaService.generateEmbedding(EMBEDDING_MODEL, textToEmbed);
      expect(result).toEqual(mockEmbedding);
      expect(fetch).toHaveBeenCalledWith('http://localhost:11434/api/embeddings', expect.any(Object));
      const fetchBody = JSON.parse(fetch.mock.calls[0][1].body);
      expect(fetchBody.model).toBe(EMBEDDING_MODEL);
      expect(fetchBody.prompt).toBe(textToEmbed);
    });

    test('should throw an error if embedding generation fails', async () => {
      fetch.mockResolvedValueOnce({ ok: false, status: 500 });
      const textToEmbed = "Error embedding this text.";
      await expect(ollamaService.generateEmbedding(EMBEDDING_MODEL, textToEmbed)).rejects.toThrow('HTTP error! status: 500');
    });
  });
});