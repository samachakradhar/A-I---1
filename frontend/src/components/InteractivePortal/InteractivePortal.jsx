import React, { useState } from 'react';
import CourseBrowser from './CourseBrowser';
import FeePlanner from './FeePlanner';
import PlacementsDashboard from './PlacementsDashboard';
import { useSiteLanguage } from '../../context/LanguageContext';

export default function InteractivePortal({ onSelectCourseQuery }) {
    const [activeTab, setActiveTab] = useState('courses');
    const { t } = useSiteLanguage();

    return (
        <section className="portal-section" id="dashboard">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        {t('portal_title_prefix')} <span className="text-gradient-brand">{t('portal_title_accent')}</span>
                    </h2>
                    <p className="section-subtitle">
                        {t('portal_subtitle')}
                    </p>
                </div>

                <div className="portal-tabs">
                    <button
                        type="button"
                        className={`tab-trigger ${activeTab === 'courses' ? 'active' : ''}`}
                        onClick={() => setActiveTab('courses')}
                    >
                        <span>{t('tab_courses')}</span>
                    </button>

                    <button
                        type="button"
                        className={`tab-trigger ${activeTab === 'fees' ? 'active' : ''}`}
                        onClick={() => setActiveTab('fees')}
                    >
                        <span>{t('tab_fees')}</span>
                    </button>

                    <button
                        type="button"
                        className={`tab-trigger ${activeTab === 'placements' ? 'active' : ''}`}
                        onClick={() => setActiveTab('placements')}
                    >
                        <span>{t('tab_placements')}</span>
                    </button>
                </div>

                <div className={`tab-panel ${activeTab === 'courses' ? 'active' : ''}`}>
                    <CourseBrowser onSelectCourseQuery={onSelectCourseQuery} />
                </div>

                <div className={`tab-panel ${activeTab === 'fees' ? 'active' : ''}`}>
                    <FeePlanner />
                </div>

                <div className={`tab-panel ${activeTab === 'placements' ? 'active' : ''}`}>
                    <PlacementsDashboard />
                </div>
            </div>
        </section>
    );
}
