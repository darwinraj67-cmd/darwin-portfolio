import React, { Fragment } from 'react';
import About from '../components/about/about';
import CommonHead from '../components/commonHead';
import ContactArea from '../components/ContactArea';
import ExprienceSec from '../components/Exprience/Exprience';
import Footer from '../components/footer/Footer';
import Hero from '../components/hero/hero';
import MetaProjects from '../components/MetaProjects/MetaProjects';
import Navbar from '../components/Navbar/Navbar';
import Scrollbar from '../components/scrollbar/scrollbar';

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
                        <ContactArea />
                    </main>
                    <Footer />
                    <Scrollbar />
                </div>
            </Fragment>
        </div>
    );
}
