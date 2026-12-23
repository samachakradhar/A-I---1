import React, { useEffect, useRef } from 'react';
import ChatMessageItem from './ChatMessageItem';

export default function ChatMessages({ messages, isLoading, onSendQuickQuery }) {
    const containerRef = useRef(null);
    const prevCountRef = useRef(messages.length);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // If a new message was added (like user submitting query)
        if (messages.length > prevCountRef.current) {
            const lastMsg = messages[messages.length - 1];
            if (lastMsg && lastMsg.role === 'user') {
                container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
            }
            prevCountRef.current = messages.length;
        } else {
            // Streaming or content update: gentle smooth follow if user is near bottom
            const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
            if (distanceFromBottom < 140) {
                const target = container.scrollHeight - container.clientHeight;
                const diff = target - container.scrollTop;
                if (diff > 0) {
                    container.scrollTop += Math.min(diff, Math.max(1, Math.ceil(diff * 0.16)));
                }
            }
        }
    }, [messages]);

    const lastMsg = messages[messages.length - 1];
    const showTypingBubble = isLoading && !(lastMsg && lastMsg.role === 'assistant' && String(lastMsg.content || '').length > 0);

    return (
        <div className="chat-messages-container" id="chatMsgContainer" ref={containerRef}>
            {messages.map((msg, index) => {
                // Skip rendering empty placeholder while typing dots are displayed
                if (showTypingBubble && index === messages.length - 1 && msg.role === 'assistant' && !msg.content) {
                    return null;
                }
                return (
                    <ChatMessageItem
                        key={index}
                        role={msg.role}
                        content={msg.content}
                        onSendQuickQuery={onSendQuickQuery}
                    />
                );
            })}

            {showTypingBubble && (
                <div className="typing-bubble" id="chatTypingIndicator">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                </div>
            )}
        </div>
    );
}
