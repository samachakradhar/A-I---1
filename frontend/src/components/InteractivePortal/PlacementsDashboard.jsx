import React from 'react';
import { PLACEMENTS_DATA } from '../../data/placementsData';
import { useSiteLanguage } from '../../context/LanguageContext';

export default function PlacementsDashboard() {
    const { t } = useSiteLanguage();
    return (
        <div className="glass-card" style={{ padding: '2.25rem' }}>
            <div className="placements-top-grid">
                <div style={{ textAlign: 'left' }}>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-primary-light)', fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
                        {t('nav_placements')}
                    </span>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{t('pl_track_title')}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        {t('pl_track_desc')}
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '16px', padding: '1.25rem', textAlign: 'center' }}>
                        <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', display: 'block' }}>
                            {PLACEMENTS_DATA.totalOffers}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                            {t('pl_offers_sub')}
                        </span>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '16px', padding: '1.25rem', textAlign: 'center' }}>
                        <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', display: 'block' }}>
                            {PLACEMENTS_DATA.highestPackage}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
                            {t('pl_top_sub')}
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
