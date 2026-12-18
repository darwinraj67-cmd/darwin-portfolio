import React, { useState } from 'react';
import { metaProjectsData } from '../../data/portfolioData';
import ImagePreviewModal from '../ImagePreviewModal';

const MetaProjects = () => {
    const [activeProject, setActiveProject] = useState(null);

    return (
        <section className="dm-section dm-section--alt" id="projects">
            <div className="container">
                <div className="dm-section-header">
                    <span className="dm-eyebrow">{metaProjectsData.eyebrow}</span>
                    <h2>{metaProjectsData.heading}</h2>
                    <p>{metaProjectsData.subheading}</p>
                </div>

                <div className="dm-meta-projects-grid">
                    {metaProjectsData.items.map((item) => (
                        <article className="dm-meta-card" key={item.id}>
                            <button
                                type="button"
                                className="dm-meta-thumb"
                                onClick={() => setActiveProject(item)}
                                aria-label={`View full screenshot for ${item.title}`}
                            >
                                <img src={item.image} alt={item.title} />
                                <span className="dm-case-category">{item.tag}</span>
                                <span className="dm-cert-preview-badge">
                                    <i className="ti-fullscreen" aria-hidden="true" />
                                    <span>View Full Screenshot</span>
                                </span>
                            </button>

                            <div className="dm-meta-body">
                                <span className="dm-meta-platform">{item.platform}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                {item.highlights && item.highlights.length > 0 && (
                                    <ul className="dm-meta-highlights">
                                        {item.highlights.map((point, idx) => (
                                            <li key={idx}>{point}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <ImagePreviewModal
                open={Boolean(activeProject)}
                onClose={() => setActiveProject(null)}
                eyebrow={activeProject ? activeProject.tag : ''}
                title={activeProject ? activeProject.title : ''}
                imageSrc={activeProject ? activeProject.image : ''}
                imageAlt={activeProject ? activeProject.title : ''}
                caption={activeProject ? activeProject.description : ''}
                maxWidth="lg"
            />
        </section>
    );
};

export default MetaProjects;
