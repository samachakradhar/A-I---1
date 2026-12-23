import React from 'react';
import { useSiteLanguage } from '../context/LanguageContext';

const GALLERY_ITEMS = [
    {
        key: "gal_1",
        title: "Main Campus Building",
        img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop",
        alt: "Campus grounds"
    },
    {
        key: "gal_2",
        title: "Central Resource Library",
        img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop",
        alt: "College Library"
    },
    {
        key: "gal_3",
        title: "Graduation Convocation",
        img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
        alt: "Placements and graduation"
    },
    {
        key: "gal_4",
        title: "Smart Learning Classrooms",
        img: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1600&auto=format&fit=crop",
        alt: "Smart Classrooms"
    }
];

export default function CampusGallery() {
    const { t } = useSiteLanguage();
    return (
        <section className="gallery-section" id="gallery">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        {t('gal_title_prefix')} <span className="text-gradient-accent">{t('gal_title_accent')}</span>
                    </h2>
                    <p className="section-subtitle">
                        {t('gal_subtitle')}
                    </p>
                </div>

                <div className="gallery-grid">
                    {GALLERY_ITEMS.map(item => (
                        <div key={item.key} className="gallery-card">
                            <img className="gallery-card-img" src={item.img} alt={item.alt} />
                            <div className="gallery-card-overlay">
                                <span className="gallery-card-title">{t(item.key)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
