import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { profileData } from '../../data/portfolioData';

const defaultNavItems = [
    { label: 'Home', to: 'home' },
    { label: 'About', to: 'about' },
    { label: 'Skills', to: 'service' },
    { label: 'Case Studies', to: 'portfolio' },
    { label: 'Experience', to: 'experience' },
    { label: 'Contact', to: 'contact' },
];

const MobileMenu = ({ navItems = defaultNavItems }) => {
    const [menuActive, setMenuState] = useState(false);

    const closeMenu = () => setMenuState(false);

    return (
        <div>
            <div className={`mobileMenu ${menuActive ? 'show' : ''}`}>
                <div className="menu-close">
                    <button
                        type="button"
                        className="clox"
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                        style={{ background: 'transparent', border: 'none' }}
                    >
                        <i className="ti-close" aria-hidden="true" />
                    </button>
                </div>

                <ul className="responsivemenu">
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <Link
                                activeClass="active"
                                to={item.to}
                                spy={true}
                                smooth={true}
                                offset={-70}
                                duration={500}
                                onClick={closeMenu}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li className="mt-3 px-3">
                        <a
                            className="dm-btn-primary w-100"
                            download="Digital-Marketing-Resume"
                            href={profileData.resumeUrl}
                            onClick={closeMenu}
                        >
                            {profileData.resumeLabel}
                        </a>
                    </li>
                </ul>
            </div>

            <div className="showmenu">
                <button
                    type="button"
                    className="navbar-toggler open-btn"
                    onClick={() => setMenuState(!menuActive)}
                    aria-label="Open navigation menu"
                    aria-expanded={menuActive}
                >
                    <span className="icon-bar first-angle" />
                    <span className="icon-bar middle-angle" />
                    <span className="icon-bar last-angle" />
                </button>
            </div>
        </div>
    );
};

export default MobileMenu;
