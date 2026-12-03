import React, { useState } from 'react';
import { caseStudiesData } from '../../data/portfolioData';
import ProjectSingle from '../ProjectSingle/ProjectSingle';

const ProjectSection = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects =
        activeCategory === 'All'
            ? caseStudiesData.items
            : caseStudiesData.items.filter((item) => item.category === activeCategory);

    return (
        <section className="dm-section dm-section--alt" id="portfolio">
            <div className="container">
                <div className="dm-section-header">
                    <span className="dm-eyebrow">{caseStudiesData.eyebrow}</span>
                    <h2>{caseStudiesData.heading}</h2>
                    <p>{caseStudiesData.subheading}</p>
                </div>

                <div className="dm-filter-bar" role="tablist" aria-label="Filter case studies by discipline">
                    {caseStudiesData.categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === category}
                            className={`dm-filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="dm-case-grid">
                    {filteredProjects.map((project) => (
                        <article className="dm-case-card" key={project.Id}>
                            <div className="dm-case-thumb">
                                <img src={project.pImg} alt={project.title} />
                                <span className="dm-case-category">{project.category}</span>
                            </div>

                            <div className="dm-case-body">
                                <div className="dm-case-meta">
                                    <span>{project.client}</span>
                                    <span>{project.timeframe}</span>
                                </div>

                                <h3>{project.title}</h3>
                                <p className="dm-case-overview">{project.overview}</p>

                                <div className="dm-case-detail-block">
                                    <div className="detail-row">
                                        <strong>Role: </strong>
                                        {project.role}
                                    </div>
                                    <div className="detail-row">
                                        <strong>Primary Objective: </strong>
                                        {project.objectives[0]}
                                    </div>
                                    <div className="detail-row">
                                        <strong>Results: </strong>
                                        {project.results[0]}
                                    </div>
                                </div>

                                <div className="dm-tool-chips" aria-label="Tools and platforms used">
                                    {project.tools.map((tool) => (
                                        <span key={tool}>{tool}</span>
                                    ))}
                                </div>

                                <div className="dm-case-footer">
                                    <button
                                        type="button"
                                        className="dm-case-open-btn"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        <span>View Case Study Details</span>
                                        <i className="ti-arrow-right" aria-hidden="true" />
                                    </button>
                                    {project.isPlaceholderNotice && (
                                        <span className="dm-placeholder-pill">Editable Template</span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <ProjectSingle
                open={Boolean(selectedProject)}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
            />
        </section>
    );
};

export default ProjectSection;
