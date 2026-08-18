import React from 'react';

const GALLERY_ITEMS = [
    {
        title: "Main Campus Building",
        img: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop",
        alt: "Campus grounds"
    },
    {
        title: "Central Resource Library",
        img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop",
        alt: "College Library"
    },
    {
        title: "Graduation Convocation",
        img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
        alt: "Placements and graduation"
    },
    {
        title: "Smart Learning Classrooms",
        img: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1600&auto=format&fit=crop",
        alt: "Smart Classrooms"
    }
];

export default function CampusGallery() {
    return (
        <section className="gallery-section" id="gallery">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Campus <span className="text-gradient-accent">Life</span>
                    </h2>
                    <p className="section-subtitle">
                        A visual look into the high-tech library, classrooms, and graduation pathways of our graduates.
                    </p>
                </div>

                <div className="gallery-grid">
                    {GALLERY_ITEMS.map(item => (
                        <div key={item.title} className="gallery-card">
                            <img className="gallery-card-img" src={item.img} alt={item.alt} />
                            <div className="gallery-card-overlay">
                                <span className="gallery-card-title">{item.title}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
