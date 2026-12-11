import React from 'react';
import { Link } from 'react-scroll';
import BrandMark from '../BrandMark';
import { contactData, navItems, profileData } from '../../data/portfolioData';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="dm-footer">
            <div className="container">
                <div className="dm-footer-top">
                    <div>
                        <div className="dm-brand" style={{ marginBottom: '8px' }}>
                            <BrandMark />
                            <span>
                                {profileData.brandName}
                                <span className="accent-dot">{profileData.brandSuffix}</span>
                            </span>
                        </div>
                        <p style={{ fontSize: '13.5px', color: '#94A3B8', marginBottom: 0 }}>
                            {profileData.title} — Search, Paid Media &amp; Analytics
                        </p>
                    </div>

                    <ul className="dm-footer-nav" aria-label="Footer navigation">
                        {navItems.map((item) => (
                            <li key={item.to}>
                                <Link to={item.to} spy={true} smooth={true} offset={-70} duration={500}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="dm-social-row">
                        {contactData.socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                            >
                                <i className={social.iconClass} aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="dm-footer-bottom">
                    <span>
                        &copy; {year} {profileData.name}. All rights reserved.
                    </span>
                    <span>Built with Next.js • Digital Marketing Portfolio</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
