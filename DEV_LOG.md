# Dev Log: Idea Distiller App

**Version:** 1.0
**Last Updated:** 2023-10-27

## 1. Project Goal & Philosophy

### 1.1. Core Objective

To develop a standalone application that processes a text document to identify and extract "root-cause" ideas. A root-cause idea is one that resolves issues for which other ideas are merely symptoms, or an idea that offers significantly more unique and interesting content than others. The user will be presented with these candidate ideas to edit and distill into a final, refined text.

### 1.2. Guiding Philosophy

-   **Seek Root Causes:** We will diligently investigate the root cause of all bugs, performance issues, and architectural problems. Workarounds are to be avoided, as they create technical debt. The goal is a simple, robust, and understandable foundation.
-   **Architect for Inspiration:** The application's architecture must be flexible and modular, allowing for the integration of future features and unexpected ideas without requiring a complete rewrite.
-   **Clarity and Simplicity (KISS):** We will prioritize clean, well-documented, and self-explanatory code.

## 2. Development Workflow & Best Practices

### 2.1. Test-Driven Development (TDD)

We will employ TDD for core logic to ensure correctness and facilitate refactoring. The workflow is:
1.  **Red:** Write a failing test that defines a new function or improvement.
2.  **Green:** Write the minimum amount of code necessary to make the test pass.
3.  **Refactor:** Clean up the code while ensuring all tests still pass.

*Resource: [A Beginner's Guide to Test Driven Development](https://www.freecodecamp.org/news/test-driven-development-what-it-is-and-what-it-is-not-41fa6bca02a2/)*

### 2.1.1. Testing Setup (Jest)

We are using Jest as our testing framework. Detailed setup instructions, including installation and configuration, can be found in `DEVELOPMENT_SETUP.md`.
*Note: Jest has been configured and verified to support ES Modules (`import`/`export`) via Babel, and tests are now running successfully.*

### 2.1.2. Learning Path Documentation
A companion document, `docs/tutorials/LEARNING_PATH.md`, has been created to capture concise explanations of concepts, clarifications, and solutions encountered during development.

### 2.2. Version Control (Git)

-   All work will be managed using Git.
-   Commit messages should be clear and follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification. Example: `feat: implement initial text parser`.

### 2.3. Logging for Debugging

Logging should be concise and informative.
-   **Avoid Verbosity:** Do not log every single iteration in a loop.
-   **Aggregate Data:** Collect values within loops into an array or object and log the aggregated result upon completion or periodically.
-   **Standard Format:** `[functionName/moduleName] key: value`. Example: `[processDocument] ideasFound: 42`.

## 3. Architecture & Technical Details

Since the original `collect` project files were not provided, this plan assumes a standard client-side web application (HTML, CSS, JS).

### 3.1. High-Level Architecture

The application will be a single-page application (SPA) running entirely in the browser for the initial phase.

-   **Input:** A `<textarea>` for the user to paste their document.
-   **Processing:** A JavaScript module responsible for parsing, analysis, and scoring.
-   **Output:** A dedicated UI section to display candidate ideas.
-   **Distillate:** A final `<textarea>` where the user can drag/send refined ideas.

### 3.2. Core Components & Data Structures

1.  **Document Processor (`documentProcessor.js`):**
    -   **`parse(text)`:** Takes the raw string from the input textarea. It should split the text into logical units (e.g., sentences, paragraphs, or lines separated by a newline). This is the first step in identifying potential "ideas".
    -   **Returns:** An array of `Idea` objects.

2.  **Idea Analyzer (`ideaAnalyzer.js`):**
    -   This is the intellectual core of the app. It will contain the logic to score and rank ideas.
    -   **`analyze(ideas)`:** Takes the array of `Idea` objects. It will iterate through them, calculating a score for each based on defined heuristics.
    -   **Initial Heuristics for "Root Cause" / "Interesting":**
        -   **Connectivity/Dependency:** Does an idea's concept appear in other ideas? (e.g., using keyword matching). An idea that is referenced by many others might be a root cause.
        -   **Uniqueness:** Does an idea contain words or phrases that are statistically uncommon in the rest of the document?
        -   **Position:** Ideas appearing earlier in the document might be more foundational.
    -   **Returns:** A sorted array of `Idea` objects, ranked from highest to lowest score.

3.  **Data Structure: `Idea` Object**
    ```javascript
    {
      id: number,          // Unique identifier
      originalText: string, // The raw text of the idea
      score: number,         // Calculated score for ranking
      metrics: {           // Object to hold the values that contributed to the score
        uniqueness: 0,
        connectivity: 0,
      },
      dependencies: [id1, id2, ...] // IDs of other ideas that this one might be a symptom of
    }
    ```

### 3.3. UI Manager (`ui.js`)

-   Handles DOM manipulation.
-   **`renderCandidates(ideas)`:** Displays the top-scoring ideas in the candidate area.
-   Listens for user events (e.g., clicking a button to send an idea to the "distill" textarea).

## 4. Development Plan & Status

### 4.1. Current Status

-   **Phase:** 1 - Project Scaffolding and Core Logic Definition.
-   **Completed:** Project plan (`dev_log.md`) and kickstart template created.
-   **Unresolved Issues:** The primary challenge is defining and implementing a robust algorithm for scoring ideas in `ideaAnalyzer.js`. The initial heuristics are a starting point for experimentation.

### 4.2. Next Steps

1.  **[DONE]** Create the basic `index.html` file with the required textareas and buttons, create the initial JavaScript files: `main.js`, `documentProcessor.js`, `ideaAnalyzer.js`, and `ui.js`. Add style.css to make layout usable.
2. **[DONE]** Set up Jest testing framework.
3.  **[TODO]** Implement the `parse` function in `documentProcessor.js` with an accompanying TDD test. The first test will be to split a simple string by newlines.
4. **[DONE]** Set up first placeholder test for the `parse` function. (This step was completed as part of step 3's TDD cycle)
5. **[DONE]** Initial Git commit of project setup and testing framework.
6.  **[DONE]** Begin implementing the `analyze` function with a simple keyword-matching heuristic for "connectivity".

## 5. Instructions for Gemini Code Assist

To resume work on this project, follow these steps:
1.  **Review this document (`dev_log.md`), paying close attention to section `4. Development Plan & Status`.**
2.  Ask for the latest versions of all project files (`.html`, `.js`, `.css`).
3.  Confirm the next specific task from the `Next Steps` list above.
