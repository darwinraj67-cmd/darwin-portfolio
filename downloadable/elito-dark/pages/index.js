import React, { Fragment } from 'react';
import About from '../components/about/about';
import CommonHead from '../components/commonHead';
import ContactArea from '../components/ContactArea';
import ExprienceSec from '../components/Exprience/Exprience';
import Footer from '../components/footer/Footer';
import Hero from '../components/hero/hero';
import MetaProjects from '../components/MetaProjects/MetaProjects';
import Navbar from '../components/Navbar/Navbar';
import ProjectCarousel from '../components/ProjectCarousel/ProjectCarousel';
import Scrollbar from '../components/scrollbar/scrollbar';
import { googleAdsProjectsData } from '../data/portfolioData';

export default function Home() {
    return (
        <div id="scrool">
            <CommonHead />
            <Fragment>
                <div className="br-app">
                    <Navbar />
                    <main>
                        <Hero />
                        <About />
                        <ExprienceSec />
                        <MetaProjects />
                        <ProjectCarousel
                            id="google-ads-projects"
                            sectionClassName="dm-section"
                            data={googleAdsProjectsData}
                        />
                        <ContactArea />
                    </main>
                    <Footer />
                    <Scrollbar />
                </div>
            </Fragment>
        </div>
    );
}
