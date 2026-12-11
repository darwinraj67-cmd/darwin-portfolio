import React, { useState } from 'react';
import { Dialog } from '@mui/material';
import { credentialsData } from '../../data/portfolioData';

const ExprienceSec = () => {
    const [activeCertificate, setActiveCertificate] = useState(null);
    const brands = credentialsData.brands || [];
    const marqueeGroup = [...brands, ...brands, ...brands];
    return (
        <section className="dm-section" id="experience">
            <div className="container">
                <div className="dm-section-header">
                    <span className="dm-eyebrow">{credentialsData.eyebrow}</span>
                    <h2>{credentialsData.heading}</h2>
                    <p>{credentialsData.subheading}</p>
                </div>

                <div className="dm-credentials-grid">
                    <div className="dm-timeline-card">
                        <div className="dm-panel-title">
                            <h3>Work Experience &amp; Internships</h3>
                            <span>Career Timeline</span>
                        </div>

                        <div>
                            {credentialsData.experience.map((item) => (
                                <div className="dm-exp-item" key={item.id}>
                                    <span className="dm-exp-period">{item.period}</span>
                                    <h4>{item.role}</h4>
                                    <p className="dm-exp-org">
                                        {item.organization} — {item.location}
                                    </p>
                                    <ul>
                                        {item.highlights.map((bullet, idx) => (
                                            <li key={idx}>{bullet}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="dm-credential-panel">
                        <div className="dm-panel-title">
                            <h3>Certifications</h3>
                            <span>Verified Training</span>
                        </div>

                        <div className="dm-cert-list">
                            {credentialsData.certifications.map((cert) => (
                                <div className="dm-cert-item" key={cert.id}>
                                    <h4>{cert.title}</h4>
                                    <div className="dm-cert-meta">
                                        <span>{cert.issuer}</span>
                                        <span>{cert.date}</span>
                                    </div>
                                    {cert.description && (
                                        <p style={{ fontSize: '13px', color: '#94A3B8', marginTop: '8px', marginBottom: 0 }}>
                                            {cert.description}
                                        </p>
                                    )}
                                    {cert.certificateImage && (
                                        <button
                                            type="button"
                                            className="dm-cert-preview"
                                            onClick={() => setActiveCertificate(cert)}
                                            aria-label={`View ${cert.title} certificate`}
                                        >
                                            <img
                                                src={cert.certificateImage}
                                                alt={`${cert.title} — ${cert.issuer} certificate`}
                                            />
                                            <span className="dm-cert-preview-badge">
                                                <i className="ti-fullscreen" aria-hidden="true" />
                                                <span>View Certificate</span>
                                            </span>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="dm-panel-title">
                            <h3>Education</h3>
                            <span>Academic Background</span>
                        </div>

                        <div className="dm-cert-list mb-0">
                            {credentialsData.education.map((edu) => (
                                <div className="dm-cert-item" key={edu.id}>
                                    <h4>{edu.degree}</h4>
                                    <div className="dm-cert-meta mb-2">
                                        <span>{edu.institution}</span>
                                        <span>{edu.period}</span>
                                    </div>
                                    <p style={{ fontSize: '13px', color: '#94A3B8', marginBottom: 0 }}>
                                        {edu.details}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {brands.length > 0 && (
                    <div className="dm-brands-panel">
                        <div className="dm-panel-title">
                            <h3>Brands I&apos;ve Worked With</h3>
                            <span>Client Collaborations</span>
                        </div>

                        <div className="dm-brand-marquee" aria-label="Brands worked with">
                            <div className="dm-brand-marquee-track">
                                {[0, 1].map((loopIndex) => (
                                    <div
                                        className="dm-brand-marquee-group"
                                        key={loopIndex}
                                        aria-hidden={loopIndex === 1}
                                    >
                                        {marqueeGroup.map((brand, idx) => (
                                            <div
                                                key={`${loopIndex}-${brand.id}-${idx}`}
                                                className={`dm-brand-logo-card dm-brand-logo-card--${brand.surface || 'dark'}`}
                                                title={brand.name}
                                            >
                                                <img src={brand.logo} alt={brand.name} />
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <Dialog
                open={Boolean(activeCertificate)}
                onClose={() => setActiveCertificate(null)}
                className="dm-case-modal"
                maxWidth="md"
                fullWidth
                aria-labelledby="certificate-dialog-title"
            >
                {activeCertificate && (
                    <div className="dm-modal-inner">
                        <button
                            type="button"
                            className="dm-modal-close"
                            onClick={() => setActiveCertificate(null)}
                            aria-label="Close certificate preview"
                        >
                            <i className="fa fa-close" aria-hidden="true" />
                        </button>
                        <div className="dm-section-header mb-3">
                            <span className="dm-eyebrow">{activeCertificate.issuer}</span>
                            <h2 id="certificate-dialog-title" style={{ fontSize: '24px' }}>
                                {activeCertificate.title}
                            </h2>
                        </div>
                        <div className="dm-cert-modal-frame">
                            <img
                                src={activeCertificate.certificateImage}
                                alt={`${activeCertificate.title} — ${activeCertificate.issuer} certificate`}
                            />
                        </div>
                    </div>
                )}
            </Dialog>
        </section>
    );
};

export default ExprienceSec;
