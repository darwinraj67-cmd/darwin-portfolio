import React from 'react';
import Header from '../header/Header';

export default function Navbar() {
    const [scroll, setScroll] = React.useState(0);

    React.useEffect(() => {
        const handleScroll = () => setScroll(window.scrollY || document.documentElement.scrollTop);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return <Header isScrolled={scroll > 40} />;
}
