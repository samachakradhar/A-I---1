/**
 * Chatbot Core Controller & UI Runtime Engine
 * Manages chat state, backend-proxied SSE streaming, file attachments,
 * safe markdown formatting with protected code blocks, stop generation, and theme/key modals.
 */

// --- STATE MANAGEMENT ---
let isChatOpen = false;
let isFullscreen = false;
let chatMessages = [
    {
        role: 'assistant',
        content: 'నమస్కారం! (Hello!) I am **QIS AI**, your friendly AI companion for QIS College and world knowledge! 🌟 How can I help you today?'
    }
];

let activeAbortController = null;
let activeStreamRafId = null;
let streamFullBuffer = "";
let streamRevealedLength = 0;
let isStreamingActive = false;
let hasRenderedInitial = false;
let hasFetchedWeatherGreeting = false;
let currentAttachedFile = null;

// --- DUAL-THEME MANAGER ENGINE (DARK & LIGHT MODES) ---
function applyTheme(themeKey) {
    const validTheme = (themeKey === 'light') ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', validTheme);
    try {
        localStorage.setItem('qis_theme', validTheme);
    } catch (e) { }

    const darkBtn = document.getElementById('btnThemeDark');
    const lightBtn = document.getElementById('btnThemeLight');
    if (darkBtn && lightBtn) {
        lightBtn.classList.toggle('active', validTheme === 'light');
        darkBtn.classList.toggle('active', validTheme !== 'light');
    }
}

function setTheme(themeKey) {
    applyTheme(themeKey);
}

try {
    applyTheme(localStorage.getItem('qis_theme') || 'dark');
} catch (e) {
    applyTheme('dark');
}

// --- BACKEND URL & MODEL CONFIG ---
function getDefaultModel() {
    return (
        localStorage.getItem('qis_model') ||
        (typeof window !== 'undefined' && window.QIS_ENV && window.QIS_ENV.DEFAULT_MODEL) ||
        'nvidia/nemotron-3.5-lightning:free'
    );
}

let activeModel = getDefaultModel();
let backendHasKey = false;

function getBackendUrl() {
    if (typeof window !== 'undefined' && window.location && window.location.protocol.startsWith('http')) {
        const port = window.location.port;
        if (port !== '5173' && port !== '4173') {
            return '';
        }
    }
    return (typeof window !== 'undefined' && window.QIS_ENV && window.QIS_ENV.BACKEND_URL)
        ? window.QIS_ENV.BACKEND_URL.replace(/\/+$/, '')
        : 'http://localhost:8000';
}

function getLocalDirectKey() {
    return (
        localStorage.getItem('openrouter_apikey') ||
        localStorage.getItem('gemini_apikey') ||
        ''
    );
}

// --- API KEY & MODEL UPDATER MODAL ---
function openKeyModal() {
    const modal = document.getElementById('keyModal');
    if (!modal) return;
    modal.classList.add('active');

    const inputKey = document.getElementById('inputApiKey');
    if (inputKey) {
        inputKey.value = '';
        inputKey.placeholder = backendHasKey
            ? 'Configured on server (paste new key to replace)'
            : 'Paste sk-or-... or AIzaSy... key';
    }

    const selectModel = document.getElementById('selectModel');
    const customInput = document.getElementById('inputCustomModel');
    if (selectModel) {
        const optionExists = Array.from(selectModel.options).some(o => o.value === activeModel);
        if (optionExists) {
            selectModel.value = activeModel;
            if (customInput) customInput.style.display = 'none';
        } else {
            selectModel.value = 'custom';
            if (customInput) {
                customInput.style.display = 'block';
                customInput.value = activeModel;
            }
        }
    }

    refreshKeyStatusUI();
}

function closeKeyModal() {
    const modal = document.getElementById('keyModal');
    if (modal) modal.classList.remove('active');
    const alertBox = document.getElementById('keyAlertBox');
    if (alertBox) {
        alertBox.style.display = 'none';
        alertBox.textContent = '';
    }
}

function toggleKeyVisibility() {
    const input = document.getElementById('inputApiKey');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function handleModelPresetChange(val) {
    const customInput = document.getElementById('inputCustomModel');
    if (!customInput) return;
    if (val === 'custom') {
        customInput.style.display = 'block';
        customInput.focus();
    } else {
        customInput.style.display = 'none';
    }
}

function getSelectedModalModel() {
    const selectModel = document.getElementById('selectModel');
    const customInput = document.getElementById('inputCustomModel');
    let chosenModel = selectModel ? selectModel.value : 'nvidia/nemotron-3.5-lightning:free';
    if (chosenModel === 'custom' && customInput && customInput.value.trim()) {
        chosenModel = customInput.value.trim();
    }
    return chosenModel;
}

async function refreshKeyStatusUI() {
    const statusDot = document.getElementById('keyStatusDot');
    const statusText = document.getElementById('keyStatusText');
    const latencyPill = document.getElementById('keyLatencyPill');

    try {
        const res = await fetch(`${getBackendUrl()}/api/key-status`);
        if (res.ok) {
            const data = await res.json();
            backendHasKey = Boolean(data.configured);
            if (data.model) {
                activeModel = data.model;
                localStorage.setItem('qis_model', data.model);
            }
            if (data.configured) {
                if (statusDot) statusDot.className = 'status-indicator-dot connected';
                if (statusText) statusText.textContent = `Active (${(data.provider || 'ai').toUpperCase()} · ${data.masked_key})`;
                if (latencyPill) {
                    latencyPill.style.display = 'inline-block';
                    latencyPill.textContent = 'Ready ⚡';
                }
            } else {
                if (statusDot) statusDot.className = 'status-indicator-dot warning';
                if (statusText) statusText.textContent = 'No key set on server (local QIS fallback active)';
                if (latencyPill) latencyPill.style.display = 'none';
            }
            return;
        }
    } catch (e) {
        backendHasKey = false;
    }

    const hasLocal = Boolean(getLocalDirectKey());
    if (statusDot) statusDot.className = 'status-indicator-dot ' + (hasLocal ? 'connected' : 'warning');
    if (statusText) statusText.textContent = hasLocal ? 'Backend offline · using browser key' : 'Backend offline · start with python run_app.py';
    if (latencyPill) latencyPill.style.display = 'none';
}

function showKeyAlert(type, message) {
    const alertBox = document.getElementById('keyAlertBox');
    if (!alertBox) return;
    alertBox.className = `key-alert-box ${type}`;
    alertBox.style.display = 'block';
    alertBox.textContent = message;
}

async function testCurrentKey() {
    const inputKey = document.getElementById('inputApiKey');
    const btnTest = document.getElementById('btnTestKey');
    const latencyPill = document.getElementById('keyLatencyPill');
    const keyVal = inputKey ? inputKey.value.trim() : '';

    if (!keyVal && !backendHasKey) {
        showKeyAlert('error', '⚠️ Please enter an API key to test.');
        return;
    }

    const chosenModel = getSelectedModalModel();
    if (btnTest) {
        btnTest.disabled = true;
        btnTest.innerHTML = '<span>⏳</span> <span>Testing...</span>';
    }
    const alertBox = document.getElementById('keyAlertBox');
    if (alertBox) alertBox.style.display = 'none';

    try {
        const res = await fetch(`${getBackendUrl()}/api/test-key`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ api_key: keyVal, model: chosenModel })
        });
        const result = await res.json();
        if (result.connected) {
            showKeyAlert('success', `✅ ${result.message || 'Key is valid and responsive.'}`);
            if (latencyPill && result.latency_ms != null) {
                latencyPill.style.display = 'inline-block';
                latencyPill.textContent = `${result.latency_ms}ms`;
            }
        } else {
            showKeyAlert('error', `❌ Test failed: ${result.message || 'Unable to connect with this key.'}`);
        }
    } catch (e) {
        showKeyAlert('error', `❌ Network error: Backend unreachable (${e.message})`);
    } finally {
        if (btnTest) {
            btnTest.disabled = false;
            btnTest.innerHTML = '<span>⚡</span> <span>Test Ping</span>';
        }
    }
}

async function saveAndApplyKey() {
    const inputKey = document.getElementById('inputApiKey');
    const btnSave = document.getElementById('btnSaveKey');
    const keyVal = inputKey ? inputKey.value.trim() : '';

    if (!keyVal && !backendHasKey) {
        showKeyAlert('error', '⚠️ API key cannot be empty.');
        return;
    }

    const chosenModel = getSelectedModalModel();
    if (btnSave) {
        btnSave.disabled = true;
        btnSave.innerHTML = '<span>💾</span> <span>Saving...</span>';
    }

    activeModel = chosenModel;
    localStorage.setItem('qis_model', chosenModel);

    // Sync to backend securely
    try {
        const res = await fetch(`${getBackendUrl()}/api/update-key`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ api_key: keyVal, model: chosenModel })
        });
        if (res.ok) {
            const data = await res.json();
            backendHasKey = true;
            // Clear browser-side secret copies now that backend securely manages credentials
            localStorage.removeItem('openrouter_apikey');
            localStorage.removeItem('gemini_apikey');
            localStorage.removeItem('openai_apikey');
            if (inputKey) inputKey.value = '';
            showKeyAlert('success', `🎉 Saved securely! Active model: ${data.model}.`);
            refreshKeyStatusUI();
            setTimeout(() => closeKeyModal(), 1000);
        } else {
            const errData = await res.json().catch(() => ({}));
            showKeyAlert('error', `⚠️ Backend rejected update: ${errData.detail || res.statusText}`);
        }
    } catch (e) {
        // Fallback if backend is unreachable (e.g. opened as standalone file://)
        if (keyVal) {
            if (keyVal.startsWith('AIzaSy')) {
                localStorage.setItem('gemini_apikey', keyVal);
                localStorage.removeItem('openrouter_apikey');
            } else {
                localStorage.setItem('openrouter_apikey', keyVal);
                localStorage.removeItem('gemini_apikey');
            }
            localStorage.removeItem('openai_apikey');
            showKeyAlert('success', 'Saved locally in browser storage (start backend with python run_app.py for full proxy support).');
            setTimeout(() => closeKeyModal(), 1200);
        } else {
            showKeyAlert('error', '❌ Backend server is offline. Start it with python run_app.py.');
        }
    } finally {
        if (btnSave) {
            btnSave.disabled = false;
            btnSave.innerHTML = '<span>💾</span> <span>Save & Apply</span>';
        }
    }
}

// --- LANGUAGE PICKER MODAL ---
function renderLanguageGrid() {
    const grid = document.getElementById('langGridContainer');
    if (!grid || typeof INDIC_LANG_CONFIGS === 'undefined') return;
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
    const modal = document.getElementById('langModal');
    if (modal) modal.classList.add('active');
}

function closeLangModal() {
    const modal = document.getElementById('langModal');
    if (modal) modal.classList.remove('active');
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
        if (panel) panel.classList.add('active');
        if (fabContainer) fabContainer.classList.add('hidden');
        if (overlay) overlay.classList.add('active');
        if (!hasRenderedInitial) {
            renderInitialMessages();
        }
        const input = document.getElementById('chatInput');
        if (input) setTimeout(() => input.focus(), 200);
    } else {
        if (panel) panel.classList.remove('active');
        if (fabContainer) fabContainer.classList.remove('hidden');
        if (overlay) overlay.classList.remove('active');
        if (isFullscreen) toggleFullscreen();
    }
}

function toggleFullscreen() {
    isFullscreen = !isFullscreen;
    const panel = document.getElementById('chatPanel');
    const icon = document.getElementById('fullscreenIcon');
    if (!panel || !icon) return;

    panel.classList.toggle('fullscreen', isFullscreen);
    icon.innerHTML = isFullscreen
        ? `<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>`
        : `<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>`;
}

function rerenderAllMessages() {
    const container = document.getElementById('chatMsgContainer');
    if (!container) return;
    container.innerHTML = '';
    chatMessages.forEach(msg => appendMsgToDOM(msg.role, msg.content, false));
}

async function renderInitialMessages() {
    hasRenderedInitial = true;
    rerenderAllMessages();
    if (!hasFetchedWeatherGreeting && typeof getWeatherGreeting === 'function') {
        hasFetchedWeatherGreeting = true;
        const siteLang = (typeof currentSiteLang !== 'undefined') ? currentSiteLang : 'en';
        if (siteLang !== 'en' && typeof tSite === 'function') {
            if (chatMessages.length === 1 && chatMessages[0].role === 'assistant') {
                chatMessages[0].content = tSite('chat_greeting');
                if (!isStreamingActive) rerenderAllMessages();
            }
            return;
        }
        const greeting = await getWeatherGreeting();
        if (chatMessages.length === 1 && chatMessages[0].role === 'assistant') {
            chatMessages[0].content = greeting;
            if (!isStreamingActive) rerenderAllMessages();
        }
    }
}

async function startNewChat() {
    stopAIGeneration(false);
    const siteLang = (typeof currentSiteLang !== 'undefined') ? currentSiteLang : 'en';
    let greeting;
    if (siteLang !== 'en' && typeof tSite === 'function') {
        greeting = tSite('chat_greeting');
    } else {
        const fallbackGreeting = 'నమస్కారం! (Hello!) I am **QIS AI**, your friendly AI companion! How can I help you today?';
        greeting = (typeof getWeatherGreeting === 'function') ? await getWeatherGreeting() : fallbackGreeting;
    }
    chatMessages = [{ role: 'assistant', content: greeting }];
    hasRenderedInitial = true;
    hasFetchedWeatherGreeting = true;
    rerenderAllMessages();
}

function appendMsgToDOM(role, content, shouldSmoothScroll = true) {
    const container = document.getElementById('chatMsgContainer');
    if (!container) return null;

    const msgNode = document.createElement('div');
    msgNode.className = `chat-msg ${role === 'user' ? 'chat-msg-user' : 'chat-msg-bot'}`;

    if (Array.isArray(content)) {
        let htmlStr = '';
        content.forEach(item => {
            if (item.type === 'image_url' && item.image_url?.url) {
                const safeSrc = item.image_url.url.startsWith('data:image/') || item.image_url.url.startsWith('https://')
                    ? escapeHtmlAttr(item.image_url.url)
                    : '';
                if (safeSrc) {
                    htmlStr += `<img src="${safeSrc}" alt="Uploaded image" class="chat-img-thumb" />`;
                }
            } else if (item.type === 'text' && item.text) {
                htmlStr += `<div>${formatMarkdownText(item.text)}</div>`;
            }
        });
        msgNode.innerHTML = htmlStr;
    } else {
        msgNode.innerHTML = formatMarkdownText(content);
    }

    container.appendChild(msgNode);
    if (shouldSmoothScroll) gentleScrollToBottom();
    return msgNode;
}

function gentleScrollToBottom() {
    const container = document.getElementById('chatMsgContainer');
    if (!container) return;
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
}

function smoothTrackFollow() {
    const container = document.getElementById('chatMsgContainer');
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    if (distanceFromBottom < 180) {
        const targetScroll = container.scrollHeight - container.clientHeight;
        const diff = targetScroll - container.scrollTop;
        if (diff > 0) {
            container.scrollTop += Math.min(diff, Math.max(1, Math.ceil(diff * 0.18)));
        }
    }
}

// --- FILE UPLOAD & ATTACHMENT HANDLER ---
const MAX_TEXT_ATTACHMENT_CHARS = 15000;
const BINARY_UNSUPPORTED_EXT = /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|zip|rar|7z|exe)$/i;

function handleFileSelected(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (BINARY_UNSUPPORTED_EXT.test(file.name)) {
        e.target.value = '';
        addBotMessage(`⚠️ Binary document **${file.name}** cannot be parsed directly in the browser. Please upload an **image**, **.txt**, **.csv**, **.json**, or source code file (**.py, .js, .html, .css, .c, .cpp**).`);
        return;
    }

    const reader = new FileReader();
    const isImage = file.type.startsWith('image/');

    if (!isImage && file.size > 2 * 1024 * 1024) {
        e.target.value = '';
        addBotMessage(`⚠️ File **${file.name}** is too large (max 2 MB for text/code files).`);
        return;
    }

    reader.onload = function (event) {
        currentAttachedFile = {
            name: file.name,
            type: file.type,
            isImage: isImage,
            dataUrl: isImage ? event.target.result : String(event.target.result || '').slice(0, MAX_TEXT_ATTACHMENT_CHARS)
        };

        const previewBox = document.getElementById('fileAttachmentPreview');
        if (previewBox) {
            previewBox.style.display = 'flex';
            previewBox.innerHTML = `
                <span class="file-preview-name">${isImage ? '🖼️' : '📄'} ${escapeHtml(file.name)}</span>
                <button type="button" class="file-preview-remove" onclick="removeAttachedFile()">✕</button>
            `;
        }
    };

    if (isImage) {
        reader.readAsDataURL(file);
    } else {
        reader.readAsText(file);
    }
}

function removeAttachedFile() {
    currentAttachedFile = null;
    const fileInput = document.getElementById('chatFileInput');
    if (fileInput) fileInput.value = '';
    const previewBox = document.getElementById('fileAttachmentPreview');
    if (previewBox) {
        previewBox.style.display = 'none';
        previewBox.innerHTML = '';
    }
}

// --- SAFE MARKDOWN TEXT & COPY CODE FORMATTER ---
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function escapeHtmlAttr(str) {
    return escapeHtml(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
    const trimmed = String(url || '').trim();
    if (/^(https?:\/\/|mailto:)/i.test(trimmed)) {
        return escapeHtmlAttr(trimmed);
    }
    return '';
}

function formatMarkdownText(text) {
    if (!text || typeof text !== 'string') return '';

    const codeBlocks = [];
    const inlineCodes = [];

    // 1. Extract & protect fenced code blocks before any markdown transformations
    let work = text.replace(/```([a-zA-Z0-9_\-\+]*)\r?\n([\s\S]*?)```/g, function (_, lang, code) {
        const displayLang = escapeHtml((lang || 'code').trim() || 'code');
        const safeCode = escapeHtml(code.replace(/\s+$/, ''));
        const html = `
            <div class="code-block-wrapper">
                <div class="code-block-header">
                    <span class="code-block-lang">${displayLang}</span>
                    <button type="button" class="code-copy-btn" onclick="copyCodeSnippet(this)">
                        <span>📋</span> <span>Copy code</span>
                    </button>
                </div>
                <pre class="code-block-pre"><code>${safeCode}</code></pre>
            </div>`;
        const token = `@@QISCODEBLOCK${codeBlocks.length}@@`;
        codeBlocks.push(html);
        return token;
    });

    // 2. Escape remaining HTML safely
    work = escapeHtml(work);

    // 3. Extract & protect inline code
    work = work.replace(/`([^`\n]+)`/g, function (_, code) {
        const token = `@@QISINLINECODE${inlineCodes.length}@@`;
        inlineCodes.push(`<code class="chat-inline-code">${code}</code>`);
        return token;
    });

    // 4. Headings, emphasis, action chips, safe links, lists
    work = work
        .replace(/^### (.*$)/gim, '<span class="chat-h5">$1</span>')
        .replace(/^## (.*$)/gim, '<span class="chat-h4">$1</span>')
        .replace(/^# (.*$)/gim, '<span class="chat-h3">$1</span>')
        .replace(/^#### (.*$)/gim, '<span class="chat-h5">$1</span>')
        .replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>')
        .replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
        .replace(/\[([^\]]+)\]\(query:([^)]+)\)/g, function (_, label, query) {
            return `<button type="button" class="chat-inline-chip" data-query="${escapeHtmlAttr(query)}">✨ ${label}</button>`;
        })
        .replace(/\[([^\]]+)\]\(([^()\s]*(?:\([^()]*\)[^()\s]*)*)\)/g, function (_, label, rawUrl) {
            const safeUrl = sanitizeUrl(rawUrl);
            if (!safeUrl) return label;
            return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="chat-link">${label}</a>`;
        });

    // Convert bullet lists cleanly without breaking surrounding lines
    const lines = work.split(/\r?\n/);
    let inList = false;
    const rebuilt = [];
    for (const line of lines) {
        const bulletMatch = line.match(/^\s*[-*]\s+(.*)$/);
        if (bulletMatch) {
            if (!inList) {
                rebuilt.push('<ul class="chat-list">');
                inList = true;
            }
            rebuilt.push(`<li>${bulletMatch[1]}</li>`);
        } else {
            if (inList) {
                rebuilt.push('</ul>');
                inList = false;
            }
            rebuilt.push(line);
        }
    }
    if (inList) rebuilt.push('</ul>');

    work = rebuilt.join('\n').replace(/\n/g, '<br/>');
    // Remove stray <br/> immediately around block wrappers/lists
    work = work
        .replace(/<br\/>\s*(<ul class="chat-list">)/g, '$1')
        .replace(/(<\/ul>)\s*<br\/>/g, '$1')
        .replace(/(<ul class="chat-list">)<br\/>/g, '$1')
        .replace(/(<\/li>)<br\/>/g, '$1');

    // 5. Restore protected inline code and fenced code blocks untouched
    inlineCodes.forEach((html, i) => {
        work = work.replace(`@@QISINLINECODE${i}@@`, html);
    });
    codeBlocks.forEach((html, i) => {
        work = work
            .replace(`<br/>@@QISCODEBLOCK${i}@@`, html)
            .replace(`@@QISCODEBLOCK${i}@@<br/>`, html)
            .replace(`@@QISCODEBLOCK${i}@@`, html);
    });

    return work;
}

function copyCodeSnippet(btnElement) {
    const wrapper = btnElement.closest('.code-block-wrapper');
    if (!wrapper) return;
    const codeNode = wrapper.querySelector('code');
    if (!codeNode) return;

    const textToCopy = codeNode.textContent || '';
    const markCopied = () => {
        btnElement.classList.add('copied');
        btnElement.innerHTML = '<span>✓</span> <span>Copied!</span>';
        setTimeout(() => {
            btnElement.classList.remove('copied');
            btnElement.innerHTML = '<span>📋</span> <span>Copy code</span>';
        }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(markCopied).catch(() => fallbackCopy(textToCopy, markCopied));
    } else {
        fallbackCopy(textToCopy, markCopied);
    }
}

function fallbackCopy(text, onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        onSuccess();
    } catch (e) { }
    document.body.removeChild(ta);
}

// --- LOADING / STOP CONTROLS ---
function setChatLoading(isLoading) {
    const sendBtn = document.getElementById('chatSendBtn');
    if (!sendBtn) return;

    if (isLoading) {
        sendBtn.classList.add('chat-stop-btn');
        sendBtn.setAttribute('type', 'button');
        sendBtn.setAttribute('title', 'Stop generating response');
        sendBtn.innerHTML = `
            <svg class="icon-svg" style="width: 1.1rem; height: 1.1rem; fill: #ffffff;" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="2" ry="2"></rect>
            </svg>
        `;
        sendBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            stopAIGeneration(true);
        };

        const container = document.getElementById('chatMsgContainer');
        if (container && !document.getElementById('chatTypingIndicator')) {
            const typingNode = document.createElement('div');
            typingNode.className = 'typing-bubble';
            typingNode.id = 'chatTypingIndicator';
            typingNode.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
            container.appendChild(typingNode);
            gentleScrollToBottom();
        }
    } else {
        sendBtn.classList.remove('chat-stop-btn');
        sendBtn.setAttribute('type', 'submit');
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

function stopAIGeneration(showNotice = true) {
    const hadActiveStream = Boolean(activeAbortController || isStreamingActive);
    if (activeAbortController) {
        try { activeAbortController.abort(); } catch (e) { }
        activeAbortController = null;
    }
    if (activeStreamRafId) {
        cancelAnimationFrame(activeStreamRafId);
        activeStreamRafId = null;
    }
    isStreamingActive = false;

    if (hadActiveStream && showNotice) {
        const container = document.getElementById('chatMsgContainer');
        const lastMsgNode = container ? container.lastElementChild : null;
        if (lastMsgNode && lastMsgNode.classList.contains('chat-msg-bot')) {
            const partial = streamFullBuffer.substring(0, streamRevealedLength);
            if (chatMessages.length > 0 && chatMessages[chatMessages.length - 1].role === 'assistant') {
                chatMessages[chatMessages.length - 1].content = partial;
            }
            lastMsgNode.innerHTML = formatMarkdownText(partial) +
                '<div style="margin-top: 0.5rem; font-size: 0.75rem; color: #f43f5e; font-weight: 600;">⏹️ Output generation stopped by user.</div>';
        }
    }
    setChatLoading(false);
}

function isClearChatCommand(text) {
    if (!text || typeof text !== 'string') return false;
    const clean = text.trim().toLowerCase();
    return /^(\/clear|\/delete|\/reset|\/cls|clear\s+chat|delete\s+chat|clear\s+history|chat\s+clear\s+cheyi|క్లియర్\s+చాట్|డిలీట్\s+చాట్)$/i.test(clean);
}

function addUserMessage(content) {
    chatMessages.push({ role: 'user', content: content });
    appendMsgToDOM('user', content, true);
}

function addBotMessage(content) {
    chatMessages.push({ role: 'assistant', content: content });
    return appendMsgToDOM('assistant', content, true);
}

function sendQuickQuery(queryText) {
    if (!isChatOpen) toggleChat();
    const inputField = document.getElementById('chatInput');
    if (inputField) {
        inputField.value = queryText;
        const bar = document.getElementById('chekroPredictiveBar');
        if (bar) bar.style.display = 'none';
        if (typeof currentActivePrediction !== 'undefined') currentActivePrediction = '';
        handleChatSubmit(new Event('submit'));
    }
}

async function handleChatSubmit(e) {
    if (e) e.preventDefault();
    if (isStreamingActive || activeAbortController) return;

    const inputField = document.getElementById('chatInput');
    if (!inputField) return;

    const query = inputField.value.trim();
    if (!query && !currentAttachedFile) return;

    const bar = document.getElementById('chekroPredictiveBar');
    if (bar) bar.style.display = 'none';
    if (typeof currentActivePrediction !== 'undefined') currentActivePrediction = '';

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
            aiInternalPayload = `[Uploaded File: ${currentAttachedFile.name}]\nFile Content:\n\`\`\`\n${currentAttachedFile.dataUrl}\n\`\`\`\nUser Instructions: ${query || "Analyze and summarize this uploaded document."}`;
            uiDisplayPayload = (query ? query + "\n\n" : "") + `📎 [Attached File: ${currentAttachedFile.name}]`;
        }
        removeAttachedFile();
    } else {
        uiDisplayPayload = query;
        aiInternalPayload = (typeof expandSingleKeywordContext === 'function')
            ? expandSingleKeywordContext(query)
            : query;
    }

    inputField.value = '';
    await processAIQuery(uiDisplayPayload, aiInternalPayload);
}

// --- SMOOTH STREAMING ANIMATION CONTROLLER ---
function startSmoothStreamAnimation(targetNode, onComplete) {
    if (activeStreamRafId) {
        cancelAnimationFrame(activeStreamRafId);
        activeStreamRafId = null;
    }
    isStreamingActive = true;

    function renderLoop() {
        if (!isStreamingActive) {
            return;
        }

        const remainingChars = streamFullBuffer.length - streamRevealedLength;
        if (remainingChars > 0) {
            const step = Math.min(remainingChars, Math.max(3, Math.ceil(remainingChars * 0.16)));
            streamRevealedLength += step;
            const visibleText = streamFullBuffer.substring(0, streamRevealedLength);
            targetNode.innerHTML = formatMarkdownText(visibleText) + '<span class="streaming-cursor"></span>';
            smoothTrackFollow();
        }

        if (remainingChars <= 0 && !activeAbortController) {
            targetNode.innerHTML = formatMarkdownText(streamFullBuffer);
            isStreamingActive = false;
            activeStreamRafId = null;
            smoothTrackFollow();
            if (onComplete) onComplete();
            setChatLoading(false);
            return;
        }

        activeStreamRafId = requestAnimationFrame(renderLoop);
    }

    activeStreamRafId = requestAnimationFrame(renderLoop);
}

function removeTypingIndicator() {
    const indicator = document.getElementById('chatTypingIndicator');
    if (indicator) indicator.remove();
}

async function consumeSseStream(response, botMsgNode) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let sseCarry = "";

    removeTypingIndicator();
    streamFullBuffer = '';
    streamRevealedLength = 0;

    startSmoothStreamAnimation(botMsgNode, () => {
        if (chatMessages.length > 0 && chatMessages[chatMessages.length - 1].role === 'assistant') {
            chatMessages[chatMessages.length - 1].content = streamFullBuffer;
        }
    });

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        sseCarry += decoder.decode(value, { stream: true });
        const lines = sseCarry.split('\n');
        sseCarry = lines.pop() || '';

        for (const line of lines) {
            const cleanLine = line.trim();
            if (!cleanLine || cleanLine === 'data: [DONE]') continue;
            if (cleanLine.startsWith('data: ')) {
                try {
                    const parsed = JSON.parse(cleanLine.substring(6));
                    const delta = parsed.choices?.[0]?.delta?.content || parsed.content || '';
                    if (delta) {
                        streamFullBuffer += delta;
                    }
                } catch (e) { }
            }
        }
    }

    // Flush any trailing SSE line missing a terminating newline
    const trailing = sseCarry.trim();
    if (trailing && trailing !== 'data: [DONE]' && trailing.startsWith('data: ')) {
        try {
            const parsed = JSON.parse(trailing.substring(6));
            const delta = parsed.choices?.[0]?.delta?.content || parsed.content || '';
            if (delta) streamFullBuffer += delta;
        } catch (e) { }
    }

    return streamFullBuffer.trim().length > 0;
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

    if (typeof extractAndSaveUserFacts === 'function') extractAndSaveUserFacts(textForNlp);
    const nlpAnalysis = (typeof analyzeTeluguInputNLP === 'function')
        ? analyzeTeluguInputNLP(textForNlp)
        : { detectedLanguage: 'en' };
    const userMemoryPromptContext = (typeof getUserMemoryPromptContext === 'function')
        ? getUserMemoryPromptContext()
        : '';

    const historySlice = chatMessages.slice(0, -1)
        .filter(m => {
            if (!m.content) return false;
            if (typeof m.content === 'string') return m.content.trim() !== '';
            return Array.isArray(m.content) && m.content.length > 0;
        })
        .slice(-19)
        .map(m => ({ role: m.role, content: m.content }));
    historySlice.push({ role: 'user', content: actualAiPayload });

    const selectedLangConfig = (typeof INDIC_LANG_CONFIGS !== 'undefined')
        ? INDIC_LANG_CONFIGS.find(l => l.code === activeLanguageMode)
        : null;
    let languageInstruction = "";
    if (selectedLangConfig && selectedLangConfig.code !== 'auto') {
        languageInstruction = `\n\nCRITICAL MANDATE FOR OUTPUT LANGUAGE: The user selected '${selectedLangConfig.name}'. Generate your ENTIRE response strictly in ${selectedLangConfig.label}.`;
    } else if (nlpAnalysis.detectedLanguage && nlpAnalysis.detectedLanguage !== 'en') {
        const readableLang = (typeof getLanguageDisplayName === 'function')
            ? getLanguageDisplayName(nlpAnalysis.detectedLanguage)
            : nlpAnalysis.detectedLanguage;
        languageInstruction = `\n\nAUTOMATIC LANGUAGE MATCH MANDATE: Respond strictly in ${readableLang}.`;
    }

    const systemMessage = {
        role: 'system',
        content: QIS_KNOWLEDGE_BASE + userMemoryPromptContext + languageInstruction
    };

    const currentModel = activeModel || getDefaultModel();
    const backendBase = getBackendUrl();
    const localKey = getLocalDirectKey();
    const isGeminiLocalKey = localKey.startsWith('AIzaSy');

    activeAbortController = new AbortController();
    let botMsgNode = null;
    let streamWorked = false;
    let animationOwnsFinish = false;

    try {
        // 1. Primary path: high-speed backend SSE streaming proxy (keeps API keys off the client)
        try {
            const streamRes = await fetch(`${backendBase}/api/chat/stream`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [systemMessage, ...historySlice],
                    model: currentModel,
                    temperature: 0.6
                }),
                signal: activeAbortController.signal
            });

            if (streamRes.ok && streamRes.body) {
                botMsgNode = addBotMessage('');
                animationOwnsFinish = true;
                streamWorked = await consumeSseStream(streamRes, botMsgNode);
                if (!streamWorked && botMsgNode) {
                    botMsgNode.remove();
                    chatMessages.pop();
                    botMsgNode = null;
                    animationOwnsFinish = false;
                    stopAIGeneration(false);
                    activeAbortController = new AbortController();
                    setChatLoading(true);
                }
            }
        } catch (streamErr) {
            if (streamErr.name === 'AbortError') throw streamErr;
            console.warn("Backend streaming unavailable, trying fallback:", streamErr);
        }

        // 2. Fallback: backend non-streaming /api/chat cascade
        if (!streamWorked) {
            try {
                const fallbackRes = await fetch(`${backendBase}/api/chat`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        messages: [systemMessage, ...historySlice],
                        model: currentModel,
                        temperature: 0.6
                    }),
                    signal: activeAbortController.signal
                });

                if (fallbackRes.ok) {
                    const fallbackData = await fallbackRes.json();
                    const reply = fallbackData.content || (fallbackData.message && fallbackData.message.content) || '';
                    if (reply) {
                        removeTypingIndicator();
                        botMsgNode = addBotMessage('');
                        streamFullBuffer = reply;
                        streamRevealedLength = 0;
                        animationOwnsFinish = true;
                        startSmoothStreamAnimation(botMsgNode, () => {
                            if (chatMessages.length > 0 && chatMessages[chatMessages.length - 1].role === 'assistant') {
                                chatMessages[chatMessages.length - 1].content = streamFullBuffer;
                            }
                        });
                        streamWorked = true;
                    }
                }
            } catch (fallbackErr) {
                if (fallbackErr.name === 'AbortError') throw fallbackErr;
                console.warn("Backend /api/chat unavailable:", fallbackErr);
            }
        }

        // 3. Optional offline browser fallback ONLY if user explicitly stored their own OpenRouter key locally
        if (!streamWorked && localKey && !isGeminiLocalKey) {
            const directRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localKey}`,
                    'HTTP-Referer': window.location.href,
                    'X-Title': 'QIS Bot Portal'
                },
                body: JSON.stringify({
                    model: currentModel.includes('gemini') ? 'nvidia/nemotron-3.5-lightning:free' : currentModel,
                    messages: [systemMessage, ...historySlice],
                    stream: true,
                    temperature: 0.6,
                    max_tokens: 2048
                }),
                signal: activeAbortController.signal
            });
            if (directRes.ok && directRes.body) {
                botMsgNode = addBotMessage('');
                animationOwnsFinish = true;
                streamWorked = await consumeSseStream(directRes, botMsgNode);
            }
        }

        if (!streamWorked) {
            removeTypingIndicator();
            addBotMessage("⚠️ Unable to reach the **QIS AI backend**. Please start the server using `python run_app.py` and try again.");
        }
    } catch (err) {
        if (err.name === 'AbortError') {
            return;
        }
        console.error("AI fetch error:", err);
        removeTypingIndicator();
        addBotMessage(`⚠️ Error connecting to AI server: ${escapeHtml(err.message || 'Please start the backend with python run_app.py.')}`);
    } finally {
        activeAbortController = null;
        if (!animationOwnsFinish || !isStreamingActive) {
            setChatLoading(false);
        }
    }
}

// --- INITIALIZATION & EVENT LISTENERS ---
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        refreshKeyStatusUI();
        if (typeof updateFeeCalculation === 'function') {
            updateFeeCalculation();
        }

        const msgContainer = document.getElementById('chatMsgContainer');
        if (msgContainer) {
            msgContainer.addEventListener('click', (e) => {
                const chipBtn = e.target.closest('.chat-inline-chip');
                if (chipBtn) {
                    const q = chipBtn.getAttribute('data-query');
                    if (q) sendQuickQuery(q);
                }
            });
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const keyModal = document.getElementById('keyModal');
        const langModal = document.getElementById('langModal');
        if (keyModal && keyModal.classList.contains('active')) {
            closeKeyModal();
        } else if (langModal && langModal.classList.contains('active')) {
            closeLangModal();
        } else if (isChatOpen) {
            toggleChat();
        }
    });
}
