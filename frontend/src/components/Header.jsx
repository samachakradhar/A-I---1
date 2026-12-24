import React, { useState, useEffect, useRef } from 'react';
import { useSiteLanguage } from '../context/LanguageContext';

export default function Header({ onOpenChat }) {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [theme, setThemeState] = useState(() => localStorage.getItem('qis_theme') || 'dark');
    const [langOpen, setLangOpen] = useState(false);
    const langRef = useRef(null);
    const { siteLang, setSiteLang, t, languages } = useSiteLanguage();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('qis_theme', theme);
    }, [theme]);

    const handleSetTheme = (newTheme) => {
        setThemeState(newTheme);
    };

    useEffect(() => {
        const handleOutside = (e) => {
            if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
        };
        const handleEsc = (e) => {
            if (e.key === 'Escape') setLangOpen(false);
        };
        document.addEventListener('click', handleOutside);
        document.addEventListener('keydown', handleEsc);
        return () => {
            document.removeEventListener('click', handleOutside);
            document.removeEventListener('keydown', handleEsc);
        };
    }, []);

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
                <div className="header-left">
                    <a href="#home" className="logo-area">
                        <img
                            src={`${import.meta.env.BASE_URL}assets/qiscet-logo.png`}
                            alt="QIS College of Engineering and Technology Logo"
                            className="logo-emblem"
                        />
                        <div className="logo-text-group">
                            <span className="logo-text">{t('logo_title')}</span>
                            <span className="logo-sub">{t('logo_sub')}</span>
                        </div>
                    </a>

                    <nav className="main-nav">
                        <a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>{t('nav_overview')}</a>
                        <a href="#dashboard" className={`nav-link ${activeSection === 'dashboard' ? 'active' : ''}`}>{t('nav_academics')}</a>
                        <a href="#gallery" className={`nav-link ${activeSection === 'gallery' ? 'active' : ''}`}>{t('nav_campus')}</a>
                    </nav>
                </div>

                <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="theme-switch-container">
                        <button
                            type="button"
                            className={`theme-switch-btn ${theme === 'dark' ? 'active' : ''}`}
                            onClick={() => handleSetTheme('dark')}
                            title={t('theme_dark_title')}
                        >
                            <span className="theme-switch-icon">🌙</span>
                            <span className="theme-switch-text">{t('theme_dark')}</span>
                        </button>
                        <button
                            type="button"
                            className={`theme-switch-btn ${theme === 'light' ? 'active' : ''}`}
                            onClick={() => handleSetTheme('light')}
                            title={t('theme_light_title')}
                        >
                            <span className="theme-switch-icon">☀️</span>
                            <span className="theme-switch-text">{t('theme_light')}</span>
                        </button>
                    </div>

                    <div className="badge-autonomous">
                        <div className="badge-dot"></div>
                        <span>{t('badge_autonomous')}</span>
                    </div>

                    <div className="site-lang-switcher" ref={langRef}>
                        <button
                            type="button"
                            className="site-lang-btn"
                            onClick={() => setLangOpen(prev => !prev)}
                            aria-haspopup="listbox"
                            aria-expanded={langOpen}
                            title={t('lang_btn_title')}
                        >
                            <span className="site-lang-globe">🌐</span>
                            <span className="site-lang-marquee-window" aria-hidden="true">
                                <span className="site-lang-marquee-track">
                                    {[...languages, ...languages].map((lang, idx) => (
                                        <React.Fragment key={`${lang.code}-${idx}`}>
                                            <span>{lang.word}</span>
                                            <span className="site-lang-sep">•</span>
                                        </React.Fragment>
                                    ))}
                                </span>
                            </span>
                            <span className="site-lang-caret">▾</span>
                        </button>

                        <div className={`site-lang-dropdown ${langOpen ? 'open' : ''}`} role="listbox">
                            <div className="site-lang-dropdown-title">{t('lang_dropdown_heading')}</div>
                            {languages.map(lang => {
                                const active = lang.code === siteLang;
                                return (
                                    <button
                                        key={lang.code}
                                        type="button"
                                        className={`site-lang-option ${active ? 'active' : ''}`}
                                        role="option"
                                        aria-selected={active}
                                        onClick={() => {
                                            setSiteLang(lang.code);
                                            setLangOpen(false);
                                        }}
                                    >
                                        <span className="site-lang-opt-flag">{lang.flag}</span>
                                        <span className="site-lang-opt-text">
                                            <span className="site-lang-opt-native">{lang.native}</span>
                                            <span className="site-lang-opt-sub">{lang.word} · {lang.english}</span>
                                        </span>
                                        {active && <span className="site-lang-check">✓</span>}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
