import React from 'react';
import { aboutData } from '../../data/portfolioData';

const About = () => {
    return (
        <section className="dm-section dm-section--alt" id="about">
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-5 col-12">
                        <div className="dm-about-card">
                            <img
                                src={aboutData.aboutImage}
                                alt="Digital marketing strategy workspace"
                            />
                        </div>
                    </div>
                    <div className="col-lg-7 col-12">
                        <div className="dm-about-copy">
                            <div className="dm-section-header mb-4">
                                <span className="dm-eyebrow">{aboutData.eyebrow}</span>
                            </div>
                            <h2>{aboutData.heading}</h2>
                            <p>{aboutData.summary}</p>
                            <p>{aboutData.secondaryParagraph}</p>

                            {aboutData.pillars && aboutData.pillars.length > 0 && (
                                <div className="dm-pillar-grid">
                                    {aboutData.pillars.map((pillar) => (
                                        <div className="dm-pillar-item" key={pillar.id}>
                                            <h4>{pillar.title}</h4>
                                            <p>{pillar.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
