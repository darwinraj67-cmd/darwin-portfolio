/**
 * Centralized Portfolio Configuration & Content
 * ---------------------------------------------------------------------------
 * Edit the fields below to personalize your portfolio with your real details,
 * verified campaign metrics, work history, certifications, and contact links.
 * Placeholders marked with [Brackets] indicate fields awaiting your input.
 */

export const navItems = [
    { label: 'Home', to: 'home' },
    { label: 'About', to: 'about' },
    { label: 'Experience', to: 'experience' },
    { label: 'Projects', to: 'projects' },
    { label: 'Contact', to: 'contact' },
];

export const profileData = {
    name: 'Darwin Raj',
    brandName: 'Darwin Raj',
    brandSuffix: '.',
    brandLogo: 'images/logo.jpg',
    title: 'Digital Marketing Specialist',
    availabilityBadge: '✨ Happy New Year 2027 • Available for Full-Time Roles & Consulting',
    headline: 'Turning Digital Strategies Into Real Business Growth.',
    intro:
        'I help businesses build a powerful online presence through SEO, Google Ads, Meta Ads, and data-driven marketing strategies. Combining creativity with performance analytics to increase visibility, attract the right audience, and deliver measurable results.',
    profileImage: 'images/slider/1.jpg',
    profileImageAlt: 'Digital Marketing Specialist portrait',
    resumeUrl: '/resume/Darwin-Raj-Resume.pdf',
    resumeFileName: 'Darwin-Raj-Digital-Marketing-Resume.pdf',
    resumeLabel: 'Download CV',
    primaryCta: 'View Experience',
    secondaryCta: 'Contact Me',
    focusDisciplines: [
        'Paid Search & Social',
        'Technical & On-Page SEO',
        'GA4 & GTM Tracking',
    ],
};

export const aboutData = {
    eyebrow: 'About Me',
    heading: 'Transforming Ideas Into Digital Impact.',
    summary:
        'I am a passionate Digital Marketing Specialist focused on helping businesses build a strong online presence and achieve measurable growth.',
    secondaryParagraph:
        'I combine creativity, strategic thinking, and data-driven insights to create marketing campaigns that connect brands with the right audience. From improving search engine rankings through SEO to managing Google Ads and Meta Ads campaigns, I focus on delivering meaningful digital results.',
    aboutImage: 'images/about.jpg',
    pillars: [],
};

export const skillsData = {
    eyebrow: 'Core Capabilities',
    heading: 'Skills & Expertise',
    subheading:
        'A focused toolkit spanning organic search, paid acquisition, conversion tracking, and full-funnel marketing strategy.',
    items: [
        {
            id: 'seo',
            name: 'Search Engine Optimization (SEO)',
            category: 'Organic Growth',
            description:
                'Keyword research, on-page optimization, technical site audits, content structure, and search intent alignment.',
            iconType: 'search',
        },
        {
            id: 'google-ads',
            name: 'Google Ads',
            category: 'Paid Search',
            description:
                'Search, Display, and Performance campaign structure, keyword bidding, ad copy testing, and negative keyword hygiene.',
            iconType: 'target',
        },
        {
            id: 'meta-ads',
            name: 'Meta Ads',
            category: 'Paid Social',
            description:
                'Audience segmentation, creative testing, funnel-based campaign architecture, and pixel event optimization.',
            iconType: 'share',
        },
        {
            id: 'google-analytics',
            name: 'Google Analytics',
            category: 'Measurement',
            description:
                'Traffic attribution, user behavior analysis, conversion funnel reporting, and custom event evaluation.',
            iconType: 'chart',
        },
        {
            id: 'google-search-console',
            name: 'Google Search Console',
            category: 'Organic Growth',
            description:
                'Indexing diagnostics, search query performance monitoring, CTR optimization, and Core Web Vitals tracking.',
            iconType: 'globe',
        },
        {
            id: 'google-tag-manager',
            name: 'Google Tag Manager',
            category: 'Measurement',
            description:
                'Tag deployment, trigger configuration, data layer event tracking, and clean conversion validation.',
            iconType: 'code',
        },
        {
            id: 'digital-marketing-strategy',
            name: 'Digital Marketing Strategy',
            category: 'Strategy',
            description:
                'Channel mix planning, customer journey mapping, budget allocation, and KPI framework definition.',
            iconType: 'compass',
        },
        {
            id: 'performance-marketing',
            name: 'Performance Marketing',
            category: 'Paid Growth',
            description:
                'ROI-focused acquisition experiments, A/B testing, CPA/ROAS monitoring, and continuous funnel optimization.',
            iconType: 'trending',
        },
    ],
};

export const caseStudiesData = {
    eyebrow: 'Selected Work',
    heading: 'Marketing Case Studies',
    subheading:
        'Structured case study templates showcasing campaign strategy, execution, and measurement. Replace placeholders with your verified project specifics and outcomes.',
    categories: ['All', 'Paid Acquisition', 'SEO & Organic', 'Analytics & Tracking'],
    items: [
        {
            Id: '1',
            category: 'SEO & Organic',
            title: 'Organic Search Visibility & Technical SEO Roadmap',
            subTitle: 'SEO • Google Search Console',
            client: '[Client / Business Name — e.g., B2B SaaS or Local Brand]',
            timeframe: '[Duration / Year]',
            pImg: 'images/project/img-1.jpg',
            ps1img: 'images/project-single/img-1.jpg',
            psub1img1: 'images/project-single/p1.jpg',
            psub1img2: 'images/project-single/p2.jpg',
            overview:
                '[Editable Overview: Summarize the website’s initial search visibility, organic traffic challenges, and core opportunity areas identified during discovery.]',
            role:
                'Digital Marketing Specialist — Conducted technical SEO audit, mapped high-intent keyword clusters, optimized metadata/headings, and monitored indexing in Google Search Console.',
            tools: ['Search Engine Optimization (SEO)', 'Google Search Console', 'Google Analytics', 'Digital Marketing Strategy'],
            objectives: [
                'Identify and resolve technical crawl, indexing, and on-page structure gaps.',
                'Align priority landing pages with high-intent non-branded search queries.',
                'Establish organic performance benchmarks inside Google Search Console & Google Analytics.',
            ],
            results: [
                '[Placeholder: Add verified organic traffic, impressions, or ranking improvements]',
                '[Placeholder: Add verified click-through rate (CTR) or organic conversion outcome]',
            ],
            isPlaceholderNotice: true,
        },
        {
            Id: '2',
            category: 'Paid Acquisition',
            title: 'High-Intent Search & Lead Generation Campaign',
            subTitle: 'Google Ads • Performance Marketing',
            client: '[Client / Business Name — e.g., Service or E-commerce Brand]',
            timeframe: '[Duration / Year]',
            pImg: 'images/project/img-2.jpg',
            ps1img: 'images/project-single/img-2.jpg',
            psub1img1: 'images/project-single/p1.jpg',
            psub1img2: 'images/project-single/p2.jpg',
            overview:
                '[Editable Overview: Describe the business offer, target customer profile, and paid search acquisition goals for this campaign.]',
            role:
                'Performance Marketing Lead — Structured tightly themed ad groups, wrote responsive search ad copy, built negative keyword lists, and aligned landing page messaging.',
            tools: ['Google Ads', 'Performance Marketing', 'Google Tag Manager', 'Google Analytics'],
            objectives: [
                'Capture bottom-of-funnel search demand with tightly controlled keyword match types.',
                'Improve ad relevance and landing page alignment to optimize Quality Score and CPC.',
                'Track qualified form submissions and conversion events accurately via GTM.',
            ],
            results: [
                '[Placeholder: Add verified CPA, conversion rate, or qualified lead volume]',
                '[Placeholder: Add verified CTR, ROAS, or cost efficiency improvement]',
            ],
            isPlaceholderNotice: true,
        },
        {
            Id: '3',
            category: 'Paid Acquisition',
            title: 'Full-Funnel Paid Social Acquisition & Retargeting',
            subTitle: 'Meta Ads • Digital Marketing Strategy',
            client: '[Client / Business Name — e.g., D2C or Consumer Brand]',
            timeframe: '[Duration / Year]',
            pImg: 'images/project/img-3.jpg',
            ps1img: 'images/project-single/img-3.jpg',
            psub1img1: 'images/project-single/p1.jpg',
            psub1img2: 'images/project-single/p2.jpg',
            overview:
                '[Editable Overview: Outline the campaign funnel from prospecting creatives to warm retargeting audiences across Meta placements.]',
            role:
                'Paid Social Specialist — Designed audience testing matrix, coordinated creative hooks and ad variations, managed budget pacing, and analyzed funnel drop-off.',
            tools: ['Meta Ads', 'Digital Marketing Strategy', 'Performance Marketing', 'Google Analytics'],
            objectives: [
                'Test distinct creative angles and value propositions across prospecting ad sets.',
                'Build structured retargeting sequences for high-intent site visitors and engagers.',
                'Optimize ad spend toward primary conversion events based on performance data.',
            ],
            results: [
                '[Placeholder: Add verified ROAS, cost per acquisition, or engagement lift]',
                '[Placeholder: Add verified winning creative insights or conversion growth]',
            ],
            isPlaceholderNotice: true,
        },
        {
            Id: '4',
            category: 'Analytics & Tracking',
            title: 'GA4 & Google Tag Manager Conversion Tracking Architecture',
            subTitle: 'Google Analytics • Google Tag Manager',
            client: '[Client / Business Name — Editable Placeholder]',
            timeframe: '[Duration / Year]',
            pImg: 'images/project/img-4.jpg',
            ps1img: 'images/project-single/img-2.jpg',
            psub1img1: 'images/project-single/p1.jpg',
            psub1img2: 'images/project-single/p2.jpg',
            overview:
                '[Editable Overview: Detail the tracking gaps prior to implementation and how clean event measurement improved campaign attribution.]',
            role:
                'Marketing Analytics Specialist — Audited existing tags, implemented GTM triggers and data layer variables, validated GA4 key events, and linked Google Ads conversions.',
            tools: ['Google Tag Manager', 'Google Analytics', 'Google Ads', 'Google Search Console'],
            objectives: [
                'Eliminate duplicate or unverified conversion events across web forms and CTAs.',
                'Standardize UTM governance and channel attribution inside Google Analytics.',
                'Ensure accurate conversion feedback loops for Google Ads and Meta Ads.',
            ],
            results: [
                '[Placeholder: Add verified tracking accuracy or reporting efficiency outcome]',
                '[Placeholder: Add verified attribution insight that guided budget reallocation]',
            ],
            isPlaceholderNotice: true,
        },
    ],
};

export const credentialsData = {
    eyebrow: 'Background & Credentials',
    heading: 'Experience, Certifications & Education',
    subheading:
        'Practical digital marketing training, internship experience, certifications, and academic background.',
    experience: [
        {
            id: 'exp-1',
            period: '10.11.26 – 10.12.26',
            role: 'Digital Marketing Intern (3-Month Course & Internship)',
            organization: 'SLA Institute',
            location: 'Chennai',
            logo: 'images/work/1.png',
            highlights: [
                'Completed a 3-month Digital Marketing course combined with hands-on internship training from 10.11.26 to 10.12.26.',
                'Worked on SEO fundamentals, Google Ads, Meta Ads campaign setup, keyword research, and performance analytics.',
            ],
        },
    ],
    certifications: [
        {
            id: 'cert-1',
            title: 'Digital Marketing Course',
            issuer: 'SLA Institute',
            date: 'Completed',
            description: 'Completed Digital Marketing certification training at SLA Institute.',
            certificateImage: 'images/certificates/sla-certificate.png',
            credentialUrl: '',
        },
    ],
    education: [
        {
            id: 'edu-1',
            degree: 'B.Sc. Visual Communication (Vis.Com)',
            institution: 'St. Thomas College of Arts and Science',
            period: '2019 – 2022',
            details: 'Coursework in visual communication, media design, branding, and digital communications.',
        },
    ],
    brands: [
        {
            id: 'brand-arun-plastics',
            name: 'Arun Plastics — Sign Boards & Printing',
            logo: 'images/brands/arun-plastics.jpg',
            surface: 'dark',
        },
        {
            id: 'brand-bakers-table',
            name: "The Baker's Table",
            logo: 'images/brands/the-bakers-table.jpg',
            surface: 'light',
        },
        {
            id: 'brand-ottuner',
            name: 'OTTUNER',
            logo: 'images/brands/ottuner.png',
            surface: 'dark',
        },
    ],
};

export const projectsShowcaseData = {
    eyebrow: 'Selected Work',
    heading: 'Projects',
    subheading:
        'Hands-on Meta Ads, Google Ads, and Performance Analytics campaigns executed during my internship at SLA Institute.',
    categories: ['All', 'Meta Ads', 'Google Ads', 'Performance Analytics'],
    items: [
        {
            id: 'meta-1',
            category: 'Meta Ads',
            tag: 'Meta Ads • Instant Form',
            platform: 'Meta Ads Manager • Facebook & Instagram',
            title: 'SLA Institute — High-Intent Lead Form Creatives',
            image: 'images/meta-projects/meta-instant-form.jpg',
            description:
                'Configured and launched conversion-focused Instant Form creatives across Facebook and Instagram placements for SLA Institute programs (DM, CCNA, Gen AI & Prompt Engineering).',
        },
        {
            id: 'meta-2',
            category: 'Meta Ads',
            tag: 'Meta Ads • Setup & Creative',
            platform: 'Meta Ads Manager • @slainstitute_official',
            title: 'Leads Conversion Campaign — Video & Reel Ad Setup',
            image: 'images/meta-projects/meta-ad-setup.jpg',
            description:
                'Structured campaign, ad set, and creative levels under "Leads Conversion campaign 21/11/26" targeting interested digital marketing audiences.',
        },
        {
            id: 'meta-3',
            category: 'Meta Ads',
            tag: 'Meta Ads • Results',
            platform: 'Meta Ads Manager • 1 Dec – 15 Dec 2026',
            title: 'Live Lead Generation & Reach Performance Dashboard',
            image: 'images/meta-projects/meta-campaign-results.jpg',
            description:
                'Delivered 422 Form Leads (₹170.25 CPL) on Leads Conversion, 872 Form Leads (₹75.62 CPL) on Non-IT to IT, and 1,975 Instagram profile visits (₹1.69/visit).',
        },
        {
            id: 'gads-1',
            category: 'Google Ads',
            tag: 'Google Ads • Keywords',
            platform: 'Google Ads • Nov 18 – 30, 2026',
            title: 'Phrase-Match Search Keywords & Ad Group Mapping',
            image: 'images/google-ads-projects/google-ads-keywords.jpg',
            description:
                'Structured high-intent phrase-match keywords across Digital Marketing, Python, Cloud & AWS, Java, and Data Analytics ad groups.',
        },
        {
            id: 'gads-2',
            category: 'Google Ads',
            tag: 'Google Ads • Search & Video',
            platform: 'Google Ads • Responsive Search & Demand Gen',
            title: 'Responsive Search Ads & Demand Gen Ad Strength',
            image: 'images/google-ads-projects/google-ads-ads.jpg',
            description:
                'Built Responsive Search Ads (softlogicsys.in, slainstitute.com/digital/marketing) and Demand Gen video creatives with Good/Average ad strength.',
        },
        {
            id: 'gads-3',
            category: 'Google Ads',
            tag: 'Google Ads • Overview',
            platform: 'Google Ads • Nov 18 – 30, 2026',
            title: 'Account Performance: 2.87K Conversions at ₹13.27 Cost/Conv.',
            image: 'images/google-ads-projects/google-ads-overview.jpg',
            description:
                'Achieved 2.87K conversions at ₹5.73 Avg. CPC and ₹13.27 Cost per conversion across ₹38.1K total spend.',
        },
        {
            id: 'perf-1',
            category: 'Performance Analytics',
            tag: 'Performance Analytics',
            platform: 'Google Search Console • 6 Months (6/13/26 – 12/5/26)',
            title: 'Organic Search Performance: 20.7K Clicks & 2.1M Impressions',
            image: 'images/analytics-projects/gsc-performance.jpg',
            description:
                'Tracked 6-month organic search performance for slainstitute.com across 20.7K total clicks, 2.1M impressions, 1% average CTR, and 18.2 average position.',
        },
    ],
};

export const contactData = {
    eyebrow: 'Get In Touch',
    heading: "Let's Work Together",
    subheading:
        'Looking for a Digital Marketing Specialist to strengthen your acquisition, SEO, or analytics foundation? Send a message or connect directly.',
    email: 'darwinaura67@gmail.com',
    phone: '8825585334',
    location: 'K.K. Nagar, Chennai 78',
    serviceOptions: [
        'Digital Marketing Strategy',
        'Search Engine Optimization (SEO)',
        'Google Ads Management',
        'Meta Ads Campaigns',
        'Google Analytics & GTM Setup',
        'Full-Time / Freelance Opportunity',
    ],
    socials: [
        { name: 'LinkedIn', url: 'https://linkedin.com', iconClass: 'ti-linkedin' },
        { name: 'Instagram', url: 'https://www.instagram.com/darwinraj670?cnvx=MnV1YjZwdXplMjdv', iconClass: 'ti-instagram' },
        { name: 'WhatsApp', url: 'https://wa.me/918825585334', iconClass: 'fa fa-whatsapp' },
    ],
};
