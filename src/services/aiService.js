import { QIS_KNOWLEDGE_BASE } from '../data/collegeKnowledgeBase';
import { analyzeTeluguInputNLP } from './nlpEngine';
import { extractAndSaveUserFacts, getUserMemoryPromptContext } from './userMemoryService';

if (typeof window !== 'undefined') {
    window.copyCodeSnippet = function(btn, encodedCode) {
        try {
            const codeText = decodeURIComponent(encodedCode);
            navigator.clipboard.writeText(codeText).then(() => {
                const orig = btn.innerHTML;
                btn.innerHTML = "✓ Copied!";
                btn.classList.add("copied");
                setTimeout(() => {
                    btn.innerHTML = orig;
                    btn.classList.remove("copied");
                }, 2000);
            });
        } catch (e) {
            console.error("Failed to copy code snippet:", e);
        }
    };
}

export const DEFAULT_API_KEY = '';

export function getStoredApiKey() {
    return localStorage.getItem('openrouter_apikey') || localStorage.getItem('openai_apikey') || DEFAULT_API_KEY;
}

export function saveStoredApiKey(rawKey) {
    if (rawKey && rawKey.trim()) {
        const key = rawKey.trim();
        localStorage.setItem('openrouter_apikey', key);
        localStorage.setItem('openai_apikey', key);
        return key;
    } else {
        localStorage.removeItem('openrouter_apikey');
        localStorage.removeItem('openai_apikey');
        return DEFAULT_API_KEY;
    }
}

export async function fetchAICompletionStream({
    chatMessages,
    userText,
    languageMode,
    apiKey,
    onChunk
}) {
    // Extract text string for NLP & facts extraction
    let textForNlp = '';
    if (typeof userText === 'string') {
        textForNlp = userText;
    } else if (Array.isArray(userText)) {
        const txt = userText.find(i => i.type === 'text');
        textForNlp = txt ? txt.text : '';
    }

    // 1. Extract and remember any personal facts user mentions about themselves
    extractAndSaveUserFacts(textForNlp);

    // 2. Perform language & NLP analysis
    const nlpAnalysis = analyzeTeluguInputNLP(textForNlp, languageMode);

    // 3. Retrieve user personal memory prompt context
    const userMemoryPrompt = getUserMemoryPromptContext();

    // Keep up to 20 past conversation messages to maintain deep contextual memory loop
    const historySlice = chatMessages
        .filter(m => {
            if (!m.content) return false;
            if (typeof m.content === 'string') return m.content.trim() !== '';
            return Array.isArray(m.content) && m.content.length > 0;
        })
        .slice(-20)
        .map(m => ({
            role: m.role,
            content: m.content
        }));

    const systemContextWithNLP = QIS_KNOWLEDGE_BASE + userMemoryPrompt + nlpAnalysis.promptInstructionHint;

    const hasImagePayload = historySlice.some(m => Array.isArray(m.content) && m.content.some(i => i.type === 'image_url'));
    const selectedModel = hasImagePayload ? 'google/gemini-2.5-flash' : 'openai/gpt-4o-mini';

    const reqBody = {
        model: selectedModel,
        messages: [
            { role: 'system', content: systemContextWithNLP },
            ...historySlice
        ],
        max_tokens: 2048,
        temperature: 0.2,
        stream: true
    };

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey || DEFAULT_API_KEY}`,
            'HTTP-Referer': typeof window !== 'undefined' ? window.location.href : 'https://qiscet.edu.in',
            'X-Title': 'QIS Bot Portal'
        },
        body: JSON.stringify(reqBody),
        signal: abortSignal
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Error occurred communicating with API node.');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let accumulatedText = '';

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
                    accumulatedText += delta;
                    onChunk(accumulatedText);
                } catch (e) {
                    // Ignore json parse errors for incomplete chunks
                }
            }
        }
    }

    return accumulatedText;
}

export function formatMarkdownText(text) {
    if (!text) return '';

    // Safe escape tags
    let clean = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Fenced Code Blocks with 📋 Copy Button
    clean = clean.replace(/```([a-zA-Z0-9_\-\+]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        const langName = (lang || 'code').toUpperCase();
        const rawCode = code.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
        const encodedCode = encodeURIComponent(rawCode);

        return `<div class="code-block-wrapper">
            <div class="code-block-header">
                <span class="code-block-lang">${langName}</span>
                <button type="button" class="code-copy-btn" onclick="if(window.copyCodeSnippet) window.copyCodeSnippet(this, '${encodedCode}')">
                    📋 Copy Code
                </button>
            </div>
            <pre class="code-block-pre"><code>${code.trim()}</code></pre>
        </div>`;
    });

    // Inline Code
    clean = clean.replace(/`([^`]+)`/g, '<code class="chat-inline-code">$1</code>');

    // Convert markdown headers to styled HTML headers
    clean = clean.replace(/^### (.*$)/gim, '<h5 class="chat-h5">$1</h5>');
    clean = clean.replace(/^## (.*$)/gim, '<h4 class="chat-h4">$1</h4>');
    clean = clean.replace(/^# (.*$)/gim, '<h3 class="chat-h3">$1</h3>');

    // Strip remaining hashes
    clean = clean.replace(/#+\s*/g, '');

    // Bold markdown format
    clean = clean.replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>');

    // List formatter mapping
    const lines = clean.split('\n');
    let hasList = false;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('- ') || line.startsWith('* ')) {
            const inner = line.substring(2);
            if (!hasList) {
                lines[i] = '<ul class="chat-list"><li>' + inner + '</li>';
                hasList = true;
            } else {
                lines[i] = '<li>' + inner + '</li>';
            }
        } else {
            if (hasList) {
                lines[i] = '</ul>' + lines[i];
                hasList = false;
            }
        }
    }
    if (hasList) {
        lines[lines.length - 1] += '</ul>';
    }
    clean = lines.join('\n');

    // Line break mapping
    clean = clean.replace(/\n/g, '<br>');

    // Action chips query link formatter: [name](query:...)
    clean = clean.replace(/\[([^\]]+)\]\(query:([^)]+)\)/g, (match, label, query) => {
        const escapedQuery = query.replace(/'/g, "\\'").replace(/"/g, "&quot;");
        return `<button type="button" class="chat-inline-chip" data-query="${escapedQuery}">💡 ${label}</button>`;
    });

    // Anchor link formatter: [name](url)
    clean = clean.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" class="chat-link">$1</a>');

    // Generic Email links
    clean = clean.replace(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/g, '<a href="mailto:$1" class="chat-link">$1</a>');

    return clean;
}
