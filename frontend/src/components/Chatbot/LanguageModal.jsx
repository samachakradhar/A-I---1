import React from 'react';

const LANGUAGES = [
    { key: 'auto', label: 'Auto-Detect', native: 'Matches your query', flag: '🌐' },
    { key: 'telugu', label: 'Telugu', native: 'తెలుగు Script', flag: '🇮🇳' },
    { key: 'tenglish', label: 'Tenglish', native: 'Telugu in English', flag: '🔤' },
    { key: 'hindi', label: 'Hindi', native: 'हिंदी Script', flag: '🇮🇳' },
    { key: 'tamil', label: 'Tamil', native: 'தமிழ் Script', flag: '🇮🇳' },
    { key: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ Script', flag: '🇮🇳' },
    { key: 'english', label: 'English', native: 'Standard EN', flag: '🇬🇧' },
    { key: 'spanish', label: 'Spanish', native: 'Español', flag: '🇪🇸' }
];

export default function LanguageModal({ isOpen, selectedLang, onSelectLanguage, onClose }) {
    if (!isOpen) return null;

    return (
        <div
            className="lang-modal active"
            role="dialog"
            aria-modal="true"
            aria-label="Output Language"
            onClick={onClose}
        >
            <div className="lang-modal-content" onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', gap: '0.5rem' }}>
                    <h4 className="api-modal-title" style={{ marginBottom: 0 }}>🌐 Output Language</h4>
                    <button type="button" className="chat-action-btn" onClick={onClose} aria-label="Close language picker">&times;</button>
                </div>
                <p className="api-modal-desc">
                    Select your unique output language. All AI chatbot responses will be strictly generated in this selected language.
                </p>

                <div className="lang-grid">
                    {LANGUAGES.map(lang => (
                        <button
                            type="button"
                            key={lang.key}
                            className={`lang-option-card ${selectedLang === lang.key ? 'selected' : ''}`}
                            onClick={() => onSelectLanguage(lang.key, lang.label)}
                        >
                            <span className="lang-flag">{lang.flag}</span>
                            <div className="lang-name-group">
                                <span className="lang-main-name">{lang.label}</span>
                                <span className="lang-native-name">{lang.native}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
