import React from "react";
import Slider from "react-slick";
import { Link } from 'react-scroll'

const settings = {
    dots: false,
    arrows: true,
    speed: 1200,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2500,
    fade: true
};

const Hero2 = () => {
    return (
        <section className="wpo-hero-slider hero-style-2">
            <div className="hero-container">
                <div className="hero-wrapper">
                    <Slider {...settings}>
                        <div className="hero-slide">
                            <div className="slide-inner slide-bg-image" style={{ backgroundImage: `url(${'images/slider/slide-1.jpg'})` }}>
                                <div className="container">
                                    <div className="slide-content">
                                        <div data-swiper-parallax="300" className="slide-title">
                                            <h2><span>مرحبًا,</span>
                                                انا رونالد.</h2>
                                        </div>
                                        <div data-swiper-parallax="300" className="slide-sub-title">
                                            <h5>مصمم UI / UX</h5>
                                        </div>
                                        <div data-swiper-parallax="400" className="slide-text">
                                            <p>يجب أن يشرح لك كيف كل هذه الفكرة الخاطئة تندد بألم اللذة
                                                النظام وشرح أكتوا.</p>
                                        </div>
                                        <div className="clearfix"></div>
                                        <div className="slide-btn"><Link className="theme-btn" to="contact" spy={true} smooth={true} duration={500}>وظفني</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="hero-slide">
                            <div className="slide-inner slide-bg-image" style={{ backgroundImage: `url(${'images/slider/slide-2.jpg'})` }}>
                                <div className="container">
                                    <div className="slide-content">
                                        <div data-swiper-parallax="300" className="slide-title">
                                            <h2><span>مرحبًا,</span>
                                                انا رونالد.</h2>
                                        </div>
                                        <div data-swiper-parallax="300" className="slide-sub-title">
                                            <h5>مصمم UI / UX</h5>
                                        </div>
                                        <div data-swiper-parallax="400" className="slide-text">
                                            <p>يجب أن يشرح لك كيف كل هذه الفكرة الخاطئة تندد بألم اللذة
                                                النظام وشرح أكتوا.</p>
                                        </div>
                                        <div className="clearfix"></div>
                                        <div className="slide-btn"><Link className="theme-btn" to="contact" spy={true} smooth={true} duration={500}>وظفني</Link></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Slider>
                </div>
            </div>
        </section>
    )
}

export default Hero2;