import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BarChart3, Building2, Check, ClipboardCheck, KeyRound, LockKeyhole, Network, Smartphone, Store, Wallet } from 'lucide-react';
import networkImage from '../../assets/images/kvs-network-ecosystem.jpg';
import retailerImage from '../../assets/images/kvs-device-shield.jpg';
import { AppExperience } from './RecoveryExperience.jsx';
import { WorkflowSection } from './RecoveryHome.jsx';
import { PartnerCTA, RecoveryFooter, RecoveryHeader, moveTilt, resetTilt, useReveal } from './SiteChrome.jsx';
import FlipCard from './FlipCard.jsx';

const partnerContent = {
    distributor: {
        label: 'For distributors',
        heading: 'Build a stronger distributor network.',
        accent: 'Recover EMIs at scale.',
        description: 'Connect your retail partners to Safe EMI Locker. Allocate EMI locking keys, manage device activations and support easier payment recovery across your existing network.',
        cta: 'Become a distributor',
        image: networkImage,
        imageAlt: 'A distributor hub connecting multiple retail stores and customer devices',
        Icon: Building2,
        cards: [
            { Icon: KeyRound, title: 'Bulk key allocation', description: 'Procure locking keys from KVS and allocate them across your retail partners.' },
            { Icon: Network, title: 'Retailer network management', description: 'Onboard retailers, manage key quotas and track store-level activations.' },
            { Icon: LockKeyhole, title: 'Automated EMI recovery', description: 'Help retailers protect financed devices through EMI-based locking and payment-confirmed unlocking.' },
            { Icon: BarChart3, title: 'Network visibility', description: 'Monitor key balances, device activations and payment recovery across your network.' },
        ],
        steps: ['Get onboarded as a KVS distributor', 'Receive and allocate EMI locking keys', 'Activate and support your retailer network'],
        crossLink: '/for-retailers',
        crossLabel: 'See how retailers use Safe EMI Locker',
    },
    retailer: {
        label: 'For retailers',
        heading: 'Sell devices on EMI with confidence.',
        accent: 'Recover payments easily.',
        description: 'Get locking keys through your distributor, enroll devices at checkout and manage customer installments through the Safe EMI Locker app.',
        cta: 'Become a retailer',
        image: retailerImage,
        imageAlt: 'A smartphone with a protective shield and locking key',
        Icon: Store,
        cards: [
            { Icon: Wallet, title: 'Retailer key wallet', description: 'Receive and manage EMI locking keys allocated by your distributor.' },
            { Icon: Smartphone, title: 'Customer device activation', description: 'Enroll financed devices and associate the customer’s EMI schedule at checkout.' },
            { Icon: LockKeyhole, title: 'EMI lock and unlock control', description: 'Manage overdue locks and restore device access after payment confirmation.' },
            { Icon: ClipboardCheck, title: 'Customer EMI tracking', description: 'View active devices, pending payments and collected installments in one dashboard.' },
        ],
        steps: ['Connect with your distributor', 'Activate Safe EMI Locker on financed devices', 'Track EMI schedules and collections'],
        crossLink: '/for-distributors',
        crossLabel: 'Explore the distributor network',
    },
};

export default function PartnerPage({ role }) {
    const content = partnerContent[role];
    const mainRef = useRef(null);
    useReveal(mainRef);

    return (
        <>
            <RecoveryHeader />
            <main className="recovery-site" ref={mainRef}>
                <section className="recovery-partner-hero">
                    <div className="recovery-hero-background" aria-hidden="true" />
                    <div className="recovery-container recovery-partner-hero-grid">
                        <div className="recovery-hero-copy">
                            <span className="recovery-hero-eyebrow"><content.Icon size={16} /> {content.label}</span>
                            <h1>{content.heading}<br /><em>{content.accent}</em></h1>
                            <p>{content.description}</p>
                            <Link to={`/contact?type=${role === 'distributor' ? 'Distributor' : 'Retailer'}`} className="recovery-button recovery-button-highlight">{content.cta} <ArrowUpRight size={19} /></Link>
                        </div>
                        <div className="recovery-partner-hero-visual" onPointerMove={moveTilt} onPointerLeave={resetTilt}>
                            <img src={content.image} alt={content.imageAlt} />
                            <div className="recovery-network-caption"><span className="recovery-icon-box"><content.Icon size={24} /></span><div><strong>Safe EMI Locker</strong><small>{content.label}</small></div></div>
                        </div>
                    </div>
                </section>
                <section className="recovery-section">
                    <div className="recovery-container">
                        <div className="recovery-section-heading recovery-reveal">
                            <span className="recovery-kicker">{content.label}</span>
                            <h2>Your business, connected.</h2>
                            <p>Tools to manage EMI device protection and payment recovery at every stage.</p>
                        </div>
                        <div className="recovery-steps-grid recovery-partner-feature-grid">
                            {content.cards.map(({ Icon, title, description }, index) => (
                                <FlipCard
                                    key={title}
                                    className="recovery-step"
                                    title={title}
                                    delay={index * 80}
                                    front={<><span className="recovery-step-icon"><Icon size={28} /></span><h3>{title}</h3></>}
                                    back={<><h3>{title}</h3><p>{description}</p></>}
                                />
                            ))}
                        </div>
                    </div>
                </section>
                <WorkflowSection />
                <section className="recovery-section recovery-onboarding">
                    <div className="recovery-container recovery-onboarding-grid">
                        <div className="recovery-reveal">
                            <span className="recovery-kicker">Partner onboarding</span>
                            <h2>Get started with KVS Solutions.</h2>
                            <p>Join the network and access the tools your business needs to manage EMI recovery.</p>
                            <Link to={content.crossLink} className="recovery-text-link">{content.crossLabel} <ArrowRight size={17} /></Link>
                        </div>
                        <div className="recovery-onboarding-steps recovery-reveal">
                            {content.steps.map((step, index) => <div key={step}><span>{index + 1}</span><strong>{step}</strong><Check size={21} /></div>)}
                            <Link to={`/contact?type=${role === 'distributor' ? 'Distributor' : 'Retailer'}`} className="recovery-button recovery-button-dark">{content.cta} <ArrowUpRight size={17} /></Link>
                        </div>
                    </div>
                </section>
                <AppExperience />
                <PartnerCTA />
            </main>
            <RecoveryFooter />
        </>
    );
}
