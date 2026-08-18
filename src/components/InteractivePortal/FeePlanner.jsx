import React, { useState } from 'react';

export default function FeePlanner() {
    const [program, setProgram] = useState('btech');
    const [year, setYear] = useState(1);
    const [includeHostel, setIncludeHostel] = useState(false);

    let tuition = 0;
    let hostel = 0;
    let deposit = 0;

    if (program === 'btech') {
        tuition = 350000 / 4; // B.Tech: 3.5 Lakhs (4 years)
    } else if (program === 'mtech') {
        tuition = 169000 / 2; // M.Tech: 1.69 Lakhs (2 years)
    } else {
        tuition = 97400 / 2;  // MBA/MCA: 97,400 (2 years)
    }

    if (includeHostel) {
        hostel = 75000; // Hostel: INR 75,000/year
        if (year === 1) {
            deposit = 5000; // INR 5,000 security deposit
        }
    }

    const total = tuition + hostel + deposit;
    const formatINR = (val) => "INR " + val.toLocaleString('en-IN');

    const maxValScale = 200000;
    const percentage = Math.min((total / maxValScale) * 100, 100);

    return (
        <div className="dashboard-grid">
            <div className="glass-card" style={{ padding: '2.25rem' }}>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.35rem' }}>Dynamic Fee Planner</h3>
                <div className="fee-estimator-card">
                    <div className="input-group">
                        <label className="input-label" htmlFor="progSelect">Degree Track</label>
                        <select
                            className="estimator-select"
                            id="progSelect"
                            value={program}
                            onChange={(e) => setProgram(e.target.value)}
                        >
                            <option value="btech">B.Tech Program (4 Years)</option>
                            <option value="mtech">M.Tech Program (2 Years)</option>
                            <option value="mbamca">MBA / MCA Program (2 Years)</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="yearSelect">Year of Study</label>
                        <select
                            className="estimator-select"
                            id="yearSelect"
                            value={year}
                            onChange={(e) => setYear(parseInt(e.target.value))}
                        >
                            <option value={1}>Year 1 (Initial Setup)</option>
                            <option value={2}>Year 2</option>
                            <option value={3}>Year 3</option>
                            <option value={4}>Year 4</option>
                        </select>
                    </div>

                    <label className="estimator-checkbox-group">
                        <input
                            type="checkbox"
                            className="estimator-checkbox"
                            checked={includeHostel}
                            onChange={(e) => setIncludeHostel(e.target.checked)}
                        />
                        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                            Include Campus Hostel & Dining Facilities
                        </span>
                    </label>
                </div>
            </div>

            <div
                className="glass-card"
                style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
                <div>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.35rem' }}>Calculated Breakdown</h3>
                    <div className="fees-breakdown-box">
                        <div className="breakdown-row">
                            <span>Tuition Fees (Annual):</span>
                            <span>{formatINR(tuition)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>Hostel & Boarding:</span>
                            <span>{formatINR(hostel)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>One-time Security Deposit:</span>
                            <span>{formatINR(deposit)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>Total Estimated Payment:</span>
                            <span style={{ color: 'var(--color-primary-light)' }}>{formatINR(total)}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="fee-meter-bar">
                        <div className="fee-meter-fill" style={{ width: `${percentage}%` }}></div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', textAlign: 'center' }}>
                        * Estimates are based on official structures: B.Tech (3.5L total), M.Tech (1.69L total), MBA/MCA (97.4K total).
                    </p>
                </div>
            </div>
        </div>
    );
}
