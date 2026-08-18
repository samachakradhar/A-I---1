import React from 'react';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <a href="#home" className="logo-area">
                        <div className="logo-monogram">QI</div>
                        <span className="logo-text">QISCET</span>
                    </a>
                    <p className="footer-desc">
                        Sri Nidamanuri Educational Society sponsored campus providing world-class infrastructure and engineering excellence.
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">Campus Location</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        Vengamukkapalem, Ongole,<br />
                        Prakasam District - 523272,<br />
                        Andhra Pradesh, India.
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">Direct Contact</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        <strong>Phone:</strong> +91 92464 19542<br />
                        <strong>Email:</strong> principal@qiscet.edu.in
                    </p>
                </div>

                <div>
                    <h4 className="footer-title">Institutional Codes</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        <strong>AP EAMCET Code:</strong> QISE<br />
                        <strong>Rank Band:</strong> 201-300 NIRF
                    </p>
                </div>
            </div>

            <div className="container footer-bottom">
                <span>&copy; {new Date().getFullYear()} QIS College of Engineering and Technology. All rights reserved.</span>
                <span>QIS Bot made by Chakri | React + Vite Architecture</span>
            </div>
        </footer>
    );
}
