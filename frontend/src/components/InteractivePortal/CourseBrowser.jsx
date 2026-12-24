import React, { useState } from 'react';
import { COURSE_DATA } from '../../data/courseData';
import { useSiteLanguage } from '../../context/LanguageContext';

export default function CourseBrowser({ onSelectCourseQuery }) {
    const [activeCategory, setActiveCategory] = useState('btech');
    const { t } = useSiteLanguage();
    const category = COURSE_DATA[activeCategory];
    const titleKey = activeCategory === 'btech' ? 'course_btech_title' : (activeCategory === 'mtech' ? 'course_mtech_title' : 'course_mgmt_title');
    const descKey = activeCategory === 'btech' ? 'course_btech_desc' : (activeCategory === 'mtech' ? 'course_mtech_desc' : 'course_mgmt_desc');

    return (
        <div className="glass-card portal-card-pad">
            <div className="courses-widget">
                <div className="categories-sidebar">
                    <button
                        type="button"
                        className={`sidebar-btn ${activeCategory === 'btech' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('btech')}
                    >
                        {t('cat_btech')}
                    </button>
                    <button
                        type="button"
                        className={`sidebar-btn ${activeCategory === 'mtech' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('mtech')}
                    >
                        {t('cat_mtech')}
                    </button>
                    <button
                        type="button"
                        className={`sidebar-btn ${activeCategory === 'other' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('other')}
                    >
                        {t('cat_management')}
                    </button>
                </div>

                <div className="courses-detail-pane">
                    <h3 style={{ marginBottom: '0.5rem', fontSize: '1.35rem' }}>
                        {t(titleKey)}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                        {t(descKey)}
                    </p>
                    <div className="courses-tag-grid">
                        {category.list.map(course => (
                            <button
                                type="button"
                                key={course}
                                className="course-tag"
                                onClick={() => onSelectCourseQuery(`Tell me about the ${course} branch details, specialities, faculty, projects, and placements data.`)}
                            >
                                {course}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
