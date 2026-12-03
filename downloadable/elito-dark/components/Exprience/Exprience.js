import React from 'react';
import { credentialsData } from '../../data/portfolioData';

const ExprienceSec = () => {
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
            </div>
        </section>
    );
};

export default ExprienceSec;
