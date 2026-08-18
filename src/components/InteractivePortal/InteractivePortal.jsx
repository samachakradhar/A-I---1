import React, { useState } from 'react';
import CourseBrowser from './CourseBrowser';
import FeePlanner from './FeePlanner';
import PlacementsDashboard from './PlacementsDashboard';

export default function InteractivePortal({ onSelectCourseQuery }) {
    const [activeTab, setActiveTab] = useState('courses');

    return (
        <section className="portal-section" id="dashboard">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Interactive <span className="text-gradient-brand">Data Portal</span>
                    </h2>
                    <p className="section-subtitle">
                        Real-time statistics, degree courses, and fee planners directly mapped from college records.
                    </p>
                </div>

                <div className="portal-tabs">
                    <button
                        className={`tab-trigger ${activeTab === 'courses' ? 'active' : ''}`}
                        onClick={() => setActiveTab('courses')}
                    >
                        <svg className="icon-svg" viewBox="0 0 24 24">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        <span>Courses</span>
                    </button>

                    <button
                        className={`tab-trigger ${activeTab === 'fees' ? 'active' : ''}`}
                        onClick={() => setActiveTab('fees')}
                    >
                        <svg className="icon-svg" viewBox="0 0 24 24">
                            <line x1="12" y1="1" x2="12" y2="23"></line>
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                        </svg>
                        <span>Fee Planner</span>
                    </button>

                    <button
                        className={`tab-trigger ${activeTab === 'placements' ? 'active' : ''}`}
                        onClick={() => setActiveTab('placements')}
                    >
                        <svg className="icon-svg" viewBox="0 0 24 24">
                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                        </svg>
                        <span>Placements</span>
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
