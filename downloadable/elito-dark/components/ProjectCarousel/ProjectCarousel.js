import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import ImagePreviewModal from '../ImagePreviewModal';

/**
 * Reusable single-box swipeable carousel showcase for campaign project screenshots.
 */
const ProjectCarousel = ({ id, sectionClassName = 'dm-section dm-section--alt', data }) => {
    const sliderRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [modalItem, setModalItem] = useState(null);

    const items = data.items || [];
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
        <section className={sectionClassName} id={id}>
            <div className="container">
                <div className="dm-section-header dm-section-header--center">
                    <span className="dm-eyebrow">{data.eyebrow}</span>
                    <h2>{data.heading}</h2>
                    <p>{data.subheading}</p>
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
                                    onClick={() => setModalItem(currentItem)}
                                    aria-label={`View full screenshot for ${currentItem.title}`}
                                >
                                    <i className="ti-fullscreen" aria-hidden="true" />
                                    <span>Zoom</span>
                                </button>
                                <button
                                    type="button"
                                    className="dm-meta-arrow-btn"
                                    onClick={() => sliderRef.current && sliderRef.current.slickPrev()}
                                    aria-label={`Previous ${data.heading} image`}
                                >
                                    <i className="ti-angle-left" aria-hidden="true" />
                                </button>
                                <button
                                    type="button"
                                    className="dm-meta-arrow-btn"
                                    onClick={() => sliderRef.current && sliderRef.current.slickNext()}
                                    aria-label={`Next ${data.heading} image`}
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

                            <div
                                className="dm-meta-dots"
                                role="tablist"
                                aria-label={`Select ${data.heading} screenshot`}
                            >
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
                open={Boolean(modalItem)}
                onClose={() => setModalItem(null)}
                eyebrow={modalItem ? modalItem.tag : ''}
                title={modalItem ? modalItem.title : ''}
                imageSrc={modalItem ? modalItem.image : ''}
                imageAlt={modalItem ? modalItem.title : ''}
                caption={modalItem ? modalItem.description : ''}
                maxWidth="lg"
            />
        </section>
    );
};

export default ProjectCarousel;
