import React from 'react';

export default function ChatHeader({
    nlpLabel,
    langLabel,
    onOpenLangModal,
    onOpenSettingsModal,
    onStartNewChat,
    onCloseChat,
    isMaximized,
    onToggleMaximize
}) {
    return (
        <div className="chat-header">
            <div className="chat-title-group">
                <div className="chat-avatar" style={{ background: 'linear-gradient(135deg, #a855f7, #6366f1)', color: '#fff', fontWeight: 800 }}>CK</div>
                <div className="chat-name-wrap">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="chat-bot-title">CHEKRO AI Portal</span>
                        <span className="nlp-tag" id="nlpDetectedTag">CHEKRO v3.5</span>
                    </div>
                    <span className="chat-bot-subtitle">Predictive LLM Engine by Chakri (Fast Expansion)</span>
                </div>
            </div>

            <div className="chat-header-actions">
                <button className="chat-action-btn" onClick={onStartNewChat} title="New Chat">
                    <svg className="icon-svg" viewBox="0 0 24 24">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>

                <button className="chat-action-btn" onClick={onOpenSettingsModal} title="API Settings">
                    <svg className="icon-svg" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                </button>

                <button
                    className="chat-action-btn"
                    onClick={onToggleMaximize}
                    title={isMaximized ? "Restore (Fit to Screen)" : "Maximize (Full Screen)"}
                >
                    <svg className="icon-svg" viewBox="0 0 24 24">
                        {isMaximized ? (
                            <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
                        ) : (
                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                        )}
                    </svg>
                </button>

                <button className="chat-action-btn" onClick={onCloseChat} title="Close Chat">
                    <svg className="icon-svg" viewBox="0 0 24 24">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>
    );
}
