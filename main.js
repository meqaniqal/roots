// main.js

document.addEventListener('DOMContentLoaded', () => {
    const sourceDocumentTextarea = document.getElementById('sourceDocument');
    const processButton = document.getElementById('processButton');
    const fileInput = document.getElementById('fileInput');

    // Trigger file input click when process button is clicked (for now, will change later)
    // For now, we'll use the process button to trigger file input for testing.
    // This will be replaced with actual processing logic later.
    processButton.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => { sourceDocumentTextarea.value = e.target.result; };
            reader.readAsText(file);
        }
    });
});