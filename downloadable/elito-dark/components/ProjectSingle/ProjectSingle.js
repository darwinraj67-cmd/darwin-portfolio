import React from 'react';
import { Dialog } from '@mui/material';
import { Link } from 'react-scroll';

const ProjectSingle = ({ open, onClose, project }) => {
    if (!project) {
        return null;
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            className="dm-case-modal"
            maxWidth="md"
            fullWidth
            aria-labelledby="case-study-dialog-title"
        >
            <div className="dm-modal-inner">
                <button
                    type="button"
                    className="dm-modal-close"
                    onClick={onClose}
                    aria-label="Close case study details"
                >
                    <i className="fa fa-close" aria-hidden="true" />
                </button>

                <div className="dm-section-header mb-4">
                    <span className="dm-eyebrow">{project.category}</span>
                    <h2 id="case-study-dialog-title">{project.title}</h2>
                </div>

                <div className="row g-4 align-items-start">
                    <div className="col-lg-7 col-12">
                        <div className="dm-modal-section mt-0">
                            <h4>Project Overview</h4>
                            <p style={{ color: '#94A3B8', lineHeight: 1.7 }}>{project.overview}</p>
                        </div>

                        <div className="dm-modal-section">
                            <h4>Role &amp; Responsibilities</h4>
                            <p style={{ color: '#94A3B8', lineHeight: 1.7 }}>{project.role}</p>
                        </div>
                    </div>

                    <div className="col-lg-5 col-12">
                        <div className="dm-modal-meta-box">
                            <ul>
                                <li>
                                    <strong>Client / Business</strong>
                                    <span>{project.client}</span>
                                </li>
                                <li>
                                    <strong>Discipline</strong>
                                    <span>{project.subTitle}</span>
                                </li>
                                <li>
                                    <strong>Timeframe</strong>
                                    <span>{project.timeframe}</span>
                                </li>
                                <li>
                                    <strong>Tools &amp; Platforms</strong>
                                    <span>{project.tools.join(' • ')}</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="dm-modal-hero-img">
                    <img src={project.ps1img || project.pImg} alt={project.title} />
                </div>

                <div className="row g-4">
                    <div className="col-md-6 col-12">
                        <div className="dm-modal-section mt-0">
                            <h4>Campaign Objectives</h4>
                            <ul className="dm-bullet-list">
                                {project.objectives.map((goal, idx) => (
                                    <li key={idx}>{goal}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-6 col-12">
                        <div className="dm-modal-section mt-0">
                            <h4>Results &amp; Achievements</h4>
                            <ul className="dm-bullet-list">
                                {project.results.map((result, idx) => (
                                    <li key={idx}>{result}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="row g-3 mt-3">
                    <div className="col-md-6 col-12">
                        <div className="dm-modal-hero-img my-0">
                            <img src={project.psub1img1} alt={`${project.title} preview 1`} />
                        </div>
                    </div>
                    <div className="col-md-6 col-12">
                        <div className="dm-modal-hero-img my-0">
                            <img src={project.psub1img2} alt={`${project.title} preview 2`} />
                        </div>
                    </div>
                </div>

                <div className="mt-4 pt-3 border-top border-secondary border-opacity-25 d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <span style={{ fontSize: '13.5px', color: '#94A3B8' }}>
                        Want to discuss a similar digital marketing initiative?
                    </span>
                    <Link
                        className="dm-btn-primary"
                        to="contact"
                        spy={true}
                        smooth={true}
                        offset={-70}
                        duration={500}
                        onClick={onClose}
                    >
                        <span>Let&apos;s Work Together</span>
                    </Link>
                </div>
            </div>
        </Dialog>
    );
};

export default ProjectSingle;
