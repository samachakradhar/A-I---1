import React from 'react';
import { formatMarkdownText } from '../../services/aiService';

export default function ChatMessageItem({ role, content, onSendQuickQuery }) {
    const isUser = role === 'user';

    let htmlContent = '';
    if (Array.isArray(content)) {
        content.forEach(item => {
            if (item.type === 'image_url' && item.image_url?.url) {
                htmlContent += `<img src="${item.image_url.url}" alt="Uploaded image" class="chat-img-thumb" />`;
            } else if (item.type === 'text' && item.text) {
                htmlContent += `<div>${formatMarkdownText(item.text)}</div>`;
            }
        });
    } else {
        htmlContent = formatMarkdownText(content);
    }

    const handleClick = (e) => {
        const chipBtn = e.target.closest('.chat-inline-chip');
        if (chipBtn) {
            const query = chipBtn.getAttribute('data-query');
            if (query && onSendQuickQuery) {
                onSendQuickQuery(query);
            }
        }
    };

    return (
        <div
            className={`chat-msg ${isUser ? 'chat-msg-user' : 'chat-msg-bot'}`}
            dangerouslySetInnerHTML={{ __html: htmlContent }}
            onClick={handleClick}
        />
    );
}
