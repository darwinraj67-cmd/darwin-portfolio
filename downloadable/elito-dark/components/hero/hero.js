import React from 'react';
import { Link } from 'react-scroll';
import { profileData } from '../../data/portfolioData';

const Hero = () => {
    return (
        <section className="dm-hero" id="home">
            <div className="dm-hero-grid-bg" aria-hidden="true" />
            <div className="container position-relative">
                <div className="row align-items-center">
                    <div className="col-lg-7 col-12">
                        <div className="dm-hero-badge">
                            <span className="pulse-dot" aria-hidden="true" />
                            <span>{profileData.availabilityBadge}</span>
                        </div>

                        <div className="dm-hero-identity">
                            <span className="dm-hero-name">{profileData.name}</span>
                            <span className="dm-hero-sep" aria-hidden="true">•</span>
                            <span className="dm-hero-role">{profileData.title}</span>
                        </div>

                        <h1 className="dm-hero-headline">
                            <span className="gradient-text">{profileData.headline}</span>
                        </h1>

                        <p className="dm-hero-intro">{profileData.intro}</p>

                        <div className="dm-hero-cta">
                            <Link
                                className="dm-btn-primary"
                                to="experience"
                                spy={true}
                                smooth={true}
                                offset={-70}
                                duration={500}
                            >
                                <span>{profileData.primaryCta}</span>
                                <i className="ti-arrow-right" aria-hidden="true" />
                            </Link>
                            <Link
                                className="dm-btn-secondary"
                                to="contact"
                                spy={true}
                                smooth={true}
                                offset={-70}
                                duration={500}
                            >
                                <span>{profileData.secondaryCta}</span>
                            </Link>
                        </div>

                        <div className="dm-hero-disciplines" aria-label="Core focus areas">
                            {profileData.focusDisciplines.map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-5 col-12">
                        <div className="dm-hero-media">
                            <div className="dm-portrait-frame">
                                <div className="dm-portrait-inner">
                                    <img
                                        src={profileData.profileImage}
                                        alt={profileData.profileImageAlt}
                                    />
                                </div>
                                <div className="dm-portrait-caption">
                                    <div>
                                        <p className="caption-title">{profileData.name}</p>
                                        <p className="caption-sub">{profileData.title}</p>
                                    </div>
                                    <span className="caption-pill">Growth &amp; Analytics</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
