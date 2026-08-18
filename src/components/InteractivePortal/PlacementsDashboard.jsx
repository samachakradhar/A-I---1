import React from 'react';
import { PLACEMENTS_DATA } from '../../data/placementsData';

export default function PlacementsDashboard() {
    return (
        <div className="glass-card" style={{ padding: '2.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ textAlign: 'left' }}>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-primary-light)', fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
                        Academic Placements
                    </span>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Career Placements Highlights</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        Our graduates get recruited by leading tier-one global technology firms. With dedicated preparation from our training program and center for innovation, QISCET students gain competitive packages.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '16px', padding: '1.25rem', textAlign: 'center' }}>
                        <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', display: 'block' }}>
                            {PLACEMENTS_DATA.totalOffers}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                            Offers Made (24-25)
                        </span>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '16px', padding: '1.25rem', textAlign: 'center' }}>
                        <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', display: 'block' }}>
                            {PLACEMENTS_DATA.recruiterFirms}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                            Recruiter Firms
                        </span>
                    </div>
                </div>
            </div>

            <div className="placement-companies-scroller">
                <div className="companies-track">
                    {/* First loop */}
                    {PLACEMENTS_DATA.topRecruiters.map((company, index) => (
                        <div key={`c1-${index}`} className="company-pill">{company}</div>
                    ))}
                    {/* Duplicate loop for infinite marquee */}
                    {PLACEMENTS_DATA.topRecruiters.map((company, index) => (
                        <div key={`c2-${index}`} className="company-pill">{company}</div>
                    ))}
                </div>
            </div>
        </div>
    );
}
