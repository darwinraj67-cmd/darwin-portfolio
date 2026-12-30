import React, { Fragment } from 'react';
import About from '../components/about/about';
import CommonHead from '../components/commonHead';
import ContactArea from '../components/ContactArea';
import ExprienceSec from '../components/Exprience/Exprience';
import Footer from '../components/footer/Footer';
import Hero from '../components/hero/hero';
import Navbar from '../components/Navbar/Navbar';
import NewYearEffects from '../components/NewYearEffects/NewYearEffects';
import ProjectCarousel from '../components/ProjectCarousel/ProjectCarousel';
import Scrollbar from '../components/scrollbar/scrollbar';
import { projectsShowcaseData } from '../data/portfolioData';

export default function Home() {
    return (
        <div id="scrool">
            <CommonHead />
            <Fragment>
                <div className="br-app dm-ny-theme">
                    <NewYearEffects />
                    <Navbar />
                    <main>
                        <Hero />
                        <About />
                        <ExprienceSec />
                        <ProjectCarousel
                            id="projects"
                            sectionClassName="dm-section dm-section--alt"
                            data={projectsShowcaseData}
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
