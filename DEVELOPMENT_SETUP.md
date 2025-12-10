# Development Setup Guide: Idea Distiller App

This document outlines the steps required to set up your local development environment for the Idea Distiller application.

## 1. Prerequisites

-   **Node.js and npm:** Ensure you have Node.js (which includes npm) installed. You can download it from nodejs.org.

## 2. Project Initialization & Dependencies

1.  **Initialize npm (if not already done):**
    Navigate to your project's root directory in the terminal and run:
    ```bash
    npm init -y
    ```
    This creates a `package.json` file.

2.  **Install Jest Testing Framework:**
    Jest is used for unit and integration testing. Install it as a development dependency:
    ```bash
    npm install --save-dev jest
    ```

3.  **Install Property-Based Testing Library (Optional):**
    For advanced testing scenarios like probabilistic input generation, you can install `fast-check`:
    ```bash
    npm install --save-dev fast-check
    ```
    This will add `jest` to your `package.json`'s `devDependencies`.

3.  **Configure `package.json` for Testing:**
    Ensure your `package.json` file has the following script entry to run tests:
    ```json
    {
      "scripts": {
        "test": "jest"
      }
    }
    ```

## 3. Running Tests

### 3.1. Jest Configuration for ES Modules (Babel)

Since our project uses ES Module syntax (`import`/`export`), Jest needs a transpiler like Babel to understand these statements in the Node.js test environment.

1.  **Install Babel dependencies:**
    ```bash
    npm install --save-dev babel-jest @babel/core @babel/preset-env
    ```

2.  **Create `babel.config.js`:**
    Create a file named `babel.config.js` in your project's root directory with the following content:
    ```javascript
    module.exports = {
      presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
    };
    ```


Once Jest is installed and configured, you can run your tests from the terminal in the project root:
```bash
npm test
```
## 4. Ollama Setup

To enable the Idea Distiller application to communicate with your local Ollama instance, you need to ensure Ollama is running with CORS (Cross-Origin Resource Sharing) enabled. We've provided helper scripts for this.

1.  **Install Ollama:** If you haven't already, download and install Ollama from ollama.ai. Pull any models you intend to use (e.g., `ollama pull llama2`, `ollama pull nomic-embed-text`).

2.  **Run the CORS-enabled Launcher Script:**
    Navigate to the `scripts/` directory in your project's root.

    *   **On Windows:**
        ```bash
        .\start-ollama-cors.bat
        ```
    *   **On macOS/Linux:**
        ```bash
        ./start-ollama-cors.sh
        ```
    These scripts will configure Ollama for CORS (if not already done), ensure Ollama is running, and then launch `index.html` in your browser.

## 5. Terminal Setup (Optional)

For an enhanced development experience, particularly with file and directory autosuggestions in your terminal, configuring your shell is highly recommended. This guide focuses on Zsh, common on macOS/Linux.

### 5.1. Zsh Autosuggestions (macOS/Linux)

If you use Zsh (default on macOS Catalina+), the `zsh-autosuggestions` plugin provides command suggestions as you type, based on your history and completions.

1.  **Install `oh-my-zsh` (if not already installed):**
    ```bash
    sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
    ```

2.  **Install `zsh-autosuggestions` plugin:**
    ```bash
    git clone https://github.com/zsh-users/zsh-autosuggestions ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-autosuggestions
    ```

3.  **Enable the plugin in your `.zshrc`:**
    Open `~/.zshrc` (e.g., `code ~/.zshrc`) and add `zsh-autosuggestions` to the `plugins=(...)` array.
    Example:
    ```bash
    plugins=(
        git
        zsh-autosuggestions
        # ... other plugins
    )
    ```

4.  **Apply changes:**
    ```bash
    source ~/.zshrc
    ```
    Or open a new terminal tab/window. Suggestions will appear in a faint color; press `->` (right arrow) to accept.


## 6. Project Structure

-   **Test Files:** Tests will reside in a `__tests__` directory or be named `*.test.js` (e.g., `documentProcessor.test.js`).

---

*This document is intended for initial setup. For ongoing development plans, architectural decisions, and current status, refer to `DEV_LOG.md`.*