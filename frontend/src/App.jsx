import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import InteractivePortal from './components/InteractivePortal/InteractivePortal';
import CampusGallery from './components/CampusGallery';
import Footer from './components/Footer';
import ChatbotWidget from './components/Chatbot/ChatbotWidget';
import { LanguageProvider } from './context/LanguageContext';
import './styles/index.css';

export default function App() {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [externalQuery, setExternalQuery] = useState(null);

    const handleToggleChat = (forceState = null) => {
        if (forceState !== null) {
            setIsChatOpen(forceState);
        } else {
            setIsChatOpen(prev => !prev);
        }
    };

    const handleCourseQueryFromPortal = (queryText) => {
        setIsChatOpen(true);
        setExternalQuery({ text: queryText, id: Date.now() });
    };

    return (
        <LanguageProvider>
            <div className="app-root">
                <Header onOpenChat={handleToggleChat} />
                <main>
                    <Hero onOpenChat={handleToggleChat} />
                    <InteractivePortal onSelectCourseQuery={handleCourseQueryFromPortal} />
                    <CampusGallery />
                </main>
                <Footer />
                <ChatbotWidget
                    isOpen={isChatOpen}
                    onToggle={handleToggleChat}
                    externalQuery={externalQuery}
                />
            </div>
        </LanguageProvider>
    );
}
