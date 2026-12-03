import React from 'react';
import { Link } from 'react-scroll';
import MobileMenu from '../MobileMenu/MobileMenu';
import { profileData } from '../../data/portfolioData';

const navItems = [
    { label: 'Home', to: 'home' },
    { label: 'About', to: 'about' },
    { label: 'Skills', to: 'service' },
    { label: 'Case Studies', to: 'portfolio' },
    { label: 'Experience', to: 'experience' },
    { label: 'Contact', to: 'contact' },
];

const Header = ({ isScrolled }) => {
    const initials = profileData.brandName
        ? profileData.brandName.slice(0, 2).toUpperCase()
        : 'DM';

    return (
        <header id="header" className={`dm-header ${isScrolled ? 'is-scrolled' : ''}`}>
            <div className="container">
                <div className="dm-nav-inner">
                    <div className="d-flex align-items-center gap-3">
                        <div className="d-lg-none">
                            <MobileMenu navItems={navItems} />
                        </div>
                        <Link
                            to="home"
                            spy={true}
                            smooth={true}
                            duration={500}
                            className="dm-brand"
                        >
                            <span className="dm-brand-mark" aria-hidden="true">
                                {initials}
                            </span>
                            <span>
                                {profileData.brandName}
                                <span className="accent-dot">{profileData.brandSuffix}</span>
                            </span>
                        </Link>
                    </div>

                    <ul className="dm-nav-links" aria-label="Primary navigation">
                        {navItems.map((item) => (
                            <li key={item.to}>
                                <Link
                                    activeClass="active"
                                    to={item.to}
                                    spy={true}
                                    smooth={true}
                                    offset={-70}
                                    duration={500}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="dm-nav-actions">
                        <a
                            className="dm-resume-btn"
                            download="Digital-Marketing-Resume"
                            href={profileData.resumeUrl}
                        >
                            <i className="ti-download" aria-hidden="true" />
                            <span>{profileData.resumeLabel}</span>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
