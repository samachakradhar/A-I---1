import React from 'react';
import { useSiteLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { t } = useSiteLanguage();
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <a href="#home" className="logo-area">
                        <div className="logo-monogram">QI</div>
                        <span className="logo-text">{t('logo_title')}</span>
                    </a>
                    <p className="footer-desc">
                        {t('footer_desc')}
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">{t('footer_contact')}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {t('footer_addr1')}<br />
                        {t('footer_addr2')}
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">{t('chip_contact')}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        <strong>Phone:</strong> +91 92464 19542<br />
                        <strong>Email:</strong> principal@qiscet.edu.in
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">{t('stat_code_lbl')}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        <strong>AP EAMCET:</strong> QISE<br />
                        <strong>NIRF:</strong> 201-300
                    </p>
                </div>
            </div>

            <div className="container footer-bottom">
                <span>{t('footer_rights')}</span>
                <span>{t('footer_powered')} {t('footer_engine')} | Chakri</span>
            </div>
        </footer>
    );
}
