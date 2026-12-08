import React from 'react';
import Head from 'next/head';
import { profileData } from '../../data/portfolioData';

const CommonHead = () => {
    const pageTitle = `${profileData.name} | ${profileData.title}`;

    return (
        <Head>
            <meta charSet="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>{pageTitle}</title>
            <meta
                name="description"
                content={`${profileData.title} — ${profileData.headline}`}
            />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
                href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
                rel="stylesheet"
            />
            <link rel="icon" type="image/jpeg" href="/images/logo.jpg" />
        </Head>
    );
};

export default CommonHead;
