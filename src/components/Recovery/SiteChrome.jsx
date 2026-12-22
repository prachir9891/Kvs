import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import logo from '../../assets/images/kvs2.png';

const navigation = [
    { label: 'Home', to: '/' },
    { label: 'How it works', to: '/#how-it-works' },
    { label: 'Distributors', to: '/for-distributors' },
    { label: 'Retailers', to: '/for-retailers' },
    { label: 'About us', to: '/about-us' },
    { label: 'Resources', to: '/blogs' },
];

export function RecoveryHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const menuButton = useRef(null);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    function handleKeyDown(event) {
        if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
        }
    }

    return (
        <header className="recovery-header" onKeyDown={handleKeyDown}>
            <div className="recovery-container recovery-nav">
                <Link to="/" className="recovery-brand" aria-label="KVS Solutions home">
                    <img src={logo} alt="KVS Solutions" />
                </Link>
                <nav id="recovery-navigation" className={`recovery-navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
                    {navigation.map(({ label, to }) => (
                        <Link
                            key={to}
                            to={to}
                            className={location.pathname + location.hash === to || (to === '/' && location.pathname === '/home' && !location.hash) ? 'active' : undefined}
                            onClick={() => setMenuOpen(false)}
                        >
                            {label}
                        </Link>
                    ))}
                    <Link className="recovery-mobile-contact" to="/contact">Contact us <ArrowUpRight size={16} /></Link>
                </nav>
                <Link to="/contact" className="recovery-button recovery-button-dark recovery-nav-cta">Become a partner <ArrowUpRight size={17} /></Link>
                <button
                    ref={menuButton}
                    className="recovery-menu-button"
                    type="button"
                    aria-controls="recovery-navigation"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    );
}

export function RecoveryFooter() {
    return (
        <footer className="recovery-footer">
            <div className="recovery-container">
                <div className="recovery-footer-grid">
                    <div className="recovery-footer-about">
                        <Link to="/" className="recovery-brand"><img src={logo} alt="KVS Solutions" /></Link>
                        <p>KVS Solution connects distributors and retailers to help businesses protect financed devices and recover EMIs.</p>
                        <span className="recovery-footer-location">Based in Bengaluru, India</span>
                    </div>
                    <div>
                        <h3>Solutions</h3>
                        <Link to="/for-distributors">For distributors</Link>
                        <Link to="/for-retailers">For retailers</Link>
                        <Link to="/#how-it-works">How it works</Link>
                        <Link to="/#app">KVS Solution app</Link>
                    </div>
                    <div>
                        <h3>Company</h3>
                        <Link to="/about-us">About us</Link>
                        <Link to="/blogs">Blogs &amp; insights</Link>
                        <Link to="/faq">FAQs</Link>
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/contact">Contact us</Link>
                    </div>
                    <div>
                        <h3>Get in touch</h3>
                        <a href="mailto:kvslocker81@gmail.com"><Mail size={16} /> kvslocker81@gmail.com</a>
                        <a href="tel:+919739694929"><Phone size={16} /> +91 97396 94929</a>
                        <a href="tel:+916361278256"><Phone size={16} /> +91 63612 78256</a>
                        <p>#417, Dinnur Main Road, Whitefield, Bengaluru, Karnataka 560067</p>
                    </div>
                </div>
                <div className="recovery-footer-bottom">
                    <span>© {new Date().getFullYear()} KVS Solutions. All rights reserved.</span>
                    <a href="https://devolyt.com" target="_blank" rel="noopener noreferrer">Devolyt Technologies <ArrowUpRight size={14} /></a>
                </div>
            </div>
        </footer>
    );
}

export function PartnerCTA() {
    return (
        <section className="recovery-section recovery-cta-section">
            <div className="recovery-container">
                <div className="recovery-cta recovery-reveal">
                    <div className="recovery-cta-rings" aria-hidden="true"><i /><i /><i /></div>
                    <div>
                        <span className="recovery-kicker recovery-kicker-light">Join the KVS network</span>
                        <h2>Ready to simplify<br />your EMI recovery?</h2>
                        <p>Connect with our team to onboard your business and take the next step with KVS Solution.</p>
                    </div>
                    <div className="recovery-cta-actions">
                        <Link to="/contact" className="recovery-button recovery-button-highlight">Become a partner <ArrowRight size={19} /></Link>
                        <a href="tel:+919739694929" className="recovery-button recovery-button-outline"><Phone size={17} /> Talk to our team</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function useReveal(rootRef) {
    useEffect(() => {
        const elements = rootRef.current?.querySelectorAll('.recovery-reveal');
        if (!elements || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('recovery-revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [rootRef]);
}

export function moveTilt(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 9}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 11}deg`);
}

export function resetTilt(event) {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
}
