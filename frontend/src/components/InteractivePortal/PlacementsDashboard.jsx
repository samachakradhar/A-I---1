import React from 'react';
import { PLACEMENTS_DATA } from '../../data/placementsData';
import { useSiteLanguage } from '../../context/LanguageContext';

export default function PlacementsDashboard() {
    const { t } = useSiteLanguage();
    return (
        <div className="glass-card portal-card-pad-lg">
            <div className="placements-top-grid">
                <div className="placements-intro">
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-primary-light)', fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
                        {t('nav_placements')}
                    </span>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{t('pl_track_title')}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        {t('pl_track_desc')}
                    </p>
                </div>

                <div className="placements-kpi-grid">
                    <div className="placements-kpi-card">
                        <span className="placements-kpi-val">
                            {PLACEMENTS_DATA.totalOffers}
                        </span>
                        <span className="placements-kpi-lbl">
                            {t('pl_offers_sub')}
                        </span>
                    </div>

                    <div className="placements-kpi-card">
                        <span className="placements-kpi-val">
                            {PLACEMENTS_DATA.highestPackage}
                        </span>
                        <span className="placements-kpi-lbl">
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
