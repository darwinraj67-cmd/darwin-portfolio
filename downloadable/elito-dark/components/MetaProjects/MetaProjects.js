import React from 'react';
import { metaProjectsData } from '../../data/portfolioData';
import ProjectCarousel from '../ProjectCarousel/ProjectCarousel';

const MetaProjects = () => {
    return (
        <ProjectCarousel
            id="projects"
            sectionClassName="dm-section dm-section--alt"
            data={metaProjectsData}
        />
    );
};

export default MetaProjects;
