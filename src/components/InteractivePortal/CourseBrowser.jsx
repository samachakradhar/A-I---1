import React, { useState } from 'react';
import { COURSE_DATA } from '../../data/courseData';

export default function CourseBrowser({ onSelectCourseQuery }) {
    const [activeCategory, setActiveCategory] = useState('btech');
    const category = COURSE_DATA[activeCategory];

    return (
        <div className="glass-card" style={{ padding: '2rem' }}>
            <div className="courses-widget">
                <div className="categories-sidebar">
                    <button
                        className={`sidebar-btn ${activeCategory === 'btech' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('btech')}
                    >
                        B.Tech Degrees (4 Yrs)
                    </button>
                    <button
                        className={`sidebar-btn ${activeCategory === 'mtech' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('mtech')}
                    >
                        M.Tech Specializations (2 Yrs)
                    </button>
                    <button
                        className={`sidebar-btn ${activeCategory === 'other' ? 'active' : ''}`}
                        onClick={() => setActiveCategory('other')}
                    >
                        MBA / MCA / BCA Degrees
                    </button>
                </div>

                <div className="courses-detail-pane">
                    <h3 style={{ marginBottom: '0.5rem', fontSize: '1.35rem' }}>
                        {category.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                        {category.desc}
                    </p>
                    <div className="courses-tag-grid">
                        {category.list.map(course => (
                            <span
                                key={course}
                                className="course-tag"
                                onClick={() => onSelectCourseQuery(`Tell me about the ${course} branch details, specialities, faculty, projects, and placements data.`)}
                            >
                                {course}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
