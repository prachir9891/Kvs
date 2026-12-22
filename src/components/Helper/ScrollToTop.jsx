import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop({ children }) {
    const location = useLocation();

    useEffect(() => {
        const section = location.hash && document.getElementById(location.hash.slice(1));
        if (section) {
            section.scrollIntoView({ block: 'start', behavior: 'instant' });
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    return children || null;
}
