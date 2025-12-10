# Idea Distiller

## From Raw Text to Refined Insights with AI

![Idea Distiller Screenshot Placeholder](https://via.placeholder.com/800x400?text=Screenshot+or+Demo+GIF+Here)
*(Replace this placeholder with an actual screenshot or GIF of your application in action!)*

## 🚀 Project Overview

The **Idea Distiller** is a standalone web application designed to help users process raw text documents, identify "root-cause" ideas, and refine them into a concise, actionable output. Leveraging local Large Language Models (LLMs) via Ollama, it aims to go beyond simple keyword matching to uncover deeper insights and connections within your text.

Whether you're brainstorming, analyzing research, or distilling meeting notes, Idea Distiller provides a structured workflow to transform a flood of information into a clear, distilled essence.

## ✨ Features

-   **Document Processing:** Easily paste or load `.txt` files, which are then automatically split into individual "ideas" (lines/sentences).
-   **AI-Powered Analysis (Upcoming):** Integrates with local Ollama models to identify and score ideas based on their potential as "root causes" or unique insights.
-   **Interactive Idea Navigation:** Browse through ideas, mark them for distillation, hide them, or add bookmarks.
-   **Distillation Workflow:** Move selected ideas to a dedicated "Distilled Output" area, where they can be further refined, sorted, and saved.
-   **Ollama Service Integration:** A dedicated service (`ollamaService.js`) handles all interactions with your local Ollama instance, supporting model listing, text generation, and embeddings.
-   **Customizable Prompts:** Manage a library of system prompts to guide AI analysis, with options for chat mode and truncation strategies.
-   **Dynamic Theming:** Cycle through various color themes to personalize your workspace.
-   **Animated Backgrounds & Ambient Music:** Enhance focus and creativity with configurable visualizers and generative ambient music (powered by Tone.js).
-   **Experimental Testbed:** A built-in sandbox for experimenting with JavaScript code and AI interactions.
-   **Corrections & Exclusions:** Manage custom corrections for text areas and define exclusion lists for AI responses.
-   **Session Management:** Save and load your entire workspace (ideas, distilled output, bookmarks, settings) as `.json` files.
-   **Keyboard Shortcuts:** Efficient navigation and interaction with intuitive keyboard commands.

## 🛠️ Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

-   **Node.js & npm:** Download from nodejs.org.
-   **Ollama:** Install from ollama.ai.
    -   After installation, pull any models you intend to use, e.g.:
        ```bash
        ollama pull llama2
        ollama pull nomic-embed-text
        ollama pull phi3:latest
        ```

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/idea-distiller.git
    cd idea-distiller
    ```
2.  **Install Node.js dependencies:**
    ```bash
    npm install
    ```

### Running Ollama with CORS

The Idea Distiller application communicates with your local Ollama instance. For this to work, Ollama needs to be running with CORS (Cross-Origin Resource Sharing) enabled. We've provided helper scripts for this:

1.  Navigate to the `scripts/` directory in your project's root:
    ```bash
    cd scripts
    ```
2.  Run the appropriate script for your operating system:
    -   **On Windows:**
        ```bash
        .\start-ollama-cors.bat
        ```
    -   **On macOS/Linux:**
        ```bash
        ./start-ollama-cors.sh
        ```
    These scripts will configure Ollama for CORS (if not already done), ensure Ollama is running, and then attempt to launch `index.html` in your browser.

### Launching the Application

After starting Ollama with CORS, simply open `index.html` in your web browser:

```bash
start index.html # On Windows
open index.html  # On macOS
xdg-open index.html # On Linux (may vary)
```

## 🧑‍💻 Development

### Development Log (`DEV_LOG.md`)

This project follows a "Central Document Development Process." The `DEV_LOG.md` file is the primary living document that guides every step of analysis, development, and debugging. It contains:
-   Project goals and philosophy
-   Development workflow and best practices (TDD, Git, Logging)
-   Architectural details and core components
-   Current status and next steps

Please refer to `DEV_LOG.md` for the most up-to-date information on the project's direction and technical decisions.

### Testing

The project uses Jest for unit and integration testing.

-   **Setup:** Jest is configured to support ES Modules (`import`/`export`) via Babel. Detailed setup instructions are in `DEVELOPMENT_SETUP.md`.
-   **Running Tests:**
    ```bash
    npm test
    ```

### Project Structure

Key directories and files:
-   `index.html`: The main application entry point.
-   `main.js`: The primary application logic and event handling.
-   `documentProcessor.js`: Handles parsing raw text into structured ideas.
-   `ideaAnalyzer.js`: Contains logic for scoring and ranking ideas (currently heuristic, future AI-driven).
-   `ui.js`: Manages DOM manipulation and rendering.
-   `style.css`: Application styling.
-   `src/services/ollamaService.js`: Encapsulates all interactions with the Ollama API.
-   `__tests__/`: Directory for Jest test files.
-   `DEV_LOG.md`: The central development log.
-   `DEVELOPMENT_SETUP.md`: Detailed environment setup instructions.
-   `scripts/`: Helper scripts for running Ollama with CORS.

## 🤝 Contributing

Contributions are welcome! Please refer to `DEV_LOG.md` for the current development plan and best practices.

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/your-feature-name`).
3.  Make your changes.
4.  Ensure tests pass (`npm test`).
5.  Commit your changes following Conventional Commits (`feat: add new feature`).
6.  Push to your branch (`git push origin feature/your-feature-name`).
7.  Open a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgements

-   Ollama for making local LLMs accessible.
-   Tone.js for powerful web audio capabilities.
-   Jest for a delightful testing experience.

---

**Happy Distilling!**