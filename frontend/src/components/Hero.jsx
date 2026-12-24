import React, { useState, useEffect } from 'react';
import { useSiteLanguage } from '../context/LanguageContext';

const SLIDES = [
    { url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop", title: "Campus" },
    { url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop", title: "Library" },
    { url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop", title: "Graduation" },
    { url: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1600&auto=format&fit=crop", title: "Classroom" }
];

export default function Hero({ onOpenChat }) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { t } = useSiteLanguage();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % SLIDES.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            {/* Ambient glows */}
            <div className="ambient-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            {/* Background crossfader */}
            <div className="bg-slideshow-container">
                {SLIDES.map((slide, index) => (
                    <img
                        key={slide.url}
                        className={`slide-img ${index === currentSlide ? 'active' : ''}`}
                        src={slide.url}
                        alt={slide.title}
                    />
                ))}
                <div className="bg-slideshow-overlay"></div>
            </div>

            {/* Hero Main Content */}
            <section className="hero-section" id="home">
                <div className="container hero-grid">
                    <div className="hero-content-col">
                        <div className="hero-badge">
                            <span>{t('hero_badge')}</span>
                        </div>
                        <h1 className="hero-title">
                            {t('hero_title_line1')} <br />
                            <span className="text-gradient-brand">{t('hero_title_line2')}</span>
                        </h1>
                        <p className="hero-description">
                            {t('hero_desc')}
                        </p>
                        <div className="hero-actions">
                            <a href="#dashboard" className="btn btn-primary">
                                <span>{t('hero_cta_explore')}</span>
                                <svg className="icon-svg" viewBox="0 0 24 24">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </a>
                            <button type="button" className="btn btn-secondary" onClick={() => onOpenChat(true)}>
                                <span>{t('hero_cta_chat')}</span>
                            </button>
                        </div>
                    </div>

                    {/* Stats panel */}
                    <div className="hero-stats-panel">
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">A+</span>
                            <span className="stat-lbl">{t('stat_naac_lbl')}</span>
                        </div>
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">824+</span>
                            <span className="stat-lbl">{t('stat_offers_lbl')}</span>
                        </div>
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">10 LPA</span>
                            <span className="stat-lbl">{t('stat_pkg_lbl')}</span>
                        </div>
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">QISE</span>
                            <span className="stat-lbl">{t('stat_code_lbl')}</span>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
