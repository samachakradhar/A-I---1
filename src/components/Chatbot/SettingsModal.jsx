import React, { useState, useEffect } from 'react';
import { DEFAULT_API_KEY } from '../../services/aiService';

export default function SettingsModal({ isOpen, apiKey, onSave, onClose }) {
    const [keyInput, setKeyInput] = useState('');

    useEffect(() => {
        if (isOpen) {
            setKeyInput(apiKey === DEFAULT_API_KEY ? '' : apiKey);
        }
    }, [isOpen, apiKey]);

    if (!isOpen) return null;

    const handleSave = () => {
        onSave(keyInput);
        onClose();
    };

    return (
        <div className="api-modal active">
            <div className="api-modal-content">
                <h4 className="api-modal-title">Configure API Access</h4>
                <p className="api-modal-desc">
                    Provide an OpenRouter API key to initiate real-time conversational search. Keys are kept safe inside local browser store.
                </p>
                <input
                    className="api-input"
                    type="password"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="sk-or-v1-..."
                />
                <div className="api-modal-actions">
                    <button
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                        onClick={handleSave}
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
