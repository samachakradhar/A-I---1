import React, { useState } from 'react';
import { useSiteLanguage } from '../../context/LanguageContext';

export default function FeePlanner() {
    const [program, setProgram] = useState('btech');
    const [year, setYear] = useState(1);
    const [includeHostel, setIncludeHostel] = useState(false);
    const { t } = useSiteLanguage();

    const maxYears = program === 'btech' ? 4 : 2;
    const handleProgramChange = (e) => {
        const nextProg = e.target.value;
        setProgram(nextProg);
        const nextMax = nextProg === 'btech' ? 4 : 2;
        if (year > nextMax) setYear(nextMax);
    };

    let tuition = 0;
    let hostel = 0;
    let deposit = 0;

    if (program === 'btech') {
        tuition = 52000; // B.Tech: ~₹43,000 - ₹52,000/yr (APHERMC approved)
    } else if (program === 'mtech') {
        tuition = 50000; // M.Tech: ~₹50,000/yr
    } else {
        tuition = 42000; // MBA/MCA: ~₹35,000 - ₹48,000/yr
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
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.35rem' }}>{t('fee_calc_title')}</h3>
                <div className="fee-estimator-card">
                    <div className="input-group">
                        <label className="input-label" htmlFor="progSelect">{t('fee_select_label')}</label>
                        <select
                            className="estimator-select"
                            id="progSelect"
                            value={program}
                            onChange={handleProgramChange}
                        >
                            <option value="btech">{t('fee_opt_btech')}</option>
                            <option value="mtech">{t('fee_opt_mtech')}</option>
                            <option value="mbamca">{t('fee_opt_mbamca')}</option>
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
                            {maxYears >= 3 && <option value={3}>Year 3</option>}
                            {maxYears >= 4 && <option value={4}>Year 4</option>}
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
                            {t('fee_hostel_check')}
                        </span>
                    </label>
                </div>
            </div>

            <div
                className="glass-card"
                style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
                <div>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.35rem' }}>{t('fee_calc_title')}</h3>
                    <div className="fees-breakdown-box">
                        <div className="breakdown-row">
                            <span>{t('fee_row_tuition')}</span>
                            <span>{formatINR(tuition)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>{t('fee_row_hostel')}</span>
                            <span>{formatINR(hostel)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>Deposit:</span>
                            <span>{formatINR(deposit)}</span>
                        </div>
                        <div className="breakdown-row">
                            <span>{t('fee_row_total')}</span>
                            <span style={{ color: 'var(--color-primary-light)' }}>{formatINR(total)}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="fee-meter-bar">
                        <div className="fee-meter-fill" style={{ width: `${percentage}%` }}></div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', textAlign: 'center' }}>
                        * Estimates match official APHERMC/QIS ranges (eligible AP students qualify for JVD fee reimbursement).
                    </p>
                </div>
            </div>
        </div>
    );
}
