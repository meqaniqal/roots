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

## 4. Project Structure

-   **Test Files:** Tests will reside in a `__tests__` directory or be named `*.test.js` (e.g., `documentProcessor.test.js`).

---

*This document is intended for initial setup. For ongoing development plans, architectural decisions, and current status, refer to `DEV_LOG.md`.*