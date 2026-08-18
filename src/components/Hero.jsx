import React, { useState, useEffect } from 'react';

const SLIDES = [
    { url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop", title: "Campus" },
    { url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop", title: "Library" },
    { url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop", title: "Graduation" },
    { url: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1600&auto=format&fit=crop", title: "Classroom" }
];

export default function Hero({ onOpenChat }) {
    const [currentSlide, setCurrentSlide] = useState(0);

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
                    <div style={{ textAlign: 'left' }}>
                        <div className="hero-badge">
                            <svg className="icon-svg" style={{ width: '0.9rem', height: '0.9rem' }} viewBox="0 0 24 24">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                            </svg>
                            <span>Autonomous College under JNTU Kakinada</span>
                        </div>
                        <h1 className="hero-title">
                            QIS College of <br />
                            <span className="text-gradient-brand">Engineering & Tech</span>
                        </h1>
                        <p className="hero-description">
                            Empowering student career pathways since 1998. Experience an environment driven by high-quality
                            academics, cutting-edge R&D centers, and extensive placement partnerships.
                        </p>
                        <div className="hero-actions">
                            <a href="#dashboard" className="btn btn-primary">
                                <span>Explore Portal</span>
                                <svg className="icon-svg" viewBox="0 0 24 24">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </a>
                            <button className="btn btn-secondary" onClick={() => onOpenChat(true)}>
                                <svg className="icon-svg" viewBox="0 0 24 24">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                                <span>Ask QIS Bot</span>
                            </button>
                        </div>
                    </div>

                    {/* Stats panel */}
                    <div className="hero-stats-panel">
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">A+</span>
                            <span className="stat-lbl">NAAC Grade</span>
                        </div>
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">824+</span>
                            <span className="stat-lbl">Offers (24-25)</span>
                        </div>
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">10 LPA</span>
                            <span className="stat-lbl">Highest Package</span>
                        </div>
                        <div className="stat-capsule">
                            <span className="stat-num text-gradient-brand">QISE</span>
                            <span className="stat-lbl">Counsel Code</span>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
