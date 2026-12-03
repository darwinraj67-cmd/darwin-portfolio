import { skillsData } from '../data/portfolioData';

const Services = skillsData.items.map((skill, index) => ({
    Id: String(index + 1),
    sImgS: 'images/service-single/dm/img-1.jpg',
    sTitle: skill.name,
    description: skill.description,
    category: skill.category,
    icon: 'flaticon-promotion',
    iconType: skill.iconType,
    ssImg1: 'images/service-single/dm/img-2.jpg',
    ssImg2: 'images/service-single/dm/img-3.jpg',
}));

export default Services;
