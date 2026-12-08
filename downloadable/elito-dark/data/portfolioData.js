/**
 * Centralized Portfolio Configuration & Content
 * ---------------------------------------------------------------------------
 * Edit the fields below to personalize your portfolio with your real details,
 * verified campaign metrics, work history, certifications, and contact links.
 * Placeholders marked with [Brackets] indicate fields awaiting your input.
 */

export const profileData = {
    name: 'Darwin Raj',
    brandName: 'Darwin Raj',
    brandSuffix: '.',
    brandLogo: 'images/logo.jpg',
    title: 'Digital Marketing Specialist',
    availabilityBadge: 'Available for Full-Time Roles & Consulting',
    headline: 'Turning Digital Strategies Into Real Business Growth.',
    intro:
        'I help businesses build a powerful online presence through SEO, Google Ads, Meta Ads, and data-driven marketing strategies. Combining creativity with performance analytics to increase visibility, attract the right audience, and deliver measurable results.',
    profileImage: 'images/slider/1.jpg',
    profileImageAlt: 'Digital Marketing Specialist portrait',
    resumeUrl: 'images/cv.jpg',
    resumeLabel: 'Download CV',
    primaryCta: 'View My Projects',
    secondaryCta: 'Contact Me',
    focusDisciplines: [
        'Paid Search & Social',
        'Technical & On-Page SEO',
        'GA4 & GTM Tracking',
    ],
};

export const aboutData = {
    eyebrow: 'About Me',
    heading: 'Analytical Strategy Meets Creative Execution.',
    summary:
        'I am a Digital Marketing Specialist focused on connecting audience insights, creative messaging, and clean measurement to help businesses grow online. From structuring search and paid social campaigns to configuring reliable analytics tracking, I approach every channel with curiosity, clarity, and accountability.',
    secondaryParagraph:
        'Whether auditing search visibility, testing ad creative and landing page messaging, or mapping conversion events in Google Tag Manager and Google Analytics, my goal is simple: turn marketing data into clear, repeatable growth decisions.',
    aboutImage: 'images/about.jpg',
    pillars: [
        {
            id: 'analytics',
            title: 'Analytical Thinking',
            description:
                'Turning Google Analytics, Search Console, and campaign data into actionable audience and funnel insights.',
        },
        {
            id: 'creativity',
            title: 'Creative Positioning',
            description:
                'Crafting compelling ad angles, search messaging, and content structures tailored to user intent.',
        },
        {
            id: 'growth',
            title: 'Full-Funnel Focus',
            description:
                'Aligning acquisition channels, tracking accuracy, and conversion paths to support sustainable business growth.',
        },
    ],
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
        'Structured sections ready for your verified career timeline, internships, professional certifications, and academic background.',
    experience: [
        {
            id: 'exp-1',
            period: '[Start Date – End Date / Present]',
            role: '[Digital Marketing Role Title — e.g., Digital Marketing Specialist]',
            organization: '[Company or Agency Name]',
            location: '[City, Country or Remote]',
            logo: 'images/work/1.png',
            highlights: [
                '[Editable Responsibility: Describe campaigns managed across Google Ads, Meta Ads, or SEO.]',
                '[Editable Responsibility: Describe analytics, GTM tracking, or reporting contributions.]',
            ],
        },
        {
            id: 'exp-2',
            period: '[Start Date – End Date]',
            role: '[Internship or Previous Role — e.g., Digital Marketing Intern]',
            organization: '[Company or Organization Name]',
            location: '[City, Country or Remote]',
            logo: 'images/work/2.png',
            highlights: [
                '[Editable Responsibility: Outline keyword research, content optimization, or paid media support.]',
                '[Editable Responsibility: Outline collaboration with creative or growth teams.]',
            ],
        },
    ],
    certifications: [
        {
            id: 'cert-1',
            title: '[Certification Title — e.g., Google Ads Search / GA4 Certification]',
            issuer: '[Issuing Organization — e.g., Google Skillshop]',
            date: '[Year / Status — Editable]',
            credentialUrl: '',
        },
        {
            id: 'cert-2',
            title: '[Certification Title — e.g., Meta Certified Digital Marketing Associate]',
            issuer: '[Issuing Organization — e.g., Meta Blueprint / HubSpot / Coursera]',
            date: '[Year / Status — Editable]',
            credentialUrl: '',
        },
        {
            id: 'cert-3',
            title: '[Additional Certification or Coursework]',
            issuer: '[Issuing Organization]',
            date: '[Year / Status — Editable]',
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
        { name: 'Twitter / X', url: 'https://x.com', iconClass: 'ti-twitter-alt' },
        { name: 'Instagram', url: 'https://instagram.com', iconClass: 'ti-instagram' },
    ],
};
