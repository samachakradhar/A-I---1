import React, { useState, useEffect } from 'react';

export default function Header({ onOpenChat }) {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            const sections = ['home', 'dashboard', 'gallery'];
            let current = 'home';
            sections.forEach(secId => {
                const sec = document.getElementById(secId);
                if (sec) {
                    const rect = sec.getBoundingClientRect();
                    if (rect.top <= 120) {
                        current = secId;
                    }
                }
            });
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="siteHeader">
            <div className="container nav-container">
                <a href="#home" className="logo-area">
                    <div className="logo-monogram">QI</div>
                    <div className="logo-text-group">
                        <span className="logo-text">QISCET</span>
                        <span className="logo-sub">College Portal</span>
                    </div>
                </a>

                <nav className="main-nav">
                    <a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
                    <a href="#dashboard" className={`nav-link ${activeSection === 'dashboard' ? 'active' : ''}`}>Interactive Portal</a>
                    <a href="#gallery" className={`nav-link ${activeSection === 'gallery' ? 'active' : ''}`}>Campus Life</a>
                </nav>

                <div className="badge-autonomous">
                    <div className="badge-dot"></div>
                    <span>Autonomous | NAAC A+</span>
                </div>
            </div>
        </header>
    );
}
