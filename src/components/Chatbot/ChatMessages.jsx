import React, { useEffect, useRef } from 'react';
import ChatMessageItem from './ChatMessageItem';

export default function ChatMessages({ messages, isLoading, onSendQuickQuery }) {
    const containerRef = useRef(null);

    const scrollToBottom = () => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    };

    const prevCountRef = useRef(messages.length);

    useEffect(() => {
        // Only scroll to bottom when a new user message is submitted
        if (messages.length > prevCountRef.current) {
            const lastMsg = messages[messages.length - 1];
            if (lastMsg && lastMsg.role === 'user') {
                scrollToBottom();
            }
            prevCountRef.current = messages.length;
        }
    }, [messages]);

    return (
        <div className="chat-messages-container" id="chatMsgContainer" ref={containerRef}>
            {messages.map((msg, index) => (
                <ChatMessageItem
                    key={index}
                    role={msg.role}
                    content={msg.content}
                    onSendQuickQuery={onSendQuickQuery}
                />
            ))}

            {isLoading && (
                <div className="typing-bubble" id="chatTypingIndicator">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                </div>
            )}
        </div>
    );
}
