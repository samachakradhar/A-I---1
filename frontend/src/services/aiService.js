import { QIS_KNOWLEDGE_BASE } from '../data/collegeKnowledgeBase';
import { analyzeTeluguInputNLP } from './nlpEngine';
import { extractAndSaveUserFacts, getUserMemoryPromptContext } from './userMemoryService';

function getBackendBaseUrl() {
    const envUrl = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_BACKEND_URL) || '';
    if (typeof window !== 'undefined' && window.location && (window.location.port === '5173' || window.location.port === '4173')) {
        // Use Vite dev proxy when running locally
        return '';
    }
    return envUrl.replace(/\/+$/, '');
}

function getDefaultModel() {
    return (
        (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_DEFAULT_MODEL) ||
        'nvidia/nemotron-3.5-lightning:free'
    );
}

if (typeof window !== 'undefined') {
    window.copyCodeSnippet = function (btn) {
        try {
            const wrapper = btn.closest('.code-block-wrapper');
            const codeEl = wrapper ? wrapper.querySelector('code') : null;
            const codeText = codeEl ? (codeEl.textContent || '') : '';
            const markCopied = () => {
                btn.innerHTML = '✓ Copied!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.innerHTML = '📋 Copy Code';
                    btn.classList.remove('copied');
                }, 2000);
            };
            const fallbackCopy = () => {
                const ta = document.createElement('textarea');
                ta.value = codeText;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    markCopied();
                } catch (err) { }
                document.body.removeChild(ta);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(codeText).then(markCopied).catch(fallbackCopy);
            } else {
                fallbackCopy();
            }
        } catch (e) {
            console.error('Failed to copy code snippet:', e);
        }
    };
}

export function getStoredApiKey() {
    return localStorage.getItem('openrouter_apikey') || '';
}

export function saveStoredApiKey(rawKey) {
    if (rawKey && rawKey.trim()) {
        const key = rawKey.trim();
        localStorage.setItem('openrouter_apikey', key);
        return key;
    }
    localStorage.removeItem('openrouter_apikey');
    return '';
}

async function consumeSseResponse(response, onChunk) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseCarry = '';
    let accumulatedText = '';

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
                        accumulatedText += delta;
                        onChunk(accumulatedText);
                    }
                } catch (e) {
                    // Ignore incomplete chunk JSON
                }
            }
        }
    }

    const trailing = sseCarry.trim();
    if (trailing && trailing !== 'data: [DONE]' && trailing.startsWith('data: ')) {
        try {
            const parsed = JSON.parse(trailing.substring(6));
            const delta = parsed.choices?.[0]?.delta?.content || parsed.content || '';
            if (delta) {
                accumulatedText += delta;
                onChunk(accumulatedText);
            }
        } catch (e) { }
    }
    return accumulatedText;
}

export async function fetchAICompletionStream({
    chatMessages,
    userText,
    languageMode,
    apiKey,
    onChunk,
    abortSignal = null
}) {
    let textForNlp = '';
    if (typeof userText === 'string') {
        textForNlp = userText;
    } else if (Array.isArray(userText)) {
        const txt = userText.find(i => i.type === 'text');
        textForNlp = txt ? txt.text : '';
    }

    extractAndSaveUserFacts(textForNlp);
    const nlpAnalysis = analyzeTeluguInputNLP(textForNlp, languageMode);
    const userMemoryPrompt = getUserMemoryPromptContext();

    const historySlice = chatMessages
        .filter(m => {
            if (!m.content) return false;
            if (typeof m.content === 'string') return m.content.trim() !== '';
            return Array.isArray(m.content) && m.content.length > 0;
        })
        .slice(-20)
        .map(m => ({ role: m.role, content: m.content }));

    const systemContextWithNLP = QIS_KNOWLEDGE_BASE + userMemoryPrompt + nlpAnalysis.promptInstructionHint;
    const hasImagePayload = historySlice.some(m => Array.isArray(m.content) && m.content.some(i => i.type === 'image_url'));
    const selectedModel = hasImagePayload ? 'nvidia/nemotron-3.5-super-vl:free' : getDefaultModel();
    const messages = [{ role: 'system', content: systemContextWithNLP }, ...historySlice];
    const backendBase = getBackendBaseUrl();

    // 1. Primary path: backend SSE streaming proxy (keeps API keys off the browser bundle)
    try {
        const streamRes = await fetch(`${backendBase}/api/chat/stream`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: selectedModel, messages, temperature: 0.5, stream: true }),
            signal: abortSignal
        });
        if (streamRes.ok && streamRes.body) {
            const text = await consumeSseResponse(streamRes, onChunk);
            if (text.trim()) return text;
        }
    } catch (err) {
        if (err.name === 'AbortError') throw err;
    }

    // 2. Fallback: backend non-streaming /api/chat cascade
    try {
        const res = await fetch(`${backendBase}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: selectedModel, messages, temperature: 0.5 }),
            signal: abortSignal
        });
        if (res.ok) {
            const data = await res.json();
            const reply = data.content || '';
            if (reply.trim()) {
                onChunk(reply);
                return reply;
            }
        }
    } catch (err) {
        if (err.name === 'AbortError') throw err;
    }

    // 3. Optional direct OpenRouter fallback ONLY if user explicitly supplied a local browser key
    if (apiKey && !apiKey.startsWith('AIzaSy')) {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                'HTTP-Referer': typeof window !== 'undefined' ? window.location.href : 'https://qiscet.edu.in',
                'X-Title': 'QIS Bot Portal'
            },
            body: JSON.stringify({
                model: selectedModel,
                messages,
                max_tokens: 2048,
                temperature: 0.5,
                reasoning: { enabled: false },
                stream: true
            }),
            signal: abortSignal
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Error occurred communicating with API node.');
        }
        return consumeSseResponse(response, onChunk);
    }

    throw new Error('Unable to reach the QIS AI backend. Start the backend server with `python run_app.py`.');
}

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

export function formatMarkdownText(text) {
    if (!text || typeof text !== 'string') return '';

    const codeBlocks = [];
    const inlineCodes = [];

    // 1. Protect fenced code blocks BEFORE escaping or running markdown regexes
    let clean = text.replace(/```([a-zA-Z0-9_\-\+]*)\r?\n([\s\S]*?)```/g, (_, lang, code) => {
        const langName = escapeHtml((lang || 'code').trim().toUpperCase() || 'CODE');
        const safeCode = escapeHtml(code.replace(/\s+$/, ''));
        const html = `<div class="code-block-wrapper">
            <div class="code-block-header">
                <span class="code-block-lang">${langName}</span>
                <button type="button" class="code-copy-btn" onclick="if(window.copyCodeSnippet) window.copyCodeSnippet(this)">
                    📋 Copy Code
                </button>
            </div>
            <pre class="code-block-pre"><code>${safeCode}</code></pre>
        </div>`;
        const token = `@@QISREACTCODE${codeBlocks.length}@@`;
        codeBlocks.push(html);
        return token;
    });

    // 2. Safe HTML escaping
    clean = escapeHtml(clean);

    // 3. Protect inline code
    clean = clean.replace(/`([^`\n]+)`/g, (_, code) => {
        const token = `@@QISREACTINLINE${inlineCodes.length}@@`;
        inlineCodes.push(`<code class="chat-inline-code">${code}</code>`);
        return token;
    });

    // 4. Headings, bold, italic
    clean = clean
        .replace(/^#### (.*$)/gim, '<h5 class="chat-h5">$1</h5>')
        .replace(/^### (.*$)/gim, '<h5 class="chat-h5">$1</h5>')
        .replace(/^## (.*$)/gim, '<h4 class="chat-h4">$1</h4>')
        .replace(/^# (.*$)/gim, '<h3 class="chat-h3">$1</h3>')
        .replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>')
        .replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');

    // 5. Lists
    const lines = clean.split(/\r?\n/);
    let inList = false;
    const rebuilt = [];
    for (const line of lines) {
        const bulletMatch = line.trim().match(/^[-*]\s+(.*)$/);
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

    clean = rebuilt.join('\n').replace(/\n/g, '<br>');
    clean = clean
        .replace(/<br>\s*(<ul class="chat-list">)/g, '$1')
        .replace(/(<\/ul>)\s*<br>/g, '$1')
        .replace(/(<ul class="chat-list">)<br>/g, '$1')
        .replace(/(<\/li>)<br>/g, '$1');

    // 6. Action chips query link formatter: [name](query:...)
    clean = clean.replace(/\[([^\]]+)\]\(query:([^)]+)\)/g, (_, label, query) => {
        return `<button type="button" class="chat-inline-chip" data-query="${escapeHtmlAttr(query)}">💡 ${label}</button>`;
    });

    // 7. Safe anchor links (handle one level of nested parens, e.g. javascript:alert(1) or wiki URLs)
    clean = clean.replace(/\[([^\]]+)\]\(([^()\s]*(?:\([^()]*\)[^()\s]*)*)\)/g, (_, label, rawUrl) => {
        const safeUrl = sanitizeUrl(rawUrl);
        if (!safeUrl) return label;
        return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="chat-link">${label}</a>`;
    });

    // 8. Generic Email links (skip emails already inside href="mailto:..." or tags)
    clean = clean.replace(/(^|[\s(>])([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/g, '$1<a href="mailto:$2" class="chat-link">$2</a>');

    // 9. Restore protected inline code and fenced code blocks untouched
    inlineCodes.forEach((html, i) => {
        clean = clean.replace(`@@QISREACTINLINE${i}@@`, html);
    });
    codeBlocks.forEach((html, i) => {
        clean = clean
            .replace(`<br>@@QISREACTCODE${i}@@`, html)
            .replace(`@@QISREACTCODE${i}@@<br>`, html)
            .replace(`@@QISREACTCODE${i}@@`, html);
    });

    return clean;
}
