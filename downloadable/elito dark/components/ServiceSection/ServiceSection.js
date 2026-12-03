import React from 'react';
import { skillsData } from '../../data/portfolioData';
import SkillIcon from '../SkillIcon/SkillIcon';

const ServiceSection = () => {
    return (
        <section className="dm-section" id="service">
            <div className="container">
                <div className="dm-section-header dm-section-header--center">
                    <span className="dm-eyebrow">{skillsData.eyebrow}</span>
                    <h2>{skillsData.heading}</h2>
                    <p>{skillsData.subheading}</p>
                </div>

                <div className="dm-skills-grid">
                    {skillsData.items.map((skill) => (
                        <article className="dm-skill-card" key={skill.id}>
                            <div className="dm-skill-top">
                                <div className="dm-skill-icon-box">
                                    <SkillIcon type={skill.iconType} />
                                </div>
                                <span className="dm-skill-tag">{skill.category}</span>
                            </div>
                            <h3>{skill.name}</h3>
                            <p>{skill.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;
