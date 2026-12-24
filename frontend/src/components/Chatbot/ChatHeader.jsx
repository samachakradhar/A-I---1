import React from 'react';

export default function ChatHeader({
    nlpLabel,
    langLabel,
    onOpenLangModal,
    onStartNewChat,
    onCloseChat,
    isMaximized,
    onToggleMaximize
}) {
    return (
        <div className="chat-header">
            <div className="chat-title-group">
                <div className="chat-avatar" style={{ background: 'var(--color-primary)', color: '#F6F0E5', border: '1px solid var(--accent-gold, #D6B36A)', fontWeight: 800 }}>CK</div>
                <div className="chat-name-wrap">
                    <div className="chat-title-row">
                        <span className="chat-bot-title">CHEKRO AI Portal</span>
                        <span className="nlp-tag" id="nlpDetectedTag">CHEKRO v3.5</span>
                    </div>
                    <span className="chat-bot-subtitle">Predictive LLM Engine by Chakri</span>
                </div>
            </div>

            <div className="chat-header-actions">
                <button
                    type="button"
                    className="lang-picker-trigger"
                    onClick={onOpenLangModal}
                    title="Select Output Language"
                    aria-label="Select output language"
                >
                    <span>🌐 {langLabel || nlpLabel || 'Auto'}</span>
                </button>

                <button
                    type="button"
                    className="chat-action-btn"
                    onClick={onStartNewChat}
                    title="New Chat Session"
                    aria-label="New chat session"
                >
                    <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>

                <button
                    type="button"
                    className="chat-action-btn chat-action-maximize"
                    onClick={onToggleMaximize}
                    title={isMaximized ? "Restore (Fit to Screen)" : "Maximize (Full Screen)"}
                    aria-label={isMaximized ? "Restore chat window" : "Maximize chat window"}
                >
                    <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                        {isMaximized ? (
                            <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
                        ) : (
                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                        )}
                    </svg>
                </button>

                <button
                    type="button"
                    className="chat-action-btn"
                    onClick={onCloseChat}
                    title="Close Chat"
                    aria-label="Close chat"
                >
                    <svg className="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>
    );
}
