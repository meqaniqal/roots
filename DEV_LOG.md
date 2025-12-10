# Dev Log: Idea Distiller App

**Version:** 1.1 (Ollama Integration Planning)
**Last Updated:** 2023-10-27

## 1. Project Goal & Philosophy

### 1.1. Core Objective

To develop a standalone application that processes a text document to identify and extract "root-cause" ideas. A root-cause idea is one that resolves issues for which other ideas are merely symptoms, or an idea that offers significantly more unique and interesting content than others. The user will be presented with these candidate ideas to edit and distill into a final, refined text.

### 1.2. Guiding Philosophy

-   **Seek Root Causes (AI-Enhanced):** We will leverage local AI models (Ollama) to diligently investigate and identify root-cause ideas, minimizing reliance on manual heuristics. Workarounds are to be avoided, as they create technical debt. The goal is a simple, robust, and understandable foundation.
-   **Architect for Inspiration:** The application's architecture must be flexible and modular, allowing for the integration of future features and unexpected ideas without requiring a complete rewrite.
-   **Clarity and Simplicity (KISS):** We will prioritize clean, well-documented, and self-explanatory code.

### 1.3. The Central Document Development Process

This project adopts a "Central Document Development Process," inspired by GitHub's spec-dev workflow. This `DEV_LOG.md` serves as the primary living document, evolving with the project to provide a firm foundation and continuous guidance.

**Rationale & Benefits:**
-   **Context Management:** Addresses the challenge of maintaining context in AI-assisted development, especially across chat sessions. It acts as a persistent memory, enabling fresh starts without losing critical information.
-   **Structured Approach:** Moves away from "vibe-coding" (asking for code without a clear plan) towards a more professional, less error-prone process.
-   **AI Guidance:** Guides AI assistants (like Gemini) effectively, ensuring their contributions align with project goals and existing context.
-   **Progress Tracking:** Provides a concise, up-to-date record of progress, decisions, and relevant information.
-   **Learning & Documentation:** Encourages deeper understanding of generated code and facilitates the creation of high-quality documentation and presentations.
-   **Scalability:** Designed to offload mental overhead, making the development process more sustainable and scalable for complex features.

This process aims to combine personal experience-based insights and goals with established effective development practices, ensuring a robust and adaptable development journey.

## 2. Development Workflow & Best Practices

### 2.1. Test-Driven Development (TDD)

We will employ TDD for core logic to ensure correctness and facilitate refactoring. The workflow is:
1.  **Red:** Write a failing test that defines a new function or improvement.
2.  **Green:** Write the minimum amount of code necessary to make the test pass.
3.  **Refactor:** Clean up the code while ensuring all tests still pass.

**Further Considerations for TDD:**
-   **Input/Output Domain Definition:** For robust unit tests, clearly define the entire domain of expected inputs and outputs for each function.
-   **Probabilistic Input Generation:** Explore methods for generating randomized, yet appropriate, input sets to thoroughly test edge cases and ensure function reliability. Jest's capabilities for this will be investigated.
-   **Property-Based Testing:** While Jest itself doesn't offer built-in probabilistic input generation, this can be achieved through external libraries for property-based testing (e.g., `fast-check`, `js-check`). These tools generate diverse inputs to verify that code properties hold true across a wide range of scenarios.

*Resource: [A Beginner's Guide to Test Driven Development](https://www.freecodecamp.org/news/test-driven-development-what-it-is-and-what-it-is-not-41fa6bca02a2/)*

### 2.1.1. Unit vs. Integration Testing Strategy

This project employs a combined strategy of unit and integration tests to ensure both the correctness of individual components and the successful interaction with external services.

-   **Unit Tests (e.g., `ollamaService.test.js`):**
    -   **Purpose:** To test individual modules in isolation.
    -   **Method:** External dependencies (like network calls via `fetch`) are **mocked** to control their responses.
    -   **Benefit:** Fast, reliable, and pinpoint errors within the module's logic.
-   **Integration Tests (e.g., `ideaAnalyzer.test.js`'s Ollama reachability test):**
    -   **Purpose:** To verify that components work together and external services are accessible.
    -   **Method:** External dependencies are **not mocked** for critical checks, allowing real network calls.
    -   **Benefit:** Confirms system health, validates environment setup (e.g., Ollama server running, CORS configured).

### 2.1.1. Testing Setup (Jest)

This project employs a combined strategy of unit and integration tests. Unit tests isolate component logic using mocks, while integration tests verify inter-component communication and external service accessibility. For a detailed explanation, refer to `docs/tutorials/LEARNING_PATH.md#unit-vs-integration-testing-strategy`.

We are using Jest as our testing framework. Detailed setup instructions, including installation and configuration, can be found in `DEVELOPMENT_SETUP.md`.
*Note: Jest has been configured and verified to support ES Modules (`import`/`export`) via Babel, and tests are now running successfully.*

### 2.1.2. Learning Path Documentation
A companion document, `docs/tutorials/LEARNING_PATH.md`, serves as a knowledge base for detailed explanations of concepts, clarifications, and solutions encountered during development.
### 2.2. Version Control (Git)

-   All work will be managed using Git.
-   Commit messages should be clear and follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification. Example: `feat: implement initial text parser`.

### 2.3. Logging for Debugging

Logging should be concise and informative.
-   **Avoid Verbosity:** Do not log every single iteration in a loop.
-   **Aggregate Data:** Collect values within loops into an array or object and log the aggregated result upon completion or periodically.
-   **Standard Format:** `[functionName/moduleName] key: value`. Example: `[processDocument] ideasFound: 42`.

### 2.4. Version Control (Git/GitHub)
Effective version control is crucial for project stability and collaboration. For detailed insights into Git proficiency, challenges, AI assistance, and best practices, refer to `docs/tutorials/LEARNING_PATH.md#version-control-gitgithub-best-practices`.


## 3. Architecture & Technical Details

This plan assumes a standard client-side web application (HTML, CSS, JS).

### 3.1. High-Level Architecture

The application will be a single-page application (SPA) running entirely in the browser for the initial phase.

-   **Input:** A `<textarea id="source-text">` for the user to paste their document.
-   **Processing:** A JavaScript module responsible for parsing, analysis, and scoring.
-   **Output:** A dedicated UI section (`#candidates-container`) to display candidate ideas.
-   **Distillate:** A final `<textarea id="distilled-text">` where the user can drag/send refined ideas.

### 3.2. Core Components & Data Structures

1.  **Document Processor (`documentProcessor.js`):**
    -   **`parse(text)`:** Takes the raw string from the input textarea (`#source-text`). It should split the text into logical units (e.g., sentences, paragraphs, or lines separated by a newline). This is the first step in identifying potential "ideas".
    -   **Returns:** An array of `Idea` objects.

2.  **Idea Analyzer (`ideaAnalyzer.js`):**
    -   This is the intellectual core of the app. It will contain the logic to score and rank ideas.
    -   **`analyze(documentText)`:** Takes the raw document text. It will orchestrate the chunking, Ollama querying, and mapping of AI-identified ideas back to the original text.
    -   **AI-Driven "Root Cause" / "Interesting" Identification:**
        -   Leverage a local LLM (Ollama) to identify root-cause ideas based on sophisticated natural language understanding.
        -   The LLM's output will guide the selection of original text segments, not replace them.
        -   Initial heuristics (connectivity, uniqueness, position) may still be used as secondary scoring factors or for pre-filtering, but the primary identification will be AI-driven.
    -   **Returns:** A sorted array of `Idea` objects, ranked from highest to lowest score.

3.  **Data Structure: `Idea` Object**
    ```javascript
    {
      id: number,          // Unique identifier
      originalText: string, // The raw text of the idea
      score: number,         // Calculated score for ranking
      metrics: {           // Object to hold the values that contributed to the score
        uniqueness: 0,
        ollamaConfidence: 0, // Confidence score from Ollama analysis or semantic similarity
      },
      dependencies: [id1, id2, ...] // IDs of other ideas that this one might be a symptom of
    }
    ```

### 3.3. UI Manager (`ui.js`)

-   Handles DOM manipulation.
-   **`renderCandidates(ideas)`:** Displays the top-scoring ideas in the candidate area (`#candidates-container`).
-   Listens for user events (e.g., clicking a button to send an idea to the "distill" textarea).

## 4. Development Plan & Status

### 4.1. Current Status

-   **Phase:** 2 - Ollama Integration & AI-Driven Analysis.
-   **Completed:** Project plan (`dev_log.md`) and kickstart template created.
-   **Unresolved Issues:**
    -   Integrating Ollama effectively while maintaining performance.
    -   Designing robust prompts for root-cause identification.
    -   Accurately mapping Ollama's identified ideas back to the original document text without alteration.
    -   Defining the final scoring mechanism that combines AI insights with other heuristics.

### 4.2. Next Steps

1.  **[DONE]** Create the basic `index.html` file with the required textareas and buttons, create the initial JavaScript files: `main.js`, `documentProcessor.js`, `ideaAnalyzer.js`, and `ui.js`. Add style.css to make layout usable.
2. **[DONE]** Set up Jest testing framework.
3.  **[TODO]** Implement the `parse` function in `documentProcessor.js` with an accompanying TDD test. The first test will be to split a simple string by newlines.
4. **[DONE]** Set up first placeholder test for the `parse` function. (This step was completed as part of step 3's TDD cycle)
5. **[DONE]** Initial Git commit of project setup and testing framework.
6.  **[DONE]** Begin implementing the `analyze` function with a simple keyword-matching heuristic for "connectivity".
7.  **[TODO]** Integrate Ollama:
    a.  **[DONE]** Create `ollamaService.js` to encapsulate Ollama API interactions.
    b.  **[DONE]** Develop Jest tests for `ollamaService.js` and `ideaAnalyzer.js` to verify Ollama server accessibility and basic model interaction (e.g., `phi3:latest`, `nomic-embed-text:latest`). (Initial Ollama reachability test for `ideaAnalyzer` created, `ollamaService` unit tests updated and passed).
    c.  **[IN PROGRESS]** Refactor `ideaAnalyzer.js` to use `ollamaService` for identifying root-cause candidates.
    d.  **[TODO]** Implement semantic similarity (using Ollama embeddings) to map AI-identified ideas back to their most similar original text segments.
    e.  **[TODO]** Define and refine prompts for Ollama to extract structured root-cause ideas.
## 5. Instructions for Gemini Code Assist

To resume work on this project, follow these steps:
1.  **Review this document (`dev_log.md`), paying close attention to section `4. Development Plan & Status`.**
2.  Ask for the latest versions of all project files (`.html`, `.js`, `.css`).
3.  Confirm the next specific task from the `Next Steps` list above.
