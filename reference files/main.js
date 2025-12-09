document.addEventListener('DOMContentLoaded', () => {
    let originalIdeas = [];
    let distilledIdeas = [];
    let currentIndex = 0;
    let bookmarks = [];
    let hiddenIdeas = [];
    let extraIdeas = [];
    let currentBrowseMode = 'original'; // 'original', 'extra', or 'hidden'
    let isEditing = false;
    let isSimpleView = false;
    let sessionFilename = null;
    let originalFilename = null; 
    let messageTimeout = null;
    let lastFocusedContext = {
        element: null,
        selection: ''
    };
    let iconJustClicked = false;

    // AI-related state
    let isAiMode = false;
    let textForAiQuery = ''; // Variable to hold text for the next AI query
    let activeSourceArea = 'ideas'; // 'ideas' or 'ai', tracks which text area is the source for actions
    let correctionsManager = null;
    let testbedManager = null;
    let exclusionManager = null;
    let aiManager = null;
    let ambientComposerManager = null;
    let formattingManager = null;
    let animationManagerInstance = null;

    // System Prompt Library
    let systemPrompts = [];
    const defaultSystemPromptText = "You are an insightful assistant. I am reflecting on the following question(s) to myself. Your task is to help me confirm, question, or revise. Provide constructive feedback, alternative perspectives, and related questions that could inspire breakthrough insights:";
    const storyPromptText = "Your response will be just a short story where someone, based on insight gained from these questions to myself, responds in a way that inspires a universally preferred improvement in the world. Your story should be no more than 300 words.";

    // DOM elements
    const fileInput = document.getElementById('fileInput');
    const currentIdeaTextArea = document.getElementById('currentIdea');
    const distilledContentTextArea = document.getElementById('distilledContent');
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const distillButton = document.getElementById('distillButton');
    const sortButton = document.getElementById('sortButton');
    const saveSessionButton = document.getElementById('saveSession');
    const saveDistilledButton = document.getElementById('saveDistilled');
    const saveRemainderButton = document.getElementById('saveRemainderButton');
    const resortRemainderButton = document.getElementById('resortRemainderButton');
    const insertDistilledButton = document.getElementById('insertDistilledButton');
    const remainingIdeasEl = document.getElementById('remainingIdeas');
    const intelivizControls = document.getElementById('intelivizControls');
    const generateIntelivizButton = document.getElementById('generateIntelivizButton');
    const shortcutsBar = document.getElementsByClassName('shortcutsBar')[0];
    const documentTitleEl = document.getElementById('documentTitle');
    const toggleWidthButton = document.getElementById('toggleWidthButton');
    const appIconContainer = document.getElementById('appIconContainer');
    const appIcon = document.getElementById('appIcon');
    const containerEl = document.querySelector('.container');
    const fontSizeSlider = document.getElementById('fontSizeSlider');
    const headerTitleH1 = document.querySelector('.header-title h1');

    // Extra controls
    const toggleExtraControlsButton = document.getElementById('toggleExtraControlsButton');
    const extraIdeaControls = document.getElementById('extraIdeaControls');
    const saveControls = document.getElementById('saveControls');
    const bookmarkControls = document.getElementById('bookmarkControls');
    const addBookmarkButton = document.getElementById('addBookmarkButton');
    const bookmarkSelect = document.getElementById('bookmarkSelect');
    const deleteBookmarkButton = document.getElementById('deleteBookmarkButton');

    // AI-related DOM elements
    const toggleAiSettingsButton = document.getElementById('toggleAiSettingsButton');
    const colorThemeButton = document.getElementById('colorThemeButton');
    const aiSettingsDiv = document.getElementById('aiSettings');
    const ollamaModelSelect = document.getElementById('ollamaModelSelect');
    const systemPromptTextArea = document.getElementById('systemPrompt');
    const newInstructionButton = document.getElementById('newInstructionButton');
    const toggleHideThinkingButton = document.getElementById('toggleHideThinkingButton');
    const aiResponseContainer = document.getElementById('aiResponseContainer');
    const aiResponseTextArea = document.getElementById('aiResponse');
    const closeAiButton = document.getElementById('closeAiButton');
    const toggleAiResponseViewButton = document.getElementById('toggleAiResponseViewButton');
    const corsErrorContainer = document.getElementById('corsErrorContainer');
    const promptLibrarySelect = document.getElementById('promptLibrarySelect');
    const prevPromptButton = document.getElementById('prevPromptButton');
    const nextPromptButton = document.getElementById('nextPromptButton');
    const savePromptButton = document.getElementById('savePromptButton');
    const deletePromptButton = document.getElementById('deletePromptButton');
    const downloadPromptsButton = document.getElementById('downloadPromptsButton');
    const filterControls = document.getElementById('filterControls');
    const aiBridgeTop = document.getElementById('aiBridgeTop');
    const aiBridgeBottom = document.getElementById('aiBridgeBottom');
    const askAiFromIdeas = document.getElementById('askAiFromIdeas');
    const askAiDownFromTop = document.getElementById('askAiDownFromTop');
    const askAiFromResponse = document.getElementById('askAiFromResponse');
    const askAiFromDistilled = document.getElementById('askAiFromDistilled');
    const filterInput = document.getElementById('filterInput');
    const excludeSentenceButton = document.getElementById('excludeSentenceButton');
    const filterButton = document.getElementById('filterButton');
    const chatModeCheckbox = document.getElementById('chatModeCheckbox');
    const chatModeSettings = document.getElementById('chatModeSettings');
    const truncationStrategy = document.getElementById('truncationStrategy');
    const summarizeHistoryButton = document.getElementById('summarizeHistoryButton');
    const clearHistoryButton = document.getElementById('clearHistoryButton');
    const summarizeModelSelect = document.getElementById('summarizeModelSelect');
    const exportCorrectionsButton = document.getElementById('exportCorrectionsButton');
    const loadExclusionsInput = document.getElementById('loadExclusionsInput');
    const manageCorrectionsButton = document.getElementById('manageCorrectionsButton');
    
    const animationSelect = document.getElementById('animationSelect');
    const animationOptions = document.getElementById('animationOptions');
    const opacityControl = document.getElementById('opacityControl');
    const speedControl = document.getElementById('speedControl');
    const densityControl = document.getElementById('densityControl');
    const blendModeControl = document.getElementById('blendModeControl');
    const animationOpacitySlider = document.getElementById('animationOpacitySlider');
    const animationOpacityValue = document.getElementById('animationOpacityValue');
    const animationSpeedSlider = document.getElementById('animationSpeedSlider');
    const animationSpeedValue = document.getElementById('animationSpeedValue');
    const animationDensitySlider = document.getElementById('animationDensitySlider');
    const animationDensityValue = document.getElementById('animationDensityValue');
    const animationBlendModeSelect = document.getElementById('animationBlendModeSelect');
    const mazeAnimationOptions = document.getElementById('mazeAnimationOptions');
    const mazeCellSizeSlider = document.getElementById('mazeCellSizeSlider');
    const mazeCellSizeValue = document.getElementById('mazeCellSizeValue');
    const mazeMorphSpeedSlider = document.getElementById('mazeMorphSpeedSlider');
    const mazeMorphSpeedValue = document.getElementById('mazeMorphSpeedValue');
    const mazeWallThicknessSlider = document.getElementById('mazeWallThicknessSlider');
    const mazeWallThicknessValue = document.getElementById('mazeWallThicknessValue');
    const gridRoadAnimationOptions = document.getElementById('gridRoadAnimationOptions');
    const roadSpeedSlider = document.getElementById('roadSpeedSlider');
    const roadSpeedValue = document.getElementById('roadSpeedValue');
    const roadCurveSlider = document.getElementById('roadCurveSlider');
    const roadCurveValue = document.getElementById('roadCurveValue');
    const roadWidthSlider = document.getElementById('roadWidthSlider');
    const roadWidthValue = document.getElementById('roadWidthValue');
    const mountainHeightSlider = document.getElementById('mountainHeightSlider');
    const mountainHeightValue = document.getElementById('mountainHeightValue');
    const geneticArtAnimationOptions = document.getElementById('geneticArtAnimationOptions');
    const geneticArtTransitionSlider = document.getElementById('geneticArtTransitionSlider');
    const geneticArtTransitionValue = document.getElementById('geneticArtTransitionValue');
    const geneticArtMutationSlider = document.getElementById('geneticArtMutationSlider');
    const geneticArtMutationValue = document.getElementById('geneticArtMutationValue');
    const geneticArtResolutionSlider = document.getElementById('geneticArtResolutionSlider');
    const geneticArtResolutionValue = document.getElementById('geneticArtResolutionValue');
    const geneticArtQuantizeSlider = document.getElementById('geneticArtQuantizeSlider');
    const geneticArtQuantizeValue = document.getElementById('geneticArtQuantizeValue');
    const geneticArtGoldenRatioSlider = document.getElementById('geneticArtGoldenRatioSlider');
    const geneticArtGoldenRatioValue = document.getElementById('geneticArtGoldenRatioValue');
    const structuralAnimationOptions = document.getElementById('structuralAnimationOptions');
    const structuralTurbulenceSlider = document.getElementById('structuralTurbulenceSlider');
    const structuralTurbulenceValue = document.getElementById('structuralTurbulenceValue');
    const structuralComplexitySlider = document.getElementById('structuralComplexitySlider');
    const structuralComplexityValue = document.getElementById('structuralComplexityValue');
    const structuralEvolutionSpeedSlider = document.getElementById('structuralEvolutionSpeedSlider');
    const structuralEvolutionSpeedValue = document.getElementById('structuralEvolutionSpeedValue');
    const structuralRenderScaleSlider = document.getElementById('structuralRenderScaleSlider');
    const structuralRenderScaleValue = document.getElementById('structuralRenderScaleValue');
    const structuralPhysicsOptions = document.getElementById('structuralPhysicsOptions');
    const structuralRepulsionSlider = document.getElementById('structuralRepulsionSlider');
    const structuralRepulsionValue = document.getElementById('structuralRepulsionValue');
    const structuralAttractionSlider = document.getElementById('structuralAttractionSlider');
    const structuralAttractionValue = document.getElementById('structuralAttractionValue');



    const openTestbedButton = document.getElementById('openTestbedButton');
    const toggleAmbientMusicButton = document.getElementById('toggleAmbientMusicButton');
    const rhythmicModulationSlider = document.getElementById('rhythmicModulationSlider');
    const rhythmicModulationValue = document.getElementById('rhythmicModulationValue');
    const ambientComposerOptions = document.getElementById('ambientComposerOptions');
    const volumeSlider = document.getElementById('volumeSlider');
    const volumeValue = document.getElementById('volumeValue');
    const tempoSlider = document.getElementById('tempoSlider');
    const tempoValue = document.getElementById('tempoValue');
    const keySelect = document.getElementById('keySelect');
    const modeSelect = document.getElementById('modeSelect');
    const complexitySlider = document.getElementById('complexitySlider');
    const complexityValue = document.getElementById('complexityValue');
    const reverbSlider = document.getElementById('reverbSlider');
    const reverbValue = document.getElementById('reverbValue');
    const delaySlider = document.getElementById('delaySlider');
    const delayValue = document.getElementById('delayValue');
    const delayTimeSlider = document.getElementById('delayTimeSlider');
    const delayTimeValue = document.getElementById('delayTimeValue');
    const arpeggioSlider = document.getElementById('arpeggioSlider');
    const arpeggioValue = document.getElementById('arpeggioValue');
    const filterSlider = document.getElementById('filterSlider');
    const filterValue = document.getElementById('filterValue');
    const numChordsSlider = document.getElementById('numChordsSlider');
    const numChordsValue = document.getElementById('numChordsValue');
    const keyChangeSlider = document.getElementById('keyChangeSlider');
    const keyChangeValue = document.getElementById('keyChangeValue');
    const maxNotesSlider = document.getElementById('maxNotesSlider');
    const maxNotesValue = document.getElementById('maxNotesValue');
    const rhythmicVariationSlider = document.getElementById('rhythmicVariationSlider');
    const rhythmicVariationValue = document.getElementById('rhythmicVariationValue');


    // Theming
    const themes = [
        { name: 'Green', values: { '--bg-color': '#003300', '--textarea-bg-color': '#e8f5e9', '--textarea-text-color': 'black', '--text-color': 'white', '--button-bg-color': '#4CAF50', '--border-color': '#4CAF50', '--header-text-color': '#ccffcc', '--body-bg-color': 'black', '--ai-response-text-color': '#005500', '--ai-border-color': 'lightseagreen', '--warning-color': '#FFD700', '--ai-border-color-busy': 'orange', '--ai-border-color-error': 'red' } },
        { name: 'Dark', values: { '--bg-color': '#282c34', '--textarea-bg-color': '#3a3f4b', '--textarea-text-color': '#abb2bf', '--text-color': '#abb2bf', '--button-bg-color': '#61afef', '--border-color': '#61afef', '--header-text-color': '#e5c07b', '--body-bg-color': '#21252b', '--ai-response-text-color': '#98c379', '--ai-border-color': '#56b6c2', '--warning-color': '#e5c07b', '--ai-border-color-busy': '#d19a66', '--ai-border-color-error': '#e06c75' } },
        { name: 'Light', values: { '--bg-color': '#ffffff', '--textarea-bg-color': '#f8f9fa', '--textarea-text-color': 'black', '--text-color': 'black', '--button-bg-color': '#007bff', '--border-color': '#007bff', '--header-text-color': '#343a40', '--body-bg-color': '#e9ecef', '--ai-response-text-color': '#28a745', '--ai-border-color': '#17a2b8', '--warning-color': '#ffc107', '--ai-border-color-busy': '#fd7e14', '--ai-border-color-error': '#dc3545' } },
        { name: 'Solarized Dark', values: { '--bg-color': '#002b36', '--textarea-bg-color': '#073642', '--textarea-text-color': '#839496', '--text-color': '#839496', '--button-bg-color': '#268bd2', '--border-color': '#2aa198', '--header-text-color': '#b58900', '--body-bg-color': '#00212b', '--ai-response-text-color': '#2aa198', '--ai-border-color': '#2aa198', '--warning-color': '#b58900', '--ai-border-color-busy': '#cb4b16', '--ai-border-color-error': '#dc322f' } },
        { name: 'Nord', values: { '--bg-color': '#2E3440', '--textarea-bg-color': '#3B4252', '--textarea-text-color': '#D8DEE9', '--text-color': '#ECEFF4', '--button-bg-color': '#5E81AC', '--border-color': '#4C566A', '--header-text-color': '#88C0D0', '--body-bg-color': '#242933', '--ai-response-text-color': '#A3BE8C', '--ai-border-color': '#81A1C1', '--warning-color': '#EBCB8B', '--ai-border-color-busy': '#D08770', '--ai-border-color-error': '#BF616A' } },
        { name: 'Paper', values: { '--bg-color': '#eeeeee', '--textarea-bg-color': '#ffffff', '--textarea-text-color': '#444444', '--text-color': '#444444', '--button-bg-color': '#d73737', '--border-color': '#d73737', '--header-text-color': '#005f87', '--body-bg-color': '#dfdfdf', '--ai-response-text-color': '#008700', '--ai-border-color': '#005f87', '--warning-color': '#af5f00', '--ai-border-color-busy': '#d75f00', '--ai-border-color-error': '#d70000' } }
    ];
    let currentThemeIndex = 0;

    // Function to apply a theme
    const applyTheme = (index) => {
        const theme = themes[index];
        Object.keys(theme.values).forEach(key => {
            document.documentElement.style.setProperty(key, theme.values[key]);
        });
        localStorage.setItem('textractorThemeIndex', index.toString()); // Save theme index to local storage
    };

    // Function to apply font size
    const applyFontSize = (size) => {
        const sizePx = `${size}px`;
        document.documentElement.style.setProperty('--main-font-size', sizePx);
        localStorage.setItem('textractorFontSize', size);
        // Also update the slider's value in case this was called from initialization
        fontSizeSlider.value = size;
    };

    /**
     * Parses the AI model's response to extract valence, complexity, and intensity.
     * @param {string} responseText - The raw text from the AI model.
     * @returns {{valence: number, complexity: number, intensity: number}|null} The parsed data or null if parsing fails.
     */
    const parseIntelivizResponse = (responseText) => {
        console.log("Raw AI response for inteliviz:", responseText);
        try {
            // Find the first '{' and the last '}' to extract the JSON part of the response.
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                console.error("Inteliviz Parser: No JSON object found in the response.");
                return null;
            }

            const parsed = JSON.parse(jsonMatch[0]);
            const { valence, complexity, intensity } = parsed;

            if (typeof valence === 'number' && typeof complexity === 'number' && typeof intensity === 'number') {
                const result = {
                    valence: Math.max(-1, Math.min(1, valence)),
                    complexity: Math.max(0, Math.min(1, complexity)),
                    intensity: Math.max(0, Math.min(1, intensity)),
                };
                console.log("Successfully parsed inteliviz data:", result);
                return result;
            }
        } catch (error) {
            console.error("Inteliviz Parser: Error parsing JSON from AI response.", error);
        }
        return null;
    };

    /**
     * Queries the summarizer model with the current text.
     * @param {string} text - The input text from the ideas textarea.
     * @returns {Promise<object>} A promise that resolves to { valence, complexity, intensity }.
     */
    const querySummarizerModel = async (text) => {
        console.log("Querying summarizer model with text:", text.substring(0, 100) + "...");

        const customPrompt = `Analyze the following text for its emotional and intellectual content. Respond ONLY with a single JSON object containing three keys: "valence" (a number from -1 for negative to 1 for positive), "complexity" (a number from 0 for simple to 1 for complex), and "intensity" (a number from 0 for calm to 1 for energetic). Text: "${text}"`;

        try {
            // The aiManager.query function updates the UI but doesn't return the text.
            // So, we await its completion and then read the result from the UI element.
            await aiManager.query(customPrompt, { model: summarizeModelSelect.value, isRawQuery: true });
            const rawResponse = aiResponseTextArea.value || aiResponseTextArea.innerText;
            
            // Add a check to ensure rawResponse is a string before parsing.
            if (typeof rawResponse !== 'string') {
                console.error("Inteliviz Query: Could not get a string response from the AI response area.");
            }
            const parsedData = (typeof rawResponse === 'string') ? parseIntelivizResponse(rawResponse) : null;

            if (parsedData) return parsedData;

        } catch (error) {
            console.error("Error querying summarizer model:", error);
        }

        // Fallback for failed query or parsing
        console.log("Using fallback random visualization.");
        return {
            valence: Math.random() * 2 - 1,
            complexity: Math.random(),
            intensity: Math.random()
        };
    };

    /**
     * Triggers an automatic update for the IntelligentVisualizer.
     * It queries the AI based on the current idea text and updates the visualizer.
     * This is used to initialize the visualization on page load.
     */
    const triggerIntelivizUpdate = async () => {
        const text = currentIdeaTextArea.value.trim();
        if (!text) {
            console.log("Inteliviz auto-update skipped: No text to analyze.");
            return;
        }

        const meaningData = await querySummarizerModel(text);
        if (animationManagerInstance && animationManagerInstance.getActiveVisualizerName() === 'inteliviz') {
            animationManagerInstance.updateActiveVisualizer({ meaning: meaningData });
        }
    };

    // --- Font Size Slider Logic ---
    const updateSliderRange = (isShiftPressed) => {
        if (isShiftPressed) { // Extended range
            fontSizeSlider.min = '10';
            fontSizeSlider.max = '40';
        } else { // Normal range
            fontSizeSlider.min = '14';
            fontSizeSlider.max = '24';
        }
    };

    fontSizeSlider.addEventListener('mousedown', (e) => updateSliderRange(e.shiftKey));
    fontSizeSlider.addEventListener('input', () => {
        applyFontSize(fontSizeSlider.value);
    });

    // Helper function to auto-resize textareas
    const autoResizeTextArea = (element) => {
        if (!element) return;
        const scrollY = window.scrollY;
        element.style.height = 'auto';
        // Use scrollHeight to set the new height, respecting min-height from CSS
        // CSS max-height will naturally cap the visible height and add scrollbars if scrollHeight exceeds it.
        element.style.height = (element.scrollHeight) + 'px';
        window.scrollTo(window.scrollX, scrollY);
    };

    const updateDocumentTitle = () => {
            const fileToDisplay = sessionFilename || (originalFilename ? `${originalFilename}.txt` : null);
            if (fileToDisplay) {
                // Split the filename by the first underscore and take the first part
                const displayName = fileToDisplay.split('_')[0];
                documentTitleEl.textContent = `(${displayName})`;
            } else {
                documentTitleEl.textContent = '';
            }
    };

    /**
     * Displays a temporary message in the remainingIdeasEl.
     * @param {string} message The message to display.
     * @param {number} [duration=3000] How long to display the message in milliseconds.
     */
    const displayTemporaryMessage = (message, duration = 3000) => {
        if (messageTimeout) {
            clearTimeout(messageTimeout);
        }
        remainingIdeasEl.textContent = message;
        messageTimeout = setTimeout(() => {
            messageTimeout = null;
            updateCurrentIdeaView(); // Restore the correct count after the message.
        }, duration);
    };

    const updateShortcutBar = () => {
        if (isEditing) {
            const activeElement = document.activeElement;
            if (activeElement === currentIdeaTextArea) {
                shortcutsBar.innerText = 'Editing Idea: ; to exit.';
            } else if (activeElement === distilledContentTextArea) {
                shortcutsBar.innerText = 'Editing Distilled: ; to exit.';
            } else if (activeElement === systemPromptTextArea) {
                shortcutsBar.innerText = 'Editing System Prompt.';
            } else if (activeElement === aiResponseTextArea) {
                shortcutsBar.innerText = 'AI Response (Editing): ; to unfocus, Shift+; to close.';
            } else if (activeElement === filterInput) {
                shortcutsBar.innerText = 'Typing filter query. Press Enter to filter.';
            }
        } else { // Not editing
            if (isAiMode) {
                if(aiManager && aiManager.isFullAiResponseMode()) {
                    shortcutsBar.innerText = 'Shortcuts: ←/j, →/k: nav ideas. ;: closeAI.';
                } else {
                    shortcutsBar.innerText = 'Shortcuts: ←/j, →/k: nav AI response. ;: closeAI. m/↓: distill.';
                }
            } else {
                shortcutsBar.innerText = 'Shortcuts: ←/j, →/k: nav. ↓/m:  distill. a,z: edit idea/distilled. Shift+A: AskAI.';
            }
        }
    };

    // Event listeners
    window.addEventListener('beforeunload', saveSessionToLocalStorage); // Fallback
    fileInput.addEventListener('change', loadFile);
    prevButton.addEventListener('click', () => moveUp());
    nextButton.addEventListener('click', () => moveDown());
    distillButton.addEventListener('click', distillCurrent);
    sortButton.addEventListener('click', sortDistilled);
    saveSessionButton.addEventListener('click', saveSession);
    saveDistilledButton.addEventListener('click', saveDistilled);
    saveRemainderButton.addEventListener('click', handleSaveRemainder);
    resortRemainderButton.addEventListener('click', handleResortRemainder);
    insertDistilledButton.addEventListener('click', handleInsertDistilled);
    exportCorrectionsButton.addEventListener('click', () => correctionsManager.exportData());
    loadExclusionsInput.addEventListener('change', (e) => exclusionManager.importData(e.target.files[0]));
    manageCorrectionsButton.addEventListener('click', () => correctionsManager.openManagementUI());
    openTestbedButton.addEventListener('click', () => testbedManager.open());

    addBookmarkButton.addEventListener('click', addBookmark);
    deleteBookmarkButton.addEventListener('click', deleteBookmark);
    bookmarkSelect.addEventListener('change', jumpToBookmark);
    bookmarkSelect.addEventListener('focus', handleBookmarkSelectFocus);
    bookmarkSelect.addEventListener('blur', handleBookmarkSelectBlur);
    
    toggleWidthButton.addEventListener('click', () => {
        containerEl.classList.toggle('full-width');
    });

    function toggleSimpleView() {
        isSimpleView = !isSimpleView;
        iconJustClicked = true; // Set flag to prevent immediate mouseover effect
        // Use a timeout to reset the flag. This is more reliable than mouseout alone.
        setTimeout(() => {
            iconJustClicked = false;
        }, 100); // A short 100ms cooldown

        document.body.classList.toggle('simple-view', isSimpleView);
    
        if (isSimpleView) {
            appIcon.src = 'on.png';
            appIcon.title = 'Switch to normal mode';
            headerTitleH1.style.visibility = 'hidden'; // Hide H1 in simple view
        } else {
            appIcon.src = 'tractor_icon.png';
            headerTitleH1.style.visibility = 'visible'; // Show H1 in normal view
            appIcon.title = 'Toggle simple distraction-free UI';
        }
    
        if (aiManager && aiManager.isAiMode()) {
            aiManager.processSimpleViewToggle(isSimpleView);
        }
    
        // Ensure textareas resize correctly when controls are hidden/shown
        autoResizeTextArea(currentIdeaTextArea);
    }

    appIconContainer.addEventListener('click', () => {
        toggleSimpleView();
    });

    appIconContainer.addEventListener('mouseover', () => {
        // If the icon was just clicked, ignore this mouseover event.
        // The flag is reset on mouseout or after a short timeout in the click handler.
        if (iconJustClicked) return;

        if (isSimpleView) {
            appIcon.src = 'tractor_icon.png'; // Preview switching to normal
            appIcon.title = 'Switch to normal mode';
            headerTitleH1.textContent = 'Click for normal mode';
            headerTitleH1.style.visibility = 'visible';
        } else {
            headerTitleH1.textContent = 'Click for minimal mode';
            appIcon.src = 'off.png'; // Preview switching to minimal
            appIcon.title = 'Switch to minimal mode';
        }
    });

    appIconContainer.addEventListener('mouseout', () => {
        if (isSimpleView) {
            appIcon.src = 'on.png'; // Restore the 'on' state icon
            appIcon.title = 'Switch to normal mode';
            headerTitleH1.style.visibility = 'hidden';
        } else { // In normal mode, restore the default title and icon after a hover preview
            headerTitleH1.textContent = 'TextTractor'; // Restore H1 text
            appIcon.src = 'tractor_icon.png'; // Restore the normal state icon
            appIcon.title = 'Toggle simple distraction-free UI';
        }
    });

    toggleExtraControlsButton.addEventListener('click', () => {
        const isHidden = extraIdeaControls.style.display === 'none';
        extraIdeaControls.style.display = isHidden ? 'flex' : 'none';
        saveControls.style.display = isHidden ? 'block' : 'none';
        filterControls.style.display = isHidden ? 'inline-flex' : 'none';
        bookmarkControls.style.display = isHidden ? 'inline-flex' : 'none';
        excludeSentenceButton.style.display = isHidden ? 'inline-block' : 'none';
        // The animationManager now handles showing/hiding the intelivizControls.
    });

    filterButton.addEventListener('click', () => {
        const isInputHidden = filterInput.style.display === 'none';
        if (isInputHidden) {
            filterInput.style.display = 'inline-block';
            filterInput.focus();
        } else {
            if (filterInput.value.trim()) {
                handleFilter();
            }
            filterInput.style.display = 'none';
        }
    });

    filterInput.addEventListener('focus', () => { isEditing = true; updateShortcutBar(); });
    filterInput.addEventListener('blur', () => { isEditing = false; updateShortcutBar(); });
    filterInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (filterInput.value.trim()) {
                handleFilter();
            }
            filterInput.style.display = 'none';
        }
    });

    currentIdeaTextArea.addEventListener('focus', () => { isEditing = true; activeSourceArea = 'ideas'; updateShortcutBar(); });
    currentIdeaTextArea.addEventListener('blur', () => { 
        isEditing = false;
        lastFocusedContext = {
            element: currentIdeaTextArea,
            selection: currentIdeaTextArea.value.substring(currentIdeaTextArea.selectionStart, currentIdeaTextArea.selectionEnd)
        };
        updateStateFromIdeaTextArea(false);
        updateShortcutBar(); 
        saveSessionToLocalStorage(); // <-- FIX #1 (Save on blur)
    });
    currentIdeaTextArea.addEventListener('input', () => autoResizeTextArea(currentIdeaTextArea));
    currentIdeaTextArea.addEventListener('keydown', (e) => {
        handleSemicolon(e);
        if (e.key === 'ArrowDown' && currentIdeaTextArea.selectionStart !== currentIdeaTextArea.selectionEnd) {
            e.preventDefault();
            distillCurrent();
        }
        handleCurrentIdeaKeyDown(e);
    });

    distilledContentTextArea.addEventListener('focus', () => { isEditing = true; updateShortcutBar(); });
    distilledContentTextArea.addEventListener('blur', () => { 
        isEditing = false; 
        lastFocusedContext = {
            element: distilledContentTextArea,
            selection: distilledContentTextArea.value.substring(distilledContentTextArea.selectionStart, distilledContentTextArea.selectionEnd)
        };
        updateShortcutBar(); 
        saveSessionToLocalStorage(); // <-- FIX #2 (Save on blur)
    });
    distilledContentTextArea.addEventListener('keydown', (e) => { 
        handleSemicolon(e); 
        if (e.key === 'ArrowDown' && distilledContentTextArea.selectionStart !== distilledContentTextArea.selectionEnd) {
            e.preventDefault();
            distillCurrent();
        }
    });
    document.addEventListener('keydown', handleKeyPress);

    // AI-related event listeners
    askAiFromIdeas.addEventListener('click', () => handleAskAi());
    askAiFromDistilled.addEventListener('click', () => handleAskAi('distilled'));
    askAiFromResponse.addEventListener('click', () => handleAskAi('ai'));

    askAiDownFromTop.addEventListener('click', () => {
        if (isAiMode) {
            handleAskAi('ai');
        } else {
            handleAskAi('distilled');
        }
    });

    toggleAiSettingsButton.addEventListener('click', () => {
        const isHidden = aiSettingsDiv.style.display === 'none';
        aiSettingsDiv.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
            autoResizeTextArea(systemPromptTextArea);
        }
    });

    excludeSentenceButton.addEventListener('click', () => {
        const selection = window.getSelection().toString().trim();
        if (!selection) {
            alert("Please select some text within a sentence to exclude.");
            return;
        }

        // Use the same robust parser as the display logic to find the sentence chunk.
        // This ensures we exclude the correct, self-contained block of markdown.
        // This logic is now internal to the AI manager, so we can't call it directly.
        // A better approach would be to pass the selection to the manager.
        // For now, we'll just add the raw selection.

        if (selection) {
            if (exclusionManager.add(selection)) {
                // Re-process with the new exclusion and update the view.
                // The AI manager needs to be told to re-render.
                // This is a limitation of the current refactor, but we can work around it
                // by re-querying or adding a refresh method to the manager.
                alert("Exclusion added. The AI response will be filtered on the next query.");
            }
        } else {
            alert("Could not find the selected sentence to exclude. The selection might span across multiple formatting blocks or sentences.");
        }
    });

    colorThemeButton.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length; // Cycle to the next theme
        applyTheme(currentThemeIndex); // Apply the new theme and save its index
    });

    aiResponseTextArea.addEventListener('focus', () => { isEditing = true; activeSourceArea = 'ai'; updateShortcutBar(); });
    aiResponseTextArea.addEventListener('blur', () => { 
        isEditing = false; 
        const selection = window.getSelection();
        let selectedText = '';
        if (selection && !selection.isCollapsed && aiResponseTextArea.contains(selection.anchorNode)) {
            selectedText = selection.toString();
        }
        lastFocusedContext = { element: aiResponseTextArea, selection: selectedText };
        updateShortcutBar(); 
    });
    aiResponseTextArea.addEventListener('keydown', (e) => { 
        handleAiResponseSemicolon(e); 
        const selection = window.getSelection();
        if (e.key === 'ArrowDown' && selection && !selection.isCollapsed && aiResponseTextArea.contains(selection.anchorNode)) {
            e.preventDefault();
            distillCurrent();
        }
    });

    systemPromptTextArea.addEventListener('focus', () => { isEditing = true; updateShortcutBar(); });
    systemPromptTextArea.addEventListener('blur', () => { 
        isEditing = false; 
        updateShortcutBar(); 
        saveCurrentSystemPrompt();
    });
    systemPromptTextArea.addEventListener('input', () => autoResizeTextArea(systemPromptTextArea));
    
    newInstructionButton.addEventListener('click', () => {
        promptLibrarySelect.selectedIndex = 0;
        systemPromptTextArea.value = '';
        autoResizeTextArea(systemPromptTextArea);
        systemPromptTextArea.focus();
        saveCurrentSystemPrompt();
    });

    const promptManager = createPromptLibraryManager({
        systemPrompts,
        promptLibrarySelect,
        systemPromptTextArea,
        defaultSystemPromptText,
        storyPromptText,
        autoResizeTextArea,
        saveCurrentSystemPrompt,
        downloadFile
    });

    // Event listener for the new Generate Viz button
    generateIntelivizButton.addEventListener('click', async () => {
        const text = currentIdeaTextArea.value.trim();
        if (!text) {
            alert("Please enter some text in the idea textarea to generate a visualization.");
            return;
        }

        generateIntelivizButton.disabled = true;
        generateIntelivizButton.textContent = 'Generating...';

        try {
            const meaningData = await querySummarizerModel(text);
            if (animationManagerInstance && animationManagerInstance.getActiveVisualizerName() === 'inteliviz') {
                animationManagerInstance.updateActiveVisualizer({ meaning: meaningData });
            }
        } finally {
            generateIntelivizButton.disabled = false;
            generateIntelivizButton.textContent = 'Generate Viz';
        }
    });

    promptLibrarySelect.addEventListener('change', () => {
        promptManager.handlePromptLibraryChange();
        saveCurrentSystemPrompt();
    });
    prevPromptButton.addEventListener('click', () => promptManager.navigatePrompts(-1));
    nextPromptButton.addEventListener('click', () => promptManager.navigatePrompts(1));
    savePromptButton.addEventListener('click', promptManager.handleSavePrompt);
    deletePromptButton.addEventListener('click', promptManager.handleDeletePrompt);
    downloadPromptsButton.addEventListener('click', promptManager.handleDownloadPrompts);

    function saveCurrentSystemPrompt() {
        localStorage.setItem('textractorCurrentSystemPrompt', systemPromptTextArea.value);
    }

    /**
     * Initializes the Tone.js AudioContext after the first user gesture.
     * This is required by modern browsers' autoplay policies.
     */
    function initAudioContext() {
        if (typeof Tone !== 'undefined' && Tone.context.state !== 'running') {
            Tone.start().then(() => {
                console.log('AudioContext started successfully after user gesture.');
            }).catch(e => {
                console.error("Could not start AudioContext:", e);
            });
        }
        // This function is set to run only once, so removing listeners isn't strictly necessary but is good practice.
    }

    async function initialize() {
        loadSessionFromLocalStorage();

        formattingManager = createFormattingManager();

        // Note: The corrections feature is incompatible with the new rich-text (contenteditable)
        // AI response area without significant refactoring of the corrections manager.
        // For now, corrections will only be available on the 'Idea' and 'Distilled' text areas.
        correctionsManager = createCorrectionsManager({
            textareas: [currentIdeaTextArea, distilledContentTextArea],
            downloadFile: downloadFile
        });
        await correctionsManager.initialize();

        exclusionManager = createExclusionManager({
            downloadFile: downloadFile
        });
        exclusionManager.initialize();

        testbedManager = createTestbedManager({
            getSessionData: () => ({
                ideas: originalIdeas, // Use new name
                distilled: distilledContentTextArea.value.split('\n').filter(idea => idea.trim()),
                selection: currentIndex // Use new name
            }),
            downloadFile: downloadFile,
            ollamaModelSelect: ollamaModelSelect
        });
        testbedManager.initialize();

        aiManager = createAiManager({
            // DOM elements
            ollamaModelSelect, systemPromptTextArea, aiResponseContainer, aiResponseTextArea,
            corsErrorContainer, chatModeCheckbox, chatModeSettings, truncationStrategy,
            summarizeHistoryButton, clearHistoryButton, summarizeModelSelect, aiBridgeBottom,
            toggleHideThinkingButton, containerEl, closeAiButton, toggleAiResponseViewButton,
            // Managers
            formattingManager, exclusionManager,
            // Callbacks & data from main
            updateShortcutBar,
            defaultSystemPromptText,
            isAiModeActive: () => isAiMode,
            onAiModeChange: (newIsAiMode) => {
                isAiMode = newIsAiMode;
                if (isAiMode) {
                    activeSourceArea = 'ai';
                } else {
                    activeSourceArea = 'ideas';
                }
            },
            distillCallback: (textToDistill) => {
                distilledContentTextArea.value += (distilledContentTextArea.value ? '\n' : '') + textToDistill;
                autoResizeTextArea(distilledContentTextArea);
                saveSessionToLocalStorage();
            },
            isSimpleView: () => isSimpleView,
            triggerIntelivizUpdate: triggerIntelivizUpdate // Pass the new function to the manager
        });
        aiManager.initialize();

        animationManagerInstance = createAnimationManager({
            animationSelect, animationOptions, opacityControl, speedControl, densityControl,
            blendModeControl, intelivizControls,
            animationOpacitySlider, animationOpacityValue, animationSpeedSlider, animationSpeedValue,
            animationDensitySlider, animationDensityValue, animationBlendModeSelect, mazeAnimationOptions,
            mazeCellSizeSlider, mazeCellSizeValue, mazeMorphSpeedSlider, mazeMorphSpeedValue,
            mazeWallThicknessSlider, mazeWallThicknessValue, gridRoadAnimationOptions, roadSpeedSlider,
            roadSpeedValue, roadCurveSlider, roadCurveValue, roadWidthSlider, roadWidthValue,
            mountainHeightSlider, mountainHeightValue,
            geneticArtAnimationOptions, geneticArtTransitionSlider, geneticArtTransitionValue,
            geneticArtMutationSlider, geneticArtMutationValue, geneticArtResolutionSlider,
            geneticArtResolutionValue, geneticArtQuantizeSlider, geneticArtQuantizeValue,
            geneticArtGoldenRatioSlider, geneticArtGoldenRatioValue,
            // Structural Visualizer
            structuralAnimationOptions, structuralTurbulenceSlider, structuralTurbulenceValue,
            structuralComplexitySlider, structuralComplexityValue, structuralEvolutionSpeedSlider, structuralEvolutionSpeedValue,
            structuralRenderScaleSlider, structuralRenderScaleValue, structuralPhysicsOptions,
            structuralRepulsionSlider, structuralRepulsionValue, structuralAttractionSlider,
            structuralAttractionValue,
             ambientComposerOptions, volumeSlider, volumeValue,
            currentIdeaTextArea, // Pass textarea for text input
            tempoSlider, tempoValue, keySelect, modeSelect, complexitySlider, complexityValue, arpeggioSlider,
            arpeggioValue, delayTimeSlider, delayTimeValue,
            reverbSlider, reverbValue, delaySlider, delayValue, filterSlider, filterValue,
            numChordsSlider, numChordsValue, keyChangeSlider, keyChangeValue,
            maxNotesSlider, maxNotesValue
        });

        animationManagerInstance.initialize();

        await promptManager.loadSystemPrompts();

        const composer = new AmbientComposer({ enabled: false });
        ambientComposerManager = createAmbientComposerManager({
            composer,
            toggleButton: toggleAmbientMusicButton,
            controlsContainer: ambientComposerOptions,
            volumeSlider, volumeValue,
            tempoSlider, tempoValue,
            keySelect, modeSelect,
            complexitySlider, complexityValue,
            reverbSlider, reverbValue,
            delaySlider, delayValue,
            delayTimeSlider, delayTimeValue,
            filterSlider, filterValue,
            arpeggioSlider, arpeggioValue,
            numChordsSlider, numChordsValue,
            keyChangeSlider, keyChangeValue,
            maxNotesSlider, maxNotesValue,
            rhythmicModulationSlider, rhythmicModulationValue,
            rhythmicVariationSlider, rhythmicVariationValue
        });
        await ambientComposerManager.initialize();


        currentThemeIndex = parseInt(localStorage.getItem('textractorThemeIndex') || '0');
        applyTheme(currentThemeIndex);
        await aiManager.fetchOllamaModels();

        // Initialize font size from local storage or default
        const savedFontSize = localStorage.getItem('textractorFontSize') || '18';
        applyFontSize(savedFontSize);

        filterButton.title = `Filter Guide:
- 'term1,term2': AND logic
- '!term': Exclude
- '(pre)word(suf)': Affixes
- ' whole word ': Whole word match
- 'two words': Phrase, fallback to AND`;

        const savedPrompt = localStorage.getItem('textractorCurrentSystemPrompt');
        if (savedPrompt !== null) {
            systemPromptTextArea.value = savedPrompt;
            promptLibrarySelect.selectedIndex = 0;
        } else {
            saveCurrentSystemPrompt();
        }

        autoResizeTextArea(systemPromptTextArea);
        autoResizeTextArea(currentIdeaTextArea);
        autoResizeTextArea(distilledContentTextArea); // Ensure distilled content also auto-resizes on load
        updateCurrentIdeaView();
        updateShortcutBar();
        updateDocumentTitle();
        
        animationManagerInstance.loadAndApplySettings();

        // Add event listeners to start the audio context on the first user gesture.
        window.addEventListener('click', initAudioContext, { once: true });
        window.addEventListener('keydown', initAudioContext, { once: true });
    }

    initialize().catch(err => console.error("Initialization failed:", err));

    function handleSemicolon(e) {
        if (e.key === ';') {
            e.preventDefault(); 
            e.stopPropagation();
            const textarea = e.target;
            const selection = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd);
            
            if (textarea === currentIdeaTextArea) {
                 textForAiQuery = selection || textarea.value; // Save selection or all text for idea pane
            } else if (textarea === distilledContentTextArea) {
                 if (selection) {
                     textForAiQuery = selection; // Only save if there's a selection for distill pane
                 } else {
                     textForAiQuery = ''; // Clear it otherwise
                 }
            }
            textarea.blur(); 
        }
    }

    function handleCurrentIdeaKeyDown(e) {
        const textarea = e.target;
        if (textarea !== currentIdeaTextArea) return;

        // Move selection to beginning of sentence on ArrowLeft
        if (e.key === 'ArrowLeft' && textarea.selectionStart !== textarea.selectionEnd) {
            e.preventDefault();
            const originalText = textarea.value;
            const selectionStart = textarea.selectionStart;
            const selectionEnd = textarea.selectionEnd;

            // Extract selection and the rest of the text
            const selection = originalText.substring(selectionStart, selectionEnd);
            const textBefore = originalText.substring(0, selectionStart);
            const textAfter = originalText.substring(selectionEnd);

            // Re-capitalize the selection to be the new start
            let movedText = selection.trim();
            movedText = movedText.charAt(0).toUpperCase() + movedText.slice(1);
    
            // Un-capitalize the old start of the sentence
            let restOfText = (textBefore + textAfter).replace(/\s+/g, ' ').trim();
            if (restOfText) {
                restOfText = restOfText.charAt(0).toLowerCase() + restOfText.slice(1);
            }
    
            // Reassemble and update
            const newText = [movedText, restOfText].filter(Boolean).join(' ');
            textarea.value = newText;
    
            // Place cursor at the end of the moved text, without selecting.
            const newCursorPosition = movedText.length;
            textarea.setSelectionRange(newCursorPosition, newCursorPosition);
        }
    }
    function handleAiResponseSemicolon(e) {
        if (e.key === ';' && e.shiftKey) {
            e.preventDefault();
            e.stopPropagation();
            aiManager.close();
            return;
        }
        if (e.key === ';' && !e.shiftKey) {
            e.preventDefault();
            e.stopPropagation();
            const textarea = e.target;
            const selectionText = window.getSelection().toString();
            if (selectionText) {
                textForAiQuery = selectionText; // Only save if there's a selection for AI pane
            } else {
                textForAiQuery = ''; // Clear it otherwise, don't grab the whole text
            }
            textarea.blur();
        }
    }

    async function handleAskAi(source = 'ideas') {
        if (document.activeElement && typeof document.activeElement.blur === 'function') {
            document.activeElement.blur();
        }

        let ideaToQuery = '';
        switch (source) {
            case 'ideas':
                updateStateFromIdeaTextArea();
                const ideaSelection = currentIdeaTextArea.value.substring(currentIdeaTextArea.selectionStart, currentIdeaTextArea.selectionEnd).trim();
                ideaToQuery = ideaSelection || currentIdeaTextArea.value.trim();
                if (!ideaToQuery) {
                    alert("Please load a file or type an idea before asking the AI.");
                    return;
                }
                break;
            case 'distilled':
                const distilledSelection = distilledContentTextArea.value.substring(distilledContentTextArea.selectionStart, distilledContentTextArea.selectionEnd).trim();
                ideaToQuery = distilledSelection || distilledContentTextArea.value.trim();
                if (!ideaToQuery) {
                    alert("The distilled ideas area is empty. Please add some ideas first.");
                    return;
                }
                break;
            case 'ai':
                ideaToQuery = aiManager.getTextForQuery();
                if (!ideaToQuery) {
                    alert("The AI response area is empty. There is nothing to query.");
                    return;
                }
                break;
        }

        if (ideaToQuery) {
            await aiManager.query(ideaToQuery);
        }
    }

    function loadSessionFromLocalStorage() {
        const savedSession = localStorage.getItem('textractorSession');
        if (savedSession) {
            const data = JSON.parse(savedSession);
            
            sessionFilename = data.fileName;
            originalFilename = data.originalFilename;
            hiddenIdeas = data.hiddenIdeas || [];
            distilledIdeas = data.distilled || [];
            bookmarks = data.bookmarks || [];

            if (data.mode) {
                // --- NEW 3-Stage Model format ---
                originalIdeas = data.ideas || [];
                extraIdeas = data.extraIdeas || [];
                currentBrowseMode = data.mode;
                currentIndex = data.index || 0;
            } else {
                // --- OLD "Append Model" format ---
                originalIdeas = (data.ideas || []).filter(idea => idea !== '--new--');
                extraIdeas = []; // No extra ideas in old format
                currentBrowseMode = 'original';
                currentIndex = data.selection || 0;
            }
            
            distilledContentTextArea.value = distilledIdeas.join('\n');
            if (testbedManager) testbedManager.setState(data.testbed);
            
            autoResizeTextArea(distilledContentTextArea);
            remainingIdeasEl.style.visibility = 'visible';
        } else {
            currentIdeaTextArea.placeholder = "Type an idea to begin.";
            remainingIdeasEl.style.visibility = 'hidden';
        }
    }

    function saveSessionToLocalStorage() {
        const distilledIdeasFromTextArea = distilledContentTextArea.value.split('\n').filter(idea => idea.trim());
        const sessionData = {
            fileName: sessionFilename,
            originalFilename: originalFilename,
            ideas: originalIdeas, // Renamed
            extraIdeas: extraIdeas, // Added
            hiddenIdeas: hiddenIdeas,
            distilled: distilledIdeasFromTextArea,
            bookmarks: bookmarks,
            mode: currentBrowseMode, // Added
            index: currentIndex, // Renamed
            testbed: testbedManager ? testbedManager.getState() : undefined
        };
        localStorage.setItem('textractorSession', JSON.stringify(sessionData));
    }

    function loadFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        // Check for prompt library file
        if (file.name === 'prompts.json') {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const loadedPrompts = JSON.parse(e.target.result);
                    if (Array.isArray(loadedPrompts) && loadedPrompts.every(p => p.title && typeof p.text === 'string')) {                        
                        systemPrompts.length = 0; // Clear original array
                        Array.prototype.push.apply(systemPrompts, loadedPrompts); // Add new items
                        promptManager.saveSystemPrompts();
                        promptManager.updatePromptLibraryUI(1); // Select first prompt
                        alert('Prompt library loaded successfully.');
                    } else {
                        alert('Invalid prompts.json format. Must be an array of {title, text} objects.');
                    }
                } catch (err) {
                    alert('Error parsing prompts.json: ' + err.message);
                }
            };
            reader.readAsText(file);
            fileInput.value = null;
            return; // Stop further processing
        } else if (file.name === 'corrections.json') {
            if (correctionsManager) {
                correctionsManager.importData(file);
            } else {
                alert("Corrections manager not initialized yet.");
            }
            fileInput.value = null;
            return;
        } else if (file.name === 'exclusions.json') {
            if (exclusionManager) {
                exclusionManager.importData(file);
            } else {
                alert("Exclusion manager not initialized yet.");
            }
            fileInput.value = null;
            return;
        }
        // localStorage.removeItem('textractorSession'); // <-- THIS LINE IS DELETED
        if (aiManager) aiManager.close(); 
        remainingIdeasEl.style.visibility = 'visible';

        if (file.name.endsWith('.json')) { 
            sessionFilename = file.name;
            originalFilename = null;
            const reader = new FileReader();
            reader.onload = (e) => {
                const data = JSON.parse(e.target.result);
        
                hiddenIdeas = data.hiddenIdeas || [];
                distilledIdeas = data.distilled || [];
                bookmarks = data.bookmarks || [];

                if (data.mode) {
                    // --- NEW 3-Stage Model format ---
                    originalIdeas = data.ideas || [];
                    extraIdeas = data.extraIdeas || [];
                    currentBrowseMode = data.mode;
                    currentIndex = data.index || 0;
                } else {
                    // --- OLD "Append Model" format ---
                    originalIdeas = (data.ideas || []).filter(idea => idea !== '--new--');
                    extraIdeas = [];
                    currentBrowseMode = 'original';
                    currentIndex = data.selection || 0;
                }

                if (testbedManager) testbedManager.setState(data.testbed);

                updateCurrentIdeaView();
                distilledContentTextArea.value = distilledIdeas.join('\n');
                autoResizeTextArea(distilledContentTextArea);
                saveSessionToLocalStorage(); // <-- FIX #3 (Save on load)
            };
            reader.readAsText(file);
        } else if (file.name.endsWith('.txt')) { 
            originalFilename = file.name.split('.')[0]; 
            sessionFilename = null; 
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target.result;
                originalIdeas = text.split('\n').filter(line => line.trim()); // Use new name
                originalIdeas = Array.from(new Set(originalIdeas));
                originalIdeas.sort((a, b) => a.length - b.length);
            
                // Reset all other state
                currentIndex = 0; // Use new name
                extraIdeas = [];
                hiddenIdeas = [];
                bookmarks = [];
                distilledIdeas = [];
                currentBrowseMode = 'original';
            
                distilledContentTextArea.value = '';
                autoResizeTextArea(distilledContentTextArea);
                updateCurrentIdeaView();
                saveSessionToLocalStorage(); // <-- FIX #4 (Save on load)
            };
            reader.readAsText(file);
        }
        updateDocumentTitle();
        fileInput.value = null; // <-- Keep this fix, it's good practice
    }
    
    /**
     * Updates the active idea list based on the content of currentIdeaTextArea.
     * Handles splitting ideas into multiple sentences and moving subsequent sentences to extraIdeas.
     * @returns {boolean|null} True if an idea was split, null if an idea was deleted, false otherwise (simple edit or no change).
     * @param {boolean} [allowSplit=true] - If false, the function will only save the text as a single idea and not split it.
     */
    function updateStateFromIdeaTextArea(allowSplit = true) {
        const ideaText = currentIdeaTextArea.value.trim();
        let activeList;
        
        if (currentBrowseMode === 'original') {
            activeList = originalIdeas;
        } else if (currentBrowseMode === 'extra') {
            activeList = extraIdeas;
        } else {
            activeList = hiddenIdeas;
        }
    
        // Handle empty list case (which might happen if user deletes all ideas)
        if (activeList.length === 0) { // Case 1: Active list is empty
            if (ideaText) {
                 // If the user is in 'original' and types in the blank box
                 if (currentBrowseMode === 'original') {
                    originalIdeas.push(ideaText);
                    currentIndex = 0;
                 } // Do not allow adding new ideas from blank 'extra' or 'hidden' sections
            }
            return false; // Added a new idea, not a split or deletion
        }
        
        if (currentIndex >= activeList.length) {
            // This could happen if the list was just emptied
            currentIndex = Math.max(0, activeList.length - 1);
            if (activeList.length === 0) return; // List is truly empty
        }
        
        if (!ideaText) { // Case 2: Idea was deleted (textarea cleared)
            // --- Deleting an idea ---
            const oldIndex = currentIndex;
            activeList.splice(currentIndex, 1);
            
            if (currentBrowseMode === 'original') {
                updateBookmarksOnSplice(oldIndex, 1, 0);
            }
            
            // Adjust index to stay in bounds
            currentIndex = Math.min(currentIndex, activeList.length - 1);
            if (activeList.length === 0) currentIndex = 0; // Reset index if list is now empty
            
            displayTemporaryMessage("Idea deleted.");
            return null; // Indicate deletion
        }
        
        // Case 3: Idea was split into multiple sentences
        const sentences = ideaText.split(/(?<!\w\.\w.)(?<![A-Z][a-z]\.)(?<=\.|\?)\s/g).filter(s => s.trim());
        
        if (allowSplit && sentences.length > 1) {
            // --- Splitting an idea ---
            activeList[currentIndex] = sentences[0]; // Update current idea
            const newIdeas = sentences.slice(1);
            extraIdeas.push(...newIdeas); // Always add new ideas to extraIdeas
            currentIdeaTextArea.value = sentences[0]; // Update the view to prevent re-splitting
            autoResizeTextArea(currentIdeaTextArea);    // Adjust height after changing content
            displayTemporaryMessage(`Moved ${newIdeas.length} extra idea(s) to 'Extra Ideas' section.`);
            return true; // Indicate split
        } else {
            // Case 4: Simple edit, or split not allowed. Just save the full text.
            activeList[currentIndex] = ideaText;
            return false; // Indicate simple edit or no change
        }
    }

    function updateCurrentIdeaView() {
        if (messageTimeout) return; // Don't update view if a temporary message is showing.

        let activeList = originalIdeas;
        let remainingText = '';
        
        if (currentBrowseMode === 'original') {
            activeList = originalIdeas;
            const remaining = originalIdeas.length - currentIndex - 1;
            remainingText = `Remaining: ${Math.max(0, remaining)} ideas`;
        } else if (currentBrowseMode === 'extra') {
            activeList = extraIdeas;
            const remaining = extraIdeas.length - currentIndex;
            remainingText = `Extra ideas: ${Math.max(0, remaining)}`;
        } else if (currentBrowseMode === 'hidden') {
            activeList = hiddenIdeas;
            const remaining = hiddenIdeas.length - currentIndex;
            remainingText = `Hidden ideas: ${Math.max(0, remaining)}`;
        }
        
        if (activeList.length > 0 && currentIndex < activeList.length) {
            currentIdeaTextArea.value = activeList[currentIndex];
            currentIdeaTextArea.placeholder = "";
        } else {
            // Handle empty list or out-of-bounds index
            currentIdeaTextArea.value = '';
            currentIdeaTextArea.placeholder = "No ideas in this section.";
            if (currentBrowseMode === 'original' && activeList.length === 0) {
                 currentIdeaTextArea.placeholder = "Type an idea to begin.";
            }
        }
        
        remainingIdeasEl.textContent = remainingText;
        autoResizeTextArea(currentIdeaTextArea);

        // Trigger structural visualizer update if it's active
        if (animationManagerInstance && animationManagerInstance.getActiveVisualizerName() === 'structural') {
            const structuralVisualizer = animationManagerInstance.getVisualizer('structural');
            if (structuralVisualizer && typeof structuralVisualizer.setText === 'function') {
                structuralVisualizer.setText(currentIdeaTextArea.value);
            }
        }
        updateBookmarkUI();
    }
    
    function updateAiResponseView() {
        let content = '';
        if(isFullAiResponseMode){
            content = aiIdeas.join('\n\n');
        } else {
            if (aiIdeas.length > 0 && aiSelection < aiIdeas.length) {
                content = aiIdeas[aiSelection].trim();
            } else if (aiIdeas.length > 0) {
                content = aiIdeas[aiIdeas.length - 1].trim();
            } else {
                content = '';
            }
        }

        // If in simple view, strip <think> tags from the content before rendering.
        if (isSimpleView) {
            content = content.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
        }

        // Temporarily enable wide mode for tables when not in full-response mode
        if (!isFullAiResponseMode) {
            const isTable = content.trim().startsWith('|');
            if (isTable) {
                if (!containerEl.classList.contains('full-width')) {
                    containerEl.classList.add('full-width');
                    isTableWideMode = true;
                }
            } else {
                if (isTableWideMode) {
                    containerEl.classList.remove('full-width');
                    isTableWideMode = false;
                }
            }
        }

        aiResponseTextArea.innerHTML = formattingManager.markdownToHtml(content);
    }

    function moveUp() {
        const actionResult = updateStateFromIdeaTextArea(); // Save current idea first
    
        if (actionResult === true || actionResult === null) { // Idea split or deleted
            // The temporary message system will handle updating the view after its timeout.
            saveSessionToLocalStorage();
            return; // Do not navigate
        }

        if (currentBrowseMode === 'hidden') {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                // Transition to previous mode
                if (extraIdeas.length > 0) {
                    currentBrowseMode = 'extra';
                    currentIndex = extraIdeas.length - 1;
                } else if (originalIdeas.length > 0) {
                    currentBrowseMode = 'original';
                    currentIndex = originalIdeas.length - 1;
                }
            }
        } else if (currentBrowseMode === 'extra') {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                // Transition to previous mode
                if (originalIdeas.length > 0) {
                    currentBrowseMode = 'original';
                    currentIndex = originalIdeas.length - 1;
                }
            }
        } else if (currentBrowseMode === 'original') {
            if (currentIndex > 0) {
                currentIndex--;
            }
        }
    
        updateCurrentIdeaView();
        saveSessionToLocalStorage();
    }

    function moveDown() {
        const actionResult = updateStateFromIdeaTextArea(); // Save current idea first
    
        if (actionResult === true || actionResult === null) { // Idea split or deleted
            // The temporary message system will handle updating the view after its timeout.
            saveSessionToLocalStorage();
            return; // Do not navigate
        }
        if (currentBrowseMode === 'original') {
            if (currentIndex < originalIdeas.length - 1) {
                currentIndex++;
            } else {
                // Transition to next mode
                if (extraIdeas.length > 0) {
                    currentBrowseMode = 'extra';
                    currentIndex = 0;
                } else if (hiddenIdeas.length > 0) {
                    currentBrowseMode = 'hidden';
                    currentIndex = 0;
                }
            }
        } else if (currentBrowseMode === 'extra') {
            if (currentIndex < extraIdeas.length - 1) {
                currentIndex++;
            } else {
                // Transition to next mode
                if (hiddenIdeas.length > 0) {
                    currentBrowseMode = 'hidden';
                    currentIndex = 0;
                }
            }
        } else if (currentBrowseMode === 'hidden') {
            if (currentIndex < hiddenIdeas.length - 1) {
                currentIndex++;
            }
        }
    
        updateCurrentIdeaView();
        saveSessionToLocalStorage();
    }

    function handleKeyPress(e) {
        // If focus is inside the testbed modal, disable main app shortcuts.
        if (document.activeElement && document.activeElement.closest('#testbedModal')) {
            return;
        }

        if (correctionsManager && correctionsManager.isCorrectionsModeActive()) {
            switch (e.key) {
                case 'ArrowLeft':
                case 'j':
                    e.preventDefault();
                    correctionsManager.navigate(-1);
                    break;
                case 'ArrowRight':
                case 'k':
                    e.preventDefault();
                    correctionsManager.navigate(1);
                    break;
                case 'Enter':
                    e.preventDefault();
                    correctionsManager.apply();
                    break;
                case 'Escape':
                    e.preventDefault();
                    correctionsManager.cancel();
                    break;
            }
            return; // Stop further key processing
        }

        // Allow global shortcuts like Shift+I if the active element is a textarea,
        // but not if it's another input type where the user is actively typing.
        const isTypingInInput = document.activeElement && ['TEXTAREA', 'INPUT'].includes(document.activeElement.tagName) || document.activeElement.isContentEditable;
        if (isTypingInInput) {
            // Special case: allow Shift+; to close AI panel even when editing
            if (isAiMode && e.key === ';' && e.shiftKey) {
                 e.preventDefault();
                 aiManager.close();
            }
            // Otherwise, let the element's own keydown handlers manage the event
            return;
        }

        if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
            document.activeElement.blur();
        }
        
        if (isAiMode && e.key === ';') {
            e.preventDefault();
            aiManager.close();
            return;
        }
        
        const canNavigateAi = isAiMode && aiManager && !aiManager.isFullAiResponseMode() && aiManager.getAiIdeas().length > 0;

        switch (e.key) {
            case 'ArrowLeft': case 'j':
                e.preventDefault();
                // Step-through AI response only if AI mode is on, not streaming, and in sentence view.
                if (canNavigateAi) {
                    aiManager.navigatePrev();
                } else {
                    // Otherwise, always navigate ideas.
                    moveUp();
                }
                break;
            case 'ArrowRight': case 'k':
                e.preventDefault();
                // Step-through AI response only if AI mode is on, not streaming, and in sentence view.
                if (canNavigateAi) {
                    aiManager.navigateNext();
                } else {
                    // Otherwise, always navigate ideas.
                    moveDown();
                }
                break;
            case 'm': case 'ArrowDown':
                e.preventDefault(); distillCurrent(); break;
            case 'h':
                e.preventDefault(); handleHideCurrent(); break;
            case 'a':
                currentIdeaTextArea.focus(); e.preventDefault(); break;
            case 'A':
                if (e.shiftKey) {
                    e.preventDefault();
                    if (lastFocusedContext.element) {
                        let source;
                        let queryText;

                        if (lastFocusedContext.element === currentIdeaTextArea) source = 'ideas';
                        else if (lastFocusedContext.element === distilledContentTextArea) source = 'distilled';
                        else if (lastFocusedContext.element === aiResponseTextArea) source = 'ai';

                        if (lastFocusedContext.selection) {
                            queryText = lastFocusedContext.selection;
                        } else {
                            queryText = lastFocusedContext.element.value || aiManager.getTextForQuery();
                        }
                        aiManager.query(queryText);
                    } else {
                        handleAskAi('ideas'); // Fallback to default if no context is set
                    }
                }
                break;
            case '`':
                if (!e.shiftKey) { // Ensure it's just the backtick
                    e.preventDefault();
                    toggleSimpleView();
                }
                break;
            case '^': // Shift + 6
                if (e.shiftKey && isAiMode) {
                    e.preventDefault();
                    aiManager.toggleResponseView();
                }
                break;
            case 'X':
                if (e.shiftKey) {
                    e.preventDefault();
                    const isHidden = saveDistilledButton.style.display === 'none';
                    saveDistilledButton.style.display = isHidden ? '' : 'none';
                }
                break;
            case '?':
                e.preventDefault();
                togglePunctuation();
                break;
            case 'I':
                if (e.shiftKey && !isEditing) {
                    e.preventDefault();
                    togglePerson();
                }
                break;
            case 'z':
                distilledContentTextArea.focus(); e.preventDefault(); break; // 'a' is handled by the isTypingInInput check
        }
    }

    function togglePunctuation() {
        updateStateFromIdeaTextArea(false); // Save any pending edits
        let text = currentIdeaTextArea.value.trim();
        if (!text) return;

        // This logic is intended for single-sentence ideas
        if (text.includes('. ') || text.includes('? ')) {
            // If it looks like multiple sentences, do nothing.
            return;
        }

        if (text.endsWith('?')) {
            text = text.slice(0, -1) + '.';
        } else if (text.endsWith('.')) {
            text = text.slice(0, -1) + '?';
        } else {
            text += '?';
        }
        currentIdeaTextArea.value = text;
        updateStateFromIdeaTextArea(false); // Save the change
        saveSessionToLocalStorage();
    }

    function togglePerson() {
        updateStateFromIdeaTextArea(false); // Save any pending edits
        let text = currentIdeaTextArea.value;
        if (!text) return;

        // Define comprehensive, order-sensitive replacement sets
        const toSecondPerson = [
            // Verb conjugations (must come before pronoun swaps)
            [/\bI am\b/g, 'you are'], [/\bI'm\b/g, "you're"], [/\bI was\b/g, 'you were'],
            [/\bI've\b/g, "you've"], [/\bI have\b/g, 'you have'],
            [/\bI'll\b/g, "you'll"], [/\bI will\b/g, 'you will'],
            [/\bI'd\b/g, "you'd"], [/\bI would\b/g, 'you would'],
            // Pronouns and possessives
            [/\bmy\b/g, 'your'], [/\bMy\b/g, 'Your'],
            [/\bmine\b/g, 'yours'], [/\bMine\b/g, 'Yours'],
            [/\bmyself\b/g, 'yourself'], [/\bMyself\b/g, 'Yourself'],
            [/\bme\b/g, 'you'], [/\bMe\b/g, 'You'],
            [/\bI\b/g, 'you'], // 'I' is always a standalone word
        ];

        const toFirstPerson = [
            // Verb conjugations
            [/\byou are\b/gi, 'I am'], [/\byou're\b/gi, "I'm"], [/\byou were\b/gi, 'I was'],
            [/\byou've\b/gi, "I've"], [/\byou have\b/gi, 'I have'],
            [/\byou'll\b/gi, "I'll"], [/\byou will\b/gi, 'I will'],
            [/\byou'd\b/gi, "I'd"], [/\byou would\b/gi, 'I would'],
            // Pronouns and possessives
            [/\byour\b/gi, 'my'], [/\byours\b/gi, 'mine'],
            [/\byourself\b/gi, 'myself'],
            [/\byou\b/gi, 'I'],
        ];

        const isFirstPerson = /\b(I|me|my|myself)\b/i.test(text);
        const isSecondPerson = /\b(you|your|yourself)\b/i.test(text);

        const replacements = isFirstPerson ? toSecondPerson : (isSecondPerson ? toFirstPerson : []);
        let newText = replacements.reduce((acc, [search, replace]) => acc.replace(search, replace), text);

        // After all replacements, ensure the first letter is capitalized if it's a second-person pronoun.
        if (isFirstPerson && newText.length > 0) {
            const firstWord = newText.split(' ')[0].toLowerCase();
            if (['you', 'your', 'yours', 'yourself'].includes(firstWord)) {
                newText = newText.charAt(0).toUpperCase() + newText.slice(1);
            }
        }

        currentIdeaTextArea.value = newText;
        updateStateFromIdeaTextArea(false); // Save the change
        saveSessionToLocalStorage();
    }

    // Bookmark Functions
    function updateBookmarksOnSplice(startIndex, deleteCount, addCount) {
        const shiftAmount = addCount - deleteCount;
        if (shiftAmount === 0) return;

        const newBookmarks = [];
        for (const bm of bookmarks) {
            if (bm < startIndex) {
                // Bookmarks before the splice are unaffected
                newBookmarks.push(bm);
            } else if (bm >= startIndex && bm < startIndex + deleteCount) {
                // This bookmark was on a deleted item. It's gone.
            } else if (bm >= startIndex + deleteCount) {
                // This bookmark was after the deleted items. Shift it.
                newBookmarks.push(bm + shiftAmount);
            }
        }
        bookmarks = newBookmarks;
    }

    function addBookmark() {
        if (currentBrowseMode !== 'original') return;
        if (originalIdeas.length === 0) return;
        if (!bookmarks.includes(currentIndex)) {
            bookmarks.push(currentIndex);
            bookmarks.sort((a, b) => a - b);
            updateBookmarkUI();
            saveSessionToLocalStorage();
        }
    }

    function deleteBookmark() {
        if (currentBrowseMode !== 'original') return;
        const indexToDelete = bookmarks.indexOf(currentIndex);
        if (indexToDelete > -1) {
            bookmarks.splice(indexToDelete, 1);
            updateBookmarkUI();
            saveSessionToLocalStorage();
        }
    }

    function handleBookmarkSelectFocus() {
        if (bookmarks.length === 0) return;

        bookmarkSelect.classList.add('active');
        bookmarkSelect.innerHTML = ''; // Clear the single display option

        // Populate with all bookmarks
        bookmarks.forEach(index => {
            const option = document.createElement('option');
            option.value = index;
            const ideaText = originalIdeas[index] ? originalIdeas[index].substring(0, 30) + (originalIdeas[index].length > 30 ? '...' : '') : `(Index ${index})`;
            option.textContent = `${index}: ${ideaText}`;
            bookmarkSelect.appendChild(option);
        });

        // Set the selected value if the current idea is a bookmark
        const isCurrentBookmarked = bookmarks.includes(currentIndex);
        if (isCurrentBookmarked) {
            bookmarkSelect.value = currentIndex;
        } else {
            // Add a placeholder if the current item isn't a bookmark
            const placeholder = document.createElement('option');
            placeholder.textContent = "Select a bookmark...";
            placeholder.value = "-1"; // an invalid value
            placeholder.disabled = true;
            placeholder.selected = true;
            bookmarkSelect.insertBefore(placeholder, bookmarkSelect.firstChild);
        }
    }

    function handleBookmarkSelectBlur() {
        // The 'change' event fires before 'blur', so we just need to reset the UI.
        updateBookmarkUI();
    }

    function jumpToBookmark() {
        const selectedIndex = parseInt(bookmarkSelect.value, 10);
        if (!isNaN(selectedIndex) && bookmarks.includes(selectedIndex)) {
            currentIndex = selectedIndex;
            updateCurrentIdeaView();
            saveSessionToLocalStorage();
        }
    }

    function updateBookmarkUI() {
        if (currentBrowseMode !== 'original') {
            bookmarkSelect.style.display = 'none';
            deleteBookmarkButton.style.display = 'none';
            addBookmarkButton.disabled = true;
            return;
        }
        const hasBookmarks = bookmarks && bookmarks.length > 0;

        resortRemainderButton.textContent = 'Sort ↑';
        resortRemainderButton.title = 'Sort remaining ideas by length';
        bookmarkSelect.classList.remove('active');

        if (!hasBookmarks) {
            bookmarkSelect.style.display = 'none';
            deleteBookmarkButton.style.display = 'none';
            addBookmarkButton.disabled = (originalIdeas.length === 0);
            return;
        }

        bookmarkSelect.style.display = 'inline-block';
        bookmarkSelect.innerHTML = '';

        const displayOption = document.createElement('option');
        displayOption.textContent = 'idea# ' + (currentIndex + 1);
        bookmarkSelect.appendChild(displayOption);
        bookmarkSelect.title = `Current idea: ${currentIndex + 1}. Click to see ${bookmarks.length} bookmarks.`;

        const isCurrentBookmarked = bookmarks.includes(currentIndex);
        deleteBookmarkButton.style.display = isCurrentBookmarked ? 'inline-block' : 'none';
        addBookmarkButton.disabled = isCurrentBookmarked || (originalIdeas.length === 0);
    }

    /**
     * Finds any selected text across the main text areas.
     * @returns {{text: string, source: string, element: HTMLElement}|null}
     */
    function getSelectionInfo() {
        // Check textareas first
        for (const area of [currentIdeaTextArea, distilledContentTextArea]) {
            if (area.selectionStart !== area.selectionEnd) {
                return {
                    text: area.value.substring(area.selectionStart, area.selectionEnd),
                    source: area.id === 'currentIdea' ? 'ideas' : 'distilled',
                    element: area
                };
            }
        }

        // Check contenteditable AI response div
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed && aiResponseContainer.style.display !== 'none') {
            const range = selection.getRangeAt(0);
            if (aiResponseTextArea.contains(range.commonAncestorContainer)) {
                return {
                    text: selection.toString(),
                    source: 'ai-copy', // Special source type for copy-only
                    element: aiResponseTextArea
                };
            }
        }

        return null;
    }

    function distillCurrent() {
        let ideaToDistill;
        const selectionInfo = getSelectionInfo();
        const isAIStreaming = aiResponseTextArea.classList.contains('is-busy');

        if (selectionInfo && selectionInfo.text.trim()) {
            // --- Priority 1: A selection exists ---
            ideaToDistill = selectionInfo.text.trim();

            if (selectionInfo.source === 'ideas' || selectionInfo.source === 'distilled') {
                // If selection is from a textarea, CUT the text.
                const el = selectionInfo.element;
                const start = el.selectionStart;
                el.value = el.value.substring(0, start) + el.value.substring(el.selectionEnd);
                el.selectionStart = el.selectionEnd = start; // Move cursor to cut point
                if (selectionInfo.source === 'ideas') {
                    updateStateFromIdeaTextArea(false); // Save the change to the backing array.
                }
            }
            // If selection is from 'ai-copy', we just copy the text, not cut.

        } else if (isAIStreaming) {
            // --- Priority 2: No selection, AI is streaming ---
            // Source is always the entire content of the ideas textarea.
            ideaToDistill = currentIdeaTextArea.value.trim();
        
        } else if (activeSourceArea === 'ai' && isAiMode && !isAIStreaming) {
            // --- Priority 3: No selection, AI is idle, last focus was AI area ---
            // Source is the currently displayed content of the AI response area.
            ideaToDistill = aiResponseTextArea.innerText.trim();
            // Note: We are not removing the text from the AI response area.
        
        } else {
            // --- Priority 4: No selection, last focus was ideas area (or default) ---
            updateStateFromIdeaTextArea(); // Make sure latest edit is processed before distilling
            
            let activeList;
            if (currentBrowseMode === 'original') activeList = originalIdeas;
            else if (currentBrowseMode === 'extra') activeList = extraIdeas;
            else activeList = hiddenIdeas;

            if (activeList.length > 0 && currentIndex < activeList.length) {
                ideaToDistill = activeList.splice(currentIndex, 1)[0];
                if (currentBrowseMode === 'original') {
                    updateBookmarksOnSplice(currentIndex, 1, 0);
                }
                currentIndex = Math.min(currentIndex, activeList.length - 1);
                if (activeList.length === 0) currentIndex = 0;
                updateCurrentIdeaView();
            } else if (currentBrowseMode === 'original' && currentIdeaTextArea.value.trim()) {
                // Special case for typing in a blank originalIdeas view and distilling
                ideaToDistill = currentIdeaTextArea.value.trim();
                currentIdeaTextArea.value = '';
                autoResizeTextArea(currentIdeaTextArea);
            } else {
                return; // Nothing to distill
            }
        }

        if (ideaToDistill) {
            distilledContentTextArea.value += (distilledContentTextArea.value.trim() ? '\n' : '') + ideaToDistill;
            autoResizeTextArea(distilledContentTextArea);
            saveSessionToLocalStorage();
        }
    }

    function handleHideCurrent() {
        updateStateFromIdeaTextArea(); // Save any edits first
    
        if (currentBrowseMode === 'hidden') {
            alert("Cannot hide an idea that is already hidden.");
            return;
        }

        let activeList = (currentBrowseMode === 'original') ? originalIdeas : extraIdeas;
        if (currentIndex >= activeList.length || activeList.length === 0) {
             // Check for the "type in blank" case in 'original' mode
            if (currentBrowseMode === 'original' && currentIdeaTextArea.value.trim()) {
                 hiddenIdeas.push(currentIdeaTextArea.value.trim());
                 currentIdeaTextArea.value = '';
                 autoResizeTextArea(currentIdeaTextArea);
                 saveSessionToLocalStorage();
            }
            return; // Nothing to hide
        }

        const ideaToHide = activeList.splice(currentIndex, 1)[0];
        if (ideaToHide) {
            hiddenIdeas.push(ideaToHide);
            
            if (currentBrowseMode === 'original') {
                updateBookmarksOnSplice(currentIndex, 1, 0);
            }

            currentIndex = Math.min(currentIndex, activeList.length - 1);
            if (activeList.length === 0) currentIndex = 0;
            
            updateCurrentIdeaView();
            saveSessionToLocalStorage();
        }
    }

    function sortDistilled() {
        let ideas = distilledContentTextArea.value
            .split('\n')
            .map(idea => idea.trim())
            .filter(idea => idea);
        //Use a Set to get unique ideas, then convert back to array:
        ideas=Array.from(new Set(ideas));
        ideas.sort((a, b) => a.length - b.length);
        distilledContentTextArea.value = ideas.join('\n');
        autoResizeTextArea(distilledContentTextArea);
    }

    function handleInsertDistilled() {
        const distilledText = distilledContentTextArea.value.trim();
        if (!distilledText) {
            alert("No distilled ideas to insert.");
            return;
        }
        const newIdeas = distilledText.split('\n').filter(line => line.trim());
        if (newIdeas.length === 0) return;

        // Insert new ideas at the current position in originalIdeas
        originalIdeas.splice(currentIndex, 0, ...newIdeas);
        updateBookmarksOnSplice(currentIndex, 0, newIdeas.length);

        // The view will now show the first of the inserted ideas.
        updateCurrentIdeaView();

        // Clear the distilled content text area and save the session
        distilledContentTextArea.value = '';
        autoResizeTextArea(distilledContentTextArea);
        saveSessionToLocalStorage();
        alert(`${newIdeas.length} idea(s) inserted.`);
    }

    function handleFilter() {
        if (currentBrowseMode !== 'original') {
            alert("Filtering is only available in the 'Original Ideas' section.");
            return;
        }
        const filterText = filterInput.value;
        if (!filterText.trim()) {
            alert("Please enter text to filter by.");
            return;
        }

        const affectedBookmarks = bookmarks.filter(bm => bm >= currentIndex);
        if (affectedBookmarks.length > 0) {
            if (!confirm(`Filtering will reorder the remaining ideas and clear ${affectedBookmarks.length} bookmark(s) at or after the current position. Continue?`)) {
                return;
            }
            // Keep only bookmarks that are before the current selection
            bookmarks = bookmarks.filter(bm => bm < currentIndex);
        }

        if (currentIndex >= originalIdeas.length) {
            alert("No remaining ideas to filter.");
            return;
        }

        const remainder = originalIdeas.slice(currentIndex);

        const filterFunction = (ideas, fText, phraseAsWords) => {
            const criteria = fText.split(',').map(c => c.trim()).filter(Boolean);
            if (criteria.length === 0) return [];

            return ideas.filter(idea => {
                const ideaLower = idea.toLowerCase();
                return criteria.every(crit => {
                    const isExclusion = crit.startsWith('!');
                    const term = isExclusion ? crit.substring(1) : crit;

                    // --- Term Parsing Logic ---
                    const prefixMatch = term.match(/^\(([^)]+)\)/);
                    const suffixMatch = term.match(/\(([^)]+)\)$/);
                    let core = term;
                    let prefixes = [];
                    let suffixes = [];

                    if (prefixMatch) {
                        prefixes = prefixMatch[1].split(',').map(p => p.trim());
                        core = core.substring(prefixMatch[0].length);
                    }
                    if (suffixMatch) {
                        suffixes = suffixMatch[1].split(',').map(s => s.trim());
                        core = core.substring(0, core.length - suffixMatch[0].length);
                    }

                    // --- Match Evaluation Logic ---
                    let isMatch;

                    // Case 1: Affixes are present
                    if (prefixes.length > 0 || suffixes.length > 0) {
                        const variations = [core];
                        prefixes.forEach(p => variations.push(p + core));
                        suffixes.forEach(s => variations.push(core + s));
                        
                        const lowerVariations = variations.map(v => v.toLowerCase());
                        isMatch = lowerVariations.some(v => ideaLower.includes(v));
                    }
                    // Case 2: Phrase fallback logic
                    else if (term.includes(' ') && phraseAsWords) {
                        const words = term.split(/\s+/).filter(Boolean);
                        isMatch = words.every(word => ideaLower.includes(word.toLowerCase()));
                    }
                    // Case 3: Simple word or phrase
                    else {
                        isMatch = ideaLower.includes(term.toLowerCase());
                    }

                    // --- Final Decision (Inclusion/Exclusion) ---
                    return isExclusion ? !isMatch : isMatch;
                });
            });
        };

        let ideasToMove = filterFunction(remainder, filterText, false);

        if (ideasToMove.length === 0 && filterText.includes(' ')) {
            ideasToMove = filterFunction(remainder, filterText, true);
        }

        if (ideasToMove.length === 0) {
            alert("No ideas found matching the filter.");
            return;
        }

        ideasToMove.sort((a, b) => a.length - b.length);

        const ideasToMoveSet = new Set(ideasToMove);
        const remainderNotMoved = remainder.filter(idea => !ideasToMoveSet.has(idea));

        originalIdeas.splice(currentIndex, remainder.length, ...ideasToMove, ...remainderNotMoved);

        updateCurrentIdeaView();
        saveSessionToLocalStorage();
        filterInput.value = '';
        alert(`${ideasToMove.length} idea(s) moved.`);
    }

    function handleResortRemainder() {
        let activeList;
        if (currentBrowseMode === 'original') {
            activeList = originalIdeas;
        } else if (currentBrowseMode === 'extra') {
            activeList = extraIdeas;
        } else {
            activeList = hiddenIdeas;
        }
    
        if (currentIndex >= activeList.length - 1) {
            alert("Not enough remaining ideas in this section to sort.");
            return;
        }
    
        // Only check for bookmarks if we are in the original ideas section
        if (currentBrowseMode === 'original') {
            const affectedBookmarks = bookmarks.filter(bm => bm >= currentIndex);
            if (affectedBookmarks.length > 0) {
                if (!confirm(`Resorting will reorder remaining original ideas and clear ${affectedBookmarks.length} bookmark(s). Continue?`)) {
                    return;
                }
                bookmarks = bookmarks.filter(bm => bm < currentIndex);
            }
        }
    
        const remainder = activeList.slice(currentIndex);
        remainder.sort((a, b) => a.length - b.length);
        
        // Replace the old remainder with the sorted one
        activeList.splice(currentIndex, remainder.length, ...remainder);
        
        updateCurrentIdeaView(); 
        saveSessionToLocalStorage();
        alert(`Remaining ${remainder.length} ideas in this section have been sorted by length.`);
    }

    function handleSaveRemainder() {
        let activeList;
        if (currentBrowseMode === 'original') activeList = originalIdeas;
        else if (currentBrowseMode === 'extra') activeList = extraIdeas;
        else activeList = hiddenIdeas;

        if (currentIndex >= activeList.length) {
            alert("No remaining ideas to save.");
            return;
        }
        const remainder = activeList.slice(currentIndex);
        const text = remainder.join('\n');
        if (!text.trim()) {
            alert("No remaining ideas to save.");
            return;
        }
        const dateString = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '');
        const filename = `${originalFilename || 'remainder'}_remainder_${dateString}.txt`;
        downloadFile(text, filename, 'text/plain');
    }

    function saveSession() {
        const dateString = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '');
        const cleanFilename = (originalFilename || 'session').replace(/_\d{4}-\d{2}-\d{2}/, '');
        const filename = sessionFilename ? sessionFilename.replace(/_textractor_.*\.json$/, `_textractor_${dateString}.json`) : `${cleanFilename}_textractor_${dateString}.json`;
        
        const distilledIdeasFromTextArea = distilledContentTextArea.value.split('\n').filter(idea => idea.trim());
        const data = JSON.stringify({
            ideas: originalIdeas, // Renamed
            extraIdeas: extraIdeas, // Added
            hiddenIdeas: hiddenIdeas,
            distilled: distilledIdeasFromTextArea,
            bookmarks: bookmarks,
            mode: currentBrowseMode, // Added
            index: currentIndex, // Renamed
            testbed: testbedManager ? testbedManager.getState() : undefined
        }, null, 2);
        
        downloadFile(data, filename, 'application/json');
    }

    function saveDistilled() {
        const distilledIdeasFromTextArea = distilledContentTextArea.value.split('\n').filter(idea => idea.trim());
        const dateString = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '');
        const filename = `${originalFilename || 'distilled'}_distilled_${dateString}.txt`;
        const text = distilledIdeasFromTextArea.join('\n');
        
        downloadFile(text, filename, 'text/plain');
    }

    function downloadFile(content, filename, contentType) {
        const blob = new Blob([content], { type: contentType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    }
});