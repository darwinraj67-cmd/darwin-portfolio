import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import { metaProjectsData } from '../../data/portfolioData';
import ImagePreviewModal from '../ImagePreviewModal';

const MetaProjects = () => {
    const sliderRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [modalProject, setModalProject] = useState(null);

    const items = metaProjectsData.items || [];
    const currentItem = items[activeIndex] || items[0];

    const sliderSettings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 420,
        slidesToShow: 1,
        slidesToScroll: 1,
        swipe: true,
        swipeToSlide: true,
        draggable: true,
        touchThreshold: 8,
        afterChange: (index) => setActiveIndex(index),
    };

    return (
        <section className="dm-section dm-section--alt" id="projects">
            <div className="container">
                <div className="dm-section-header dm-section-header--center">
                    <span className="dm-eyebrow">{metaProjectsData.eyebrow}</span>
                    <h2>{metaProjectsData.heading}</h2>
                    <p>{metaProjectsData.subheading}</p>
                </div>

                {currentItem && (
                    <div className="dm-meta-single-box">
                        <div className="dm-meta-box-top">
                            <div className="dm-meta-box-badges">
                                <span className="dm-meta-tag-pill">{currentItem.tag}</span>
                                <span className="dm-meta-counter">
                                    {activeIndex + 1} / {items.length}
                                </span>
                            </div>

                            <div className="dm-meta-box-actions">
                                <button
                                    type="button"
                                    className="dm-meta-zoom-btn"
                                    onClick={() => setModalProject(currentItem)}
                                    aria-label={`View full screenshot for ${currentItem.title}`}
                                >
                                    <i className="ti-fullscreen" aria-hidden="true" />
                                    <span>Zoom</span>
                                </button>
                                <button
                                    type="button"
                                    className="dm-meta-arrow-btn"
                                    onClick={() => sliderRef.current && sliderRef.current.slickPrev()}
                                    aria-label="Previous Meta project image"
                                >
                                    <i className="ti-angle-left" aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className="dm-meta-arrow-btn"
                                    onClick={() => sliderRef.current && sliderRef.current.slickNext()}
                                    aria-label="Next Meta project image"
                                >
                                    <i className="ti-angle-right" aria-hidden="true" />
                                </button>
                            </div>
                        </div>

                        <div className="dm-meta-slider-wrap">
                            <Slider ref={sliderRef} {...sliderSettings}>
                                {items.map((item) => (
                                    <div key={item.id}>
                                        <div className="dm-meta-slide-frame">
                                            <img src={item.image} alt={item.title} draggable={false} />
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>

                        <div className="dm-meta-box-footer">
                            <div className="dm-meta-box-info">
                                <span className="dm-meta-platform">{currentItem.platform}</span>
                                <h3>{currentItem.title}</h3>
                                <p>{currentItem.description}</p>
                            </div>

                            <div className="dm-meta-dots" role="tablist" aria-label="Select Meta project screenshot">
                                {items.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={idx === activeIndex}
                                        aria-label={`Show ${item.title}`}
                                        className={`dm-meta-dot ${idx === activeIndex ? 'active' : ''}`}
                                        onClick={() => sliderRef.current && sliderRef.current.slickGoTo(idx)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <ImagePreviewModal
                open={Boolean(modalProject)}
                onClose={() => setModalProject(null)}
                eyebrow={modalProject ? modalProject.tag : ''}
                title={modalProject ? modalProject.title : ''}
                imageSrc={modalProject ? modalProject.image : ''}
                imageAlt={modalProject ? modalProject.title : ''}
                caption={modalProject ? modalProject.description : ''}
                maxWidth="lg"
            />
        </section>
    );
};

export default MetaProjects;
