import React, { useState, useEffect } from 'react';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatChips from './ChatChips';
import ChatInput from './ChatInput';
import LanguageModal from './LanguageModal';
import SettingsModal from './SettingsModal';
import { getWeatherGreeting } from '../../services/weatherService';
import { getStoredApiKey, saveStoredApiKey, fetchAICompletionStream } from '../../services/aiService';

const INITIAL_GREETING = {
    role: 'assistant',
    content: 'నమస్కారం! I am **Chakri AI**, your friendly AI companion who knows everything in the world! 🌟 How can I help you today, my friend?'
};

export default function ChatbotWidget({ isOpen, onToggle, externalQuery }) {
    const [messages, setMessages] = useState([INITIAL_GREETING]);
    const [languageMode, setLanguageMode] = useState('auto');
    const [langLabel, setLangLabel] = useState('Auto');
    const [apiKey, setApiKey] = useState(getStoredApiKey());
    const [isLoading, setIsLoading] = useState(false);
    const [isLangModalOpen, setIsLangModalOpen] = useState(false);
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
    const [isMaximized, setIsMaximized] = useState(false);

    useEffect(() => {
        // Fetch weather greeting dynamically on mount
        getWeatherGreeting().then(weatherGreeting => {
            setMessages(prev => {
                if (prev.length === 1 && prev[0].role === 'assistant') {
                    return [{ role: 'assistant', content: weatherGreeting }];
                }
                return prev;
            });
        });
    }, []);

    useEffect(() => {
        if (externalQuery) {
            handleUserSubmit(externalQuery);
        }
    }, [externalQuery]);

    const handleStartNewChat = async () => {
        const weatherGreeting = await getWeatherGreeting();
        setMessages([{
            role: 'assistant',
            content: weatherGreeting
        }]);
    };

    const handleSaveApiKey = (rawKey) => {
        const saved = saveStoredApiKey(rawKey);
        setApiKey(saved);
        setMessages(prev => [...prev, {
            role: 'assistant',
            content: 'Settings updated! API configurations saved successfully.'
        }]);
    };

    const handleSelectLanguage = (langKey, labelText) => {
        setLanguageMode(langKey);
        setLangLabel(labelText);
        setIsLangModalOpen(false);

        const langConfirmMessages = {
            telugu: 'భాష **తెలుగు (Telugu)** కు మార్చబడింది! ఇకపై నా ప్రతి సమాధానం పూర్తి తెలుగులో ఉంటుంది.',
            tenglish: 'Language changed to **Tenglish**! I will reply in conversational Telugu using English characters.',
            hindi: 'भाषा बदलकर **हिंदी (Hindi)** कर दी गई है! अब सभी उत्तर हिंदी में होंगे।',
            tamil: 'மொழி **தமிழ் (Tamil)** என மாற்றப்பட்டது! இனி பதில்கள் தமிழில் இருக்கும்.',
            kannada: 'ಭಾಷೆಯನ್ನು **ಕನ್ನಡ (Kannada)** ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ! ಇನ್ನು ಮುಂದೆ ಎಲ್ಲಾ ಉತ್ತರಗಳು ಕನ್ನಡದಲ್ಲಿರುತ್ತವೆ.',
            english: 'Language changed to **English**! All responses will be in English.',
            spanish: '¡Idioma cambiado a **Español**! Todas las respuestas serán en español.',
            auto: 'Language mode set to **Auto-Detect**! I will match the language you type in.'
        };

        const confirmMsg = langConfirmMessages[langKey] || `Output language locked to **${labelText}**!`;
        setMessages(prev => [...prev, { role: 'assistant', content: confirmMsg }]);
    };

    const isClearChatCommand = (text) => {
        if (!text) return false;
        let str = '';
        if (typeof text === 'string') str = text;
        else if (Array.isArray(text)) {
            const item = text.find(i => i.type === 'text');
            str = item ? item.text : '';
        }
        const clean = str.toLowerCase().trim();
        const clearPatterns = [
            /^\/(clear|delete|reset|cls)$/i,
            /\b(clear|delete|erase|reset)\s+(chat|history|conversation|messages)\b/i,
            /\b(chat|history|conversation|messages)\s+(clear|delete|erase|reset)\b/i,
            /\b(chat|messages)\s+(clear|delete)\s*(cheyi|chey|bhai|bro|bot)?\b/i,
            /(క్లియర్|డిలీట్)\s*చాట్/i
        ];
        return clearPatterns.some(p => p.test(clean));
    };

    const abortControllerRef = useRef(null);

    const handleStopGeneration = () => {
        if (abortControllerRef.current) {
            try {
                abortControllerRef.current.abort();
            } catch (e) { }
            abortControllerRef.current = null;
        }
        setIsLoading(false);
    };

    const handleUserSubmit = async (userText, aiInternalPayload = null) => {
        const actualAiPayload = aiInternalPayload || userText;

        if (isClearChatCommand(userText)) {
            await handleStartNewChat();
            return;
        }

        const updatedMessages = [...messages, { role: 'user', content: userText }];
        setMessages(updatedMessages);
        setIsLoading(true);

        const controller = new AbortController();
        abortControllerRef.current = controller;

        const apiMessages = [...messages, { role: 'user', content: actualAiPayload }];

        try {
            // Append placeholder for streaming assistant response
            const botPlaceholderIndex = updatedMessages.length;
            setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

            await fetchAICompletionStream({
                chatMessages: apiMessages,
                userText: typeof userText === 'string' ? userText : '',
                languageMode,
                apiKey,
                abortSignal: controller.signal,
                onChunk: (accumulatedText) => {
                    setMessages(prev => {
                        const copy = [...prev];
                        copy[botPlaceholderIndex] = { role: 'assistant', content: accumulatedText };
                        return copy;
                    });
                }
            });
        } catch (err) {
            if (err.name === 'AbortError') {
                console.log("AI Generation stopped by user.");
                setMessages(prev => {
                    const copy = [...prev];
                    const lastIdx = copy.length - 1;
                    if (lastIdx >= 0 && copy[lastIdx].role === 'assistant') {
                        copy[lastIdx] = {
                            ...copy[lastIdx],
                            content: copy[lastIdx].content + "\n\n⏹️ *Output generation stopped by user.*"
                        };
                    }
                    return copy;
                });
            } else {
                console.error("AI Completion error:", err);
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: `An error occurred processing the response: ${err.message}. Please verify the network connection or check settings key credentials.`
                }]);
            }
        } finally {
            abortControllerRef.current = null;
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* FAB Trigger button */}
            <div className="chat-fab-container">
                <button className="chat-fab" onClick={() => onToggle()} title="Toggle QIS Chatbot">
                    <svg className="icon-svg" style={{ width: '1.5rem', height: '1.5rem' }} viewBox="0 0 24 24">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </button>
            </div>

            {/* Chat popup panel */}
            <div className={`chat-panel glass-card ${isOpen ? 'active' : ''} ${isMaximized ? 'fullscreen' : ''}`} id="chatPanel">
                <ChatHeader
                    nlpLabel={langLabel}
                    langLabel={langLabel}
                    onOpenLangModal={() => setIsLangModalOpen(true)}
                    onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
                    onStartNewChat={handleStartNewChat}
                    onCloseChat={() => onToggle(false)}
                    isMaximized={isMaximized}
                    onToggleMaximize={() => setIsMaximized(prev => !prev)}
                />

                <LanguageModal
                    isOpen={isLangModalOpen}
                    selectedLang={languageMode}
                    onSelectLanguage={handleSelectLanguage}
                    onClose={() => setIsLangModalOpen(false)}
                />

                <SettingsModal
                    isOpen={isSettingsModalOpen}
                    apiKey={apiKey}
                    onSave={handleSaveApiKey}
                    onClose={() => setIsSettingsModalOpen(false)}
                />

                <ChatMessages
                    messages={messages}
                    isLoading={isLoading}
                    onSendQuickQuery={handleUserSubmit}
                />

                <ChatChips onSelectChip={handleUserSubmit} />

                <ChatInput onSubmit={handleUserSubmit} isLoading={isLoading} onStopGeneration={handleStopGeneration} />
            </div>
        </>
    );
}
