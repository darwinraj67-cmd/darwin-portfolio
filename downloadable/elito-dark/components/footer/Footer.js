import React from 'react';
import { Link } from 'react-scroll';
import BrandMark from '../BrandMark';
import { contactData, profileData } from '../../data/portfolioData';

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
                        <li>
                            <Link to="home" spy={true} smooth={true} offset={-70} duration={500}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="about" spy={true} smooth={true} offset={-70} duration={500}>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="service" spy={true} smooth={true} offset={-70} duration={500}>
                                Skills
                            </Link>
                        </li>
                        <li>
                            <Link to="portfolio" spy={true} smooth={true} offset={-70} duration={500}>
                                Case Studies
                            </Link>
                        </li>
                        <li>
                            <Link to="experience" spy={true} smooth={true} offset={-70} duration={500}>
                                Experience
                            </Link>
                        </li>
                        <li>
                            <Link to="contact" spy={true} smooth={true} offset={-70} duration={500}>
                                Contact
                            </Link>
                        </li>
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
