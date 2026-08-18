/**
 * Chatbot Core Controller & UI Runtime Engine
 * Manages chat state, streaming AI completion, file attachments, copy code buttons, stop generation, and markdown formatting
 */

// --- STATE MANAGEMENT ---
let isChatOpen = false;
let isFullscreen = false;
let chatMessages = [
    {
        role: 'assistant',
        content: 'నమస్కారం! (Hello!) I am **Chakri AI**, your friendly AI companion who knows everything in the world! 🌟 How can I help you today, my friend?'
    }
];

const defaultApiKey = "";
let apiKey = localStorage.getItem('openrouter_apikey') || localStorage.getItem('openai_apikey') || defaultApiKey;
let activeAbortController = null;

// --- MULTI-THEME MANAGER ENGINE WITH PERSISTENCE ---
const themeIcons = { dark: '🌙', light: '☀️', synthwave: '🌆', onedark: '🎨', solarized: '🌾' };
const themeLabels = { dark: 'Dark', light: 'Light', synthwave: 'Synthwave', onedark: 'One Dark', solarized: 'Solarized' };

function applyTheme(themeKey) {
    const validTheme = themeKey && themeIcons[themeKey] ? themeKey : 'dark';
    document.documentElement.setAttribute('data-theme', validTheme);
    localStorage.setItem('qis_theme', validTheme);

    const iconEl = document.getElementById('currentThemeIcon');
    const labelEl = document.getElementById('currentThemeLabel');
    if (iconEl) iconEl.textContent = themeIcons[validTheme];
    if (labelEl) labelEl.textContent = themeLabels[validTheme];

    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.getAttribute('data-theme-key') === validTheme) {
            opt.classList.add('active');
        }
    });
}

function setTheme(themeKey) {
    applyTheme(themeKey);
    closeThemeDropdown();
}

function toggleThemeDropdown() {
    const dropdown = document.getElementById('themeDropdown');
    if (dropdown) dropdown.classList.toggle('active');
}

function closeThemeDropdown() {
    const dropdown = document.getElementById('themeDropdown');
    if (dropdown) dropdown.classList.remove('active');
}

document.addEventListener('click', (e) => {
    const wrap = document.getElementById('themePickerWrap');
    if (wrap && !wrap.contains(e.target)) {
        closeThemeDropdown();
    }
});

// Initialize saved theme immediately on load
const savedTheme = localStorage.getItem('qis_theme') || 'dark';
applyTheme(savedTheme);

// --- LANGUAGE PICKER MODAL ---
function renderLanguageGrid() {
    const grid = document.getElementById('langGridContainer');
    if (!grid) return;
    grid.innerHTML = '';

    INDIC_LANG_CONFIGS.forEach(lang => {
        const isSelected = activeLanguageMode === lang.code;
        const card = document.createElement('div');
        card.className = `lang-option-card ${isSelected ? 'selected' : ''}`;
        card.onclick = () => selectLanguageMode(lang.code);
        card.innerHTML = `
            <span class="lang-flag">${lang.flag}</span>
            <div class="lang-name-group">
                <span class="lang-main-name">${lang.name}</span>
                <span class="lang-native-name">${lang.label}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openLangModal() {
    renderLanguageGrid();
    document.getElementById('langModal').classList.add('active');
}

function closeLangModal() {
    document.getElementById('langModal').classList.remove('active');
}

function selectLanguageMode(langCode) {
    activeLanguageMode = langCode;
    const found = INDIC_LANG_CONFIGS.find(l => l.code === langCode);
    const triggerLabel = document.getElementById('langTriggerLabel');
    if (triggerLabel && found) {
        triggerLabel.textContent = `${found.flag} ${found.name}`;
    }
    closeLangModal();
}

// --- CHAT WIDGET UI TOGGLES ---
function toggleChat() {
    isChatOpen = !isChatOpen;
    const panel = document.getElementById('chatPanel');
    const fabContainer = document.getElementById('chatFabContainer');
    const overlay = document.getElementById('chatOverlay');

    if (isChatOpen) {
        panel.classList.add('active');
        fabContainer.classList.add('hidden');
        if (overlay) overlay.classList.add('active');
        renderInitialMessages();
    } else {
        panel.classList.remove('active');
        fabContainer.classList.remove('hidden');
        if (overlay) overlay.classList.remove('active');
        if (isFullscreen) toggleFullscreen();
    }
}

function toggleFullscreen() {
    isFullscreen = !isFullscreen;
    const panel = document.getElementById('chatPanel');
    const icon = document.getElementById('fullscreenIcon');

    if (isFullscreen) {
        panel.classList.add('fullscreen');
        icon.innerHTML = `<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>`;
    } else {
        panel.classList.remove('fullscreen');
        icon.innerHTML = `<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>`;
    }
}

function openSettingsModal() {
    const modal = document.getElementById('apiModal');
    const keyInput = document.getElementById('apiKeyInputField');
    keyInput.value = apiKey === defaultApiKey ? '' : apiKey;
    modal.classList.add('active');
}

function closeSettingsModal() {
    document.getElementById('apiModal').classList.remove('active');
}

function saveApiKey() {
    const rawKey = document.getElementById('apiKeyInputField').value.trim();
    if (rawKey) {
        apiKey = rawKey;
        localStorage.setItem('openrouter_apikey', rawKey);
        localStorage.setItem('openai_apikey', rawKey);
    } else {
        apiKey = defaultApiKey;
        localStorage.removeItem('openrouter_apikey');
        localStorage.removeItem('openai_apikey');
    }
    closeSettingsModal();
    addBotMessage("Settings updated! API configurations saved successfully.");
}

async function renderInitialMessages() {
    const greeting = await getWeatherGreeting();
    if (chatMessages.length === 1 && chatMessages[0].role === 'assistant') {
        chatMessages[0].content = greeting;
    }
    const container = document.getElementById('chatMsgContainer');
    if (!container) return;
    container.innerHTML = '';
    chatMessages.forEach(msg => {
        appendMsgToDOM(msg.role, msg.content);
    });
}

async function startNewChat() {
    const greeting = await getWeatherGreeting();
    chatMessages = [
        { role: 'assistant', content: greeting }
    ];
    renderInitialMessages();
}

function appendMsgToDOM(role, content) {
    const container = document.getElementById('chatMsgContainer');
    const msgNode = document.createElement('div');
    msgNode.className = `chat-msg ${role === 'user' ? 'chat-msg-user' : 'chat-msg-bot'}`;

    if (Array.isArray(content)) {
        let htmlStr = '';
        content.forEach(item => {
            if (item.type === 'image_url' && item.image_url?.url) {
                htmlStr += `<img src="${item.image_url.url}" alt="Uploaded image" class="chat-img-thumb" />`;
            } else if (item.type === 'text' && item.text) {
                htmlStr += `<div>${formatMarkdownText(item.text)}</div>`;
            }
        });
        msgNode.innerHTML = htmlStr;
    } else {
        msgNode.innerHTML = formatMarkdownText(content);
    }

    container.appendChild(msgNode);
    scrollToBottom();
}

function scrollToBottom() {
    const container = document.getElementById('chatMsgContainer');
    container.scrollTop = container.scrollHeight;
}

// --- FILE UPLOAD & ATTACHMENT HANDLER ---
let currentAttachedFile = null;

function handleFileSelected(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    const isImage = file.type.startsWith('image/');

    reader.onload = function (event) {
        currentAttachedFile = {
            name: file.name,
            type: file.type,
            isImage: isImage,
            dataUrl: event.target.result
        };

        const previewBox = document.getElementById('fileAttachmentPreview');
        previewBox.style.display = 'flex';
        previewBox.innerHTML = `
            <span class="file-preview-name">${isImage ? '🖼️' : '📄'} ${file.name}</span>
            <button type="button" class="file-preview-remove" onclick="removeAttachedFile()">✕</button>
        `;
    };

    if (isImage) {
        reader.readAsDataURL(file);
    } else {
        reader.readAsText(file);
    }
}

function removeAttachedFile() {
    currentAttachedFile = null;
    document.getElementById('chatFileInput').value = '';
    const previewBox = document.getElementById('fileAttachmentPreview');
    previewBox.style.display = 'none';
    previewBox.innerHTML = '';
}

// --- MARKDOWN TEXT & COPY CODE FORMATTER ---
function formatMarkdownText(text) {
    if (!text || typeof text !== 'string') return '';

    let formatted = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Formatted Code Block Regex with Copy Code Button
    formatted = formatted.replace(/```([a-zA-Z0-9_\-\+]*)\n([\s\S]*?)```/g, function (match, lang, code) {
        const displayLang = lang.trim() || 'code';
        const rawCodeEscaped = code.trim();
        return `
            <div class="code-block-wrapper">
                <div class="code-block-header">
                    <span class="code-block-lang">${displayLang}</span>
                    <button class="code-copy-btn" onclick="copyCodeSnippet(this)">
                        <span>📋</span> <span>Copy code</span>
                    </button>
                </div>
                <pre class="code-block-pre"><code>${rawCodeEscaped}</code></pre>
            </div>
        `;
    });

    // Inline Code
    formatted = formatted.replace(/`([^`]+)`/g, '<code class="chat-inline-code">$1</code>');

    // Headers & Lists
    formatted = formatted
        .replace(/^### (.*$)/gim, '<span class="chat-h3">$1</span>')
        .replace(/^#### (.*$)/gim, '<span class="chat-h4">$1</span>')
        .replace(/^##### (.*$)/gim, '<span class="chat-h5">$1</span>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\[([^\]]+)\]\(query:([^\)]+)\)/g, '<button class="chat-inline-chip" onclick="sendQuickQuery(\'$2\')">✨ $1</button>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="chat-link">$1</a>')
        .replace(/\n\s*-\s*(.*)/g, '<ul class="chat-list"><li>$1</li></ul>')
        .replace(/<\/ul>\s*<ul class="chat-list">/g, '')
        .replace(/\n/g, '<br/>');

    return formatted;
}

function copyCodeSnippet(btnElement) {
    const wrapper = btnElement.closest('.code-block-wrapper');
    if (!wrapper) return;

    const codeNode = wrapper.querySelector('code');
    if (!codeNode) return;

    // Decode HTML entities
    const textArea = document.createElement('textarea');
    textArea.innerHTML = codeNode.innerHTML;
    const textToCopy = textArea.value;

    navigator.clipboard.writeText(textToCopy).then(() => {
        btnElement.classList.add('copied');
        btnElement.innerHTML = '<span>✓</span> <span>Copied!</span>';
        setTimeout(() => {
            btnElement.classList.remove('copied');
            btnElement.innerHTML = '<span>📋</span> <span>Copy code</span>';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy code snippet: ', err);
    });
}

function setChatLoading(isLoading) {
    const sendBtn = document.getElementById('chatSendBtn');

    if (isLoading) {
        sendBtn.classList.add('chat-stop-btn');
        sendBtn.setAttribute('title', 'Stop generating response');
        sendBtn.innerHTML = `
            <svg class="icon-svg" style="width: 1.1rem; height: 1.1rem; fill: #ffffff;" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="2" ry="2"></rect>
            </svg>
        `;
        sendBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            stopAIGeneration();
        };

        const container = document.getElementById('chatMsgContainer');
        const typingNode = document.createElement('div');
        typingNode.className = 'typing-bubble';
        typingNode.id = 'chatTypingIndicator';
        typingNode.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        container.appendChild(typingNode);
    } else {
        sendBtn.classList.remove('chat-stop-btn');
        sendBtn.setAttribute('title', 'Send message');
        sendBtn.innerHTML = `
            <svg class="icon-svg" style="width: 1.1rem; height: 1.1rem;" viewBox="0 0 24 24">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
        `;
        sendBtn.onclick = null;

        const indicator = document.getElementById('chatTypingIndicator');
        if (indicator) indicator.remove();
    }
}

function stopAIGeneration() {
    if (activeAbortController) {
        activeAbortController.abort();
        activeAbortController = null;
        console.log("User aborted AI generation via Stop button.");
    }
}

function isClearChatCommand(text) {
    if (!text || typeof text !== 'string') return false;
    const clean = text.trim().toLowerCase();

    const clearCmdRegex = /^(\/clear|\/delete|clear\s+chat|delete\s+chat|clear\s+history|chat\s+clear\s+cheyi|క్లియర్\s+చాట్|డిలీట్\s+చాట్)$/i;
    return clearCmdRegex.test(clean);
}

function addUserMessage(content) {
    chatMessages.push({ role: 'user', content: content });
    appendMsgToDOM('user', content);
}

function addBotMessage(content) {
    chatMessages.push({ role: 'assistant', content: content });
    appendMsgToDOM('assistant', content);
}

function sendQuickQuery(queryText) {
    if (!isChatOpen) toggleChat();
    const inputField = document.getElementById('chatInput');
    if (inputField) {
        inputField.value = queryText;
        handleChatSubmit(new Event('submit'));
    }
}

async function handleChatSubmit(e) {
    if (e) e.preventDefault();
    const inputField = document.getElementById('chatInput');
    const query = inputField.value.trim();

    if (!query && !currentAttachedFile) return;

    let uiDisplayPayload = null;
    let aiInternalPayload = null;

    if (currentAttachedFile) {
        if (currentAttachedFile.isImage) {
            uiDisplayPayload = [
                { type: 'image_url', image_url: { url: currentAttachedFile.dataUrl } },
                { type: 'text', text: query || "Analyze this uploaded image in detail." }
            ];
            aiInternalPayload = uiDisplayPayload;
        } else {
            const fileDocContext = `[Uploaded File: ${currentAttachedFile.name}]\nFile Content:\n\`\`\`\n${currentAttachedFile.dataUrl}\n\`\`\`\nUser Instructions: ${query || "Analyze and summarize this uploaded document."}`;
            aiInternalPayload = fileDocContext;
            uiDisplayPayload = (query ? query + "\n\n" : "") + `📎 [Attached File: ${currentAttachedFile.name}]`;
        }
        removeAttachedFile();
    } else {
        uiDisplayPayload = query;
        aiInternalPayload = expandSingleKeywordContext(query);
    }

    inputField.value = '';
    await processAIQuery(uiDisplayPayload, aiInternalPayload);
}

async function processAIQuery(uiDisplayPayload, aiInternalPayload = null) {
    const actualAiPayload = aiInternalPayload || uiDisplayPayload;

    let textForNlp = '';
    if (typeof uiDisplayPayload === 'string') {
        textForNlp = uiDisplayPayload;
    } else if (Array.isArray(uiDisplayPayload)) {
        const txt = uiDisplayPayload.find(i => i.type === 'text');
        textForNlp = txt ? txt.text : '';
    }

    if (isClearChatCommand(textForNlp)) {
        await startNewChat();
        return;
    }

    addUserMessage(uiDisplayPayload);
    setChatLoading(true);

    extractAndSaveUserFacts(textForNlp);
    const nlpAnalysis = analyzeTeluguInputNLP(textForNlp);
    const userMemoryPromptContext = getUserMemoryPromptContext();

    activeAbortController = new AbortController();

    try {
        const historySlice = chatMessages.slice(0, -1)
            .filter(m => {
                if (!m.content) return false;
                if (typeof m.content === 'string') return m.content.trim() !== '';
                return Array.isArray(m.content) && m.content.length > 0;
            })
            .slice(-19)
            .map(m => ({
                role: m.role,
                content: m.content
            }));

        historySlice.push({
            role: 'user',
            content: actualAiPayload
        });

        const selectedLangConfig = INDIC_LANG_CONFIGS.find(l => l.code === activeLanguageMode);
        let languageInstruction = "";
        if (selectedLangConfig && selectedLangConfig.code !== 'auto') {
            languageInstruction = `\n\nCRITICAL MANDATE FOR OUTPUT LANGUAGE: The user has selected '${selectedLangConfig.name}' mode. Generate your ENTIRE response strictly in '${selectedLangConfig.label}'.`;
        } else if (nlpAnalysis.detectedLanguage && nlpAnalysis.detectedLanguage !== 'en') {
            languageInstruction = `\n\nAUTOMATIC NLP SCRIPT MATCH MANDATE: Detected user language '${nlpAnalysis.detectedLanguage}'. Respond strictly in '${nlpAnalysis.detectedLanguage}'.`;
        }

        const systemMessage = {
            role: 'system',
            content: QIS_KNOWLEDGE_BASE + userMemoryPromptContext + languageInstruction
        };

        const reqBody = {
            model: 'meta-llama/llama-3.3-70b-instruct:free',
            messages: [systemMessage, ...historySlice],
            stream: true,
            temperature: 0.6,
            max_tokens: 2048
        };

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                'HTTP-Referer': window.location.href,
                'X-Title': 'QIS Bot Portal'
            },
            body: JSON.stringify(reqBody),
            signal: activeAbortController.signal
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Error occurred communicating with API node.');
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");

        addBotMessage('');
        const chatContainer = document.getElementById('chatMsgContainer');
        const lastMsgNode = chatContainer.lastElementChild;
        let botMessageText = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');

            for (const line of lines) {
                const cleanLine = line.trim();
                if (!cleanLine || cleanLine === 'data: [DONE]') continue;
                if (cleanLine.startsWith('data: ')) {
                    try {
                        const parsed = JSON.parse(cleanLine.substring(6));
                        const delta = parsed.choices[0].delta?.content || '';
                        botMessageText += delta;

                        // Render formatted markdown text in real-time (no screen jumping/auto-scroll)
                        lastMsgNode.innerHTML = formatMarkdownText(botMessageText);
                    } catch (e) { }
                }
            }
        }

        if (chatMessages.length > 0 && chatMessages[chatMessages.length - 1].role === 'assistant') {
            chatMessages[chatMessages.length - 1].content = botMessageText;
        }

    } catch (err) {
        if (err.name === 'AbortError') {
            console.log("AI generation stopped by user.");
            const chatContainer = document.getElementById('chatMsgContainer');
            const lastMsgNode = chatContainer.lastElementChild;
            if (lastMsgNode && lastMsgNode.classList.contains('chat-msg-bot')) {
                lastMsgNode.innerHTML += '<div style="margin-top: 0.5rem; font-size: 0.75rem; color: #f43f5e; font-weight: 600;">⏹️ Output generation stopped by user.</div>';
            }
        } else {
            console.error("AI fetch error:", err);
            const chatContainer = document.getElementById('chatMsgContainer');
            const lastMsgNode = chatContainer.lastElementChild;
            if (lastMsgNode && lastMsgNode.classList.contains('chat-msg-bot')) {
                lastMsgNode.innerHTML = `<span style="color: #f43f5e;">⚠️ Error: ${err.message || 'Unable to connect to AI server node.'}</span>`;
            }
        }
    } finally {
        setChatLoading(false);
        activeAbortController = null;
    }
}
