import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, BellRing, Building2, Check, ChevronRight, KeyRound, LockKeyhole, Network, ShieldCheck, Smartphone, Store, Wallet, ChartNoAxesCombined, CircleCheck, Users } from 'lucide-react';
import CountUp from 'react-countup';
import networkImage from '../../assets/images/kvs-network-ecosystem.jpg';
import shieldImage from '../../assets/images/kvs-device-shield.jpg';
import { PartnerCTA, RecoveryFooter, RecoveryHeader, moveTilt, resetTilt, useReveal } from './SiteChrome.jsx';
import { AppExperience, RecoveryExperience } from './RecoveryExperience.jsx';
import FlipCard from './FlipCard.jsx';

const networkMetrics = [
    { number: 100, suffix: 'K+', label: 'Devices protected' },
    { number: 108, suffix: '+', label: 'Partner lenders & distributors' },
    { number: 307, suffix: '+', label: 'Cities covered' },
    { number: 725, suffix: 'K+', label: 'Active EMI users' },
];

const networkRoles = [
    { Icon: ShieldCheck, label: 'KVS Solutions', detail: 'EMI Locker platform' },
    { Icon: Building2, label: 'Distributors', detail: 'Allocate locking keys' },
    { Icon: Store, label: 'Retailers', detail: 'Activate financed devices' },
    { Icon: Smartphone, label: 'Customers', detail: 'Repay scheduled EMIs' },
];

const recoverySteps = [
    { Icon: KeyRound, title: 'Allocate keys', description: 'Distributors supply EMI locking keys to their retail partners.' },
    { Icon: Smartphone, title: 'Activate at sale', description: 'Retailers enroll the device and set the customer’s EMI schedule.' },
    { Icon: BellRing, title: 'Track & recover', description: 'Track due installments, send reminders and lock devices on overdue EMIs.' },
    { Icon: CircleCheck, title: 'Unlock on payment', description: 'Confirm the installment and restore device access.' },
];

const partnerCards = [
    {
        role: 'For distributors', title: 'Scale your retailer network.', description: 'Supply locking keys to your retail partners and manage activations across your distribution network.', to: '/for-distributors', Icon: Building2, kind: 'distributor',
        points: ['Bulk locking key allocation', 'Retailer onboarding and key balances', 'Network-wide activation visibility'],
    },
    {
        role: 'For retailers', title: 'Sell on EMI. Recover with ease.', description: 'Use your distributor’s keys to protect device sales and manage customer installments with Safe EMI Locker.', to: '/for-retailers', Icon: Store, kind: 'retailer',
        points: ['Fast device activation at checkout', 'Customer EMI and overdue tracking', 'Automated lock and unlock workflow'],
    },
];

function NetworkMetrics() {
    return (
        <div className="recovery-metrics">
            <div className="recovery-container recovery-metrics-grid">
                {networkMetrics.map(({ number, suffix, label }) => (
                    <div key={label}>
                        <strong><CountUp end={number} duration={1.6} enableScrollSpy scrollSpyOnce />{suffix}</strong>
                        <span>{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function NetworkSection() {
    return (
        <section className="recovery-section recovery-network-section" id="network">
            <div className="recovery-container">
                <div className="recovery-network-grid">
                    <div className="recovery-network-copy recovery-reveal">
                        <span className="recovery-kicker">Our business model</span>
                        <h2>One platform.<br />An entire <em>recovery network.</em></h2>
                        <p>Distributors provide the reach. Retailers bring the customers. KVS Solutions connects both through Safe EMI Locker, making device-financed sales and EMI recovery easier to manage at scale.</p>
                        <div className="recovery-network-points">
                            <div><span className="recovery-icon-box"><Network size={21} /></span><div><strong>Connected key distribution</strong><p>Allocate and activate keys across the existing retail network.</p></div></div>
                            <div><span className="recovery-icon-box"><Wallet size={21} /></span><div><strong>Continuous EMI recovery</strong><p>Manage customer payment schedules and device access from the app.</p></div></div>
                        </div>
                        <Link to="/for-distributors" className="recovery-text-link">Explore the partner network <ArrowRight size={18} /></Link>
                    </div>
                    <div className="recovery-network-visual recovery-reveal" onPointerMove={moveTilt} onPointerLeave={resetTilt}>
                        <img src={networkImage} alt="3D model of the KVS platform connected to a distributor, retailers and protected customer phones" loading="lazy" />
                        <div className="recovery-network-caption">
                            <span className="recovery-icon-box"><Network size={21} /></span>
                            <div><strong>Distributor &amp; retailer ecosystem</strong><small>One connected recovery workflow</small></div>
                            <span className="recovery-live-dot" />
                        </div>
                    </div>
                </div>
                <div className="recovery-network-flow recovery-reveal" aria-label="KVS business model">
                    {networkRoles.map(({ Icon, label, detail }, index) => (
                        <div className="recovery-network-flow-item" key={label}>
                            <div className="recovery-network-node">
                                <span className="recovery-icon-box"><Icon size={24} /></span>
                                <div><strong>{label}</strong><small>{detail}</small></div>
                            </div>
                            {index < networkRoles.length - 1 && <span className="recovery-network-connector" aria-hidden="true"><i /><ChevronRight size={17} /></span>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function WorkflowSection() {
    return (
        <section className="recovery-section recovery-workflow" id="how-it-works">
            <div className="recovery-container">
                <div className="recovery-section-heading recovery-reveal">
                    <span className="recovery-kicker">How Safe EMI Locker works</span>
                    <h2>From device sale<br className="recovery-mobile-break" /> to EMI recovery.</h2>
                    <p>A simple connected workflow for distributors, retail partners and financed devices.</p>
                </div>
                <div className="recovery-steps-grid">
                    {recoverySteps.map(({ Icon, title, description }, index) => (
                        <FlipCard
                            key={title}
                            className="recovery-step"
                            title={title}
                            delay={index * 80}
                            front={<>
                                <div className="recovery-step-top">
                                    <span className="recovery-step-icon"><Icon size={28} strokeWidth={1.8} /></span>
                                    <span className="recovery-step-number">0{index + 1}</span>
                                </div>
                                <h3>{title}</h3>
                            </>}
                            back={<><h3>{title}</h3><p>{description}</p></>}
                            accessory={index !== recoverySteps.length - 1 && <div className="recovery-step-arrow" aria-hidden="true"><ArrowRight size={16} /></div>}
                        />
                    ))}
                </div>
                <div className="recovery-workflow-note recovery-reveal"><ShieldCheck size={20} /><span>Device protection and repayment tracking through every stage of the EMI lifecycle.</span></div>
            </div>
        </section>
    );
}

function PartnerCards() {
    return (
        <section className="recovery-section recovery-partners" id="partners">
            <div className="recovery-container">
                <div className="recovery-section-heading recovery-reveal">
                    <span className="recovery-kicker">Built for your business</span>
                    <h2>Powering both sides<br />of the retail network.</h2>
                </div>
                <div className="recovery-partner-cards">
                    {partnerCards.map(({ role, title, description, to, Icon, kind, points }, index) => (
                        <FlipCard
                            key={role}
                            className={`recovery-partner-card recovery-partner-card-${kind}`}
                            title={role}
                            delay={index * 100}
                            front={<>
                                <div className="recovery-partner-card-top">
                                    <span className="recovery-icon-box"><Icon size={25} /></span>
                                    <span className="recovery-partner-label">{role}</span>
                                </div>
                                <div className="recovery-partner-decoration" aria-hidden="true"><Icon size={144} strokeWidth={0.9} /></div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </>}
                            back={<>
                                <div className="recovery-partner-card-top">
                                    <span className="recovery-icon-box"><Icon size={25} /></span>
                                    <span className="recovery-partner-label">{role}</span>
                                </div>
                                <h3>What you get</h3>
                                <ul>{points.map((point) => <li key={point}><Check size={17} /> {point}</li>)}</ul>
                            </>}
                            footer={<Link to={to} className="recovery-partner-link">Explore {kind} solutions <ArrowUpRight size={19} /></Link>}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProtectionSection() {
    return (
        <section className="recovery-section recovery-protection">
            <div className="recovery-container recovery-protection-grid">
                <div className="recovery-protection-visual recovery-reveal" onPointerMove={moveTilt} onPointerLeave={resetTilt}>
                    <img src={shieldImage} alt="Smartphone protected by a three-dimensional shield and locking key" loading="lazy" />
                    <div className="recovery-protection-label"><LockKeyhole size={19} /><span>EMI device protection</span></div>
                </div>
                <div className="recovery-reveal">
                    <span className="recovery-kicker">Smarter device financing</span>
                    <h2>Protect every sale.<br />Improve every collection.</h2>
                    <p>Safe EMI Locker brings device controls and payment tracking together so your team can spend more time growing the business.</p>
                    <div className="recovery-protection-features">
                        <div><span className="recovery-icon-box"><LockKeyhole size={22} /></span><div><h3>EMI-based device control</h3><p>Manage overdue device locks and restore access after payment confirmation.</p></div></div>
                        <div><span className="recovery-icon-box"><ChartNoAxesCombined size={22} /></span><div><h3>Collection visibility</h3><p>Track device activations, pending EMIs and collected installments in one place.</p></div></div>
                        <div><span className="recovery-icon-box"><Users size={22} /></span><div><h3>Connected partner support</h3><p>Stay in touch with your distributor and get assistance through the app.</p></div></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function RecoveryFAQ() {
    const items = [
        ['What is Safe EMI Locker?', 'Safe EMI Locker is KVS Solutions’ EMI recovery and device protection application. It helps distributors allocate locking keys and retailers manage financed devices, payment schedules and EMI-based device access.'],
        ['How do distributors and retailers work together?', 'Distributors procure locking keys from KVS Solutions and allocate them across their retailer network. Retailers use those keys to enroll financed devices and manage EMI recovery.'],
        ['How does the device lock and unlock process work?', 'An overdue installment can trigger device locking according to the EMI schedule. Once payment is confirmed, the retailer can restore device access through the recovery workflow.'],
        ['How can I become a KVS partner?', 'Contact our onboarding team with your business details. We can help you get set up as a distributor or retailer and access the Safe EMI Locker application.'],
    ];
    return (
        <section className="recovery-section recovery-faq">
            <div className="recovery-container recovery-faq-grid">
                <div className="recovery-reveal">
                    <span className="recovery-kicker">Questions?</span>
                    <h2>Good to know.</h2>
                    <p>Learn more about the KVS partner network and EMI recovery workflow.</p>
                    <Link to="/faq" className="recovery-text-link">View all FAQs <ArrowRight size={17} /></Link>
                </div>
                <div className="recovery-faq-list recovery-reveal">
                    {items.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}
                </div>
            </div>
        </section>
    );
}

export default function RecoveryHome() {
    const mainRef = useRef(null);
    useReveal(mainRef);
    return (
        <>
            <RecoveryHeader />
            <main className="recovery-site" ref={mainRef}>
                <section className="recovery-hero">
                    <div className="recovery-hero-background" aria-hidden="true" />
                    <div className="recovery-container recovery-hero-grid">
                        <div className="recovery-hero-copy">
                            <span className="recovery-hero-eyebrow"><span className="recovery-live-dot" /> Safe EMI Locker by KVS Solutions</span>
                            <h1>Effortless<br />EMI recovery.<br /><em>Connected growth.</em></h1>
                            <p>Empower your distributor and retailer network with smart EMI locking, device protection and seamless payment recovery.</p>
                            <div className="recovery-hero-actions">
                                <Link to="/contact" className="recovery-button recovery-button-highlight">Become a partner <ArrowUpRight size={19} /></Link>
                                <Link to="/#how-it-works" className="recovery-button recovery-button-outline">How it works <ArrowDown size={17} /></Link>
                            </div>
                            <div className="recovery-hero-benefits"><span><ShieldCheck size={17} /> Device protection</span><span><Network size={17} /> Retailer network</span><span><Wallet size={17} /> EMI recovery</span></div>
                        </div>
                        <RecoveryExperience />
                    </div>
                </section>
                <NetworkMetrics />
                <NetworkSection />
                <WorkflowSection />
                <PartnerCards />
                <ProtectionSection />
                <AppExperience />
                <RecoveryFAQ />
                <PartnerCTA />
            </main>
            <RecoveryFooter />
        </>
    );
}
