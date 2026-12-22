import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Headphones, KeyRound, LockKeyhole, Store, ArrowRight, CheckCircle2 } from 'lucide-react';
import thumbAuto from '../../assets/images/smart_emi_automation.png';
import thumbKeys from '../../assets/images/mykeys.png';
import thumbRetailer from '../../assets/images/rajesh.png';
import thumbSupport from '../../assets/images/support.png';

const FEATURE_TABS = [
    {
        id: 'setting',
        label: 'Auto Lock & Unlock',
        Icon: LockKeyhole,
        eyebrow: 'Smart EMI Automation',
        title: 'Seamless EMI Control Flow',
        description:
            'KVS Solutions ensures automatic device locking on missed EMIs and instant remote unlocking once the installment is completed—eliminating manual follow-ups.',
        highlights: [
            'Automated overdue lock triggers',
            'Instant unlock after payment sync',
            'Tamper-resistant device protection',
        ],
        image: thumbAuto,
        imageAlt: 'Smart EMI Automation Flow',
        ctaText: 'Learn More',
        ctaLink: '/about-us',
    },
    {
        id: 'report',
        label: 'Distributor Key Network',
        Icon: KeyRound,
        eyebrow: 'Scalable Key Wallet',
        title: 'Manage & Allocate Locking Keys at Scale',
        description:
            'Distributors issue, monitor, and replenish EMI locking keys across their entire retailer network from a single live key console.',
        highlights: [
            'Instant bulk key distribution to retailers',
            'Track available, activated, and expiring keys',
            'Complete audit visibility per territory',
        ],
        image: thumbKeys,
        imageAlt: 'KVS Locking Key Management',
        ctaText: 'For Distributors',
        ctaLink: '/for-distributors',
    },
    {
        id: 'notice',
        label: 'Retailer POS Dashboard',
        Icon: Store,
        eyebrow: 'Retailer Command Center',
        title: 'Activate Devices & Recover EMIs Faster',
        description:
            'Retailers onboard EMI customers in seconds, view daily activations and collected EMIs, and manage pending dues without disrupting store operations.',
        highlights: [
            'One-tap customer & device onboarding',
            'Live pending vs. collected EMI tracking',
            'Higher sales confidence on financed phones',
        ],
        image: thumbRetailer,
        imageAlt: 'Retailer Dashboard Preview',
        ctaText: 'For Retailers',
        ctaLink: '/for-retailers',
    },
    {
        id: 'app',
        label: '24/7 Partner Support',
        Icon: Headphones,
        eyebrow: 'Dedicated Recovery Helpdesk',
        title: 'Direct Support for Distributors & Retailers',
        description:
            'Built-in call support, WhatsApp helpdesk, and real-time ticket tracking keep your retail network moving smoothly with rapid resolution.',
        highlights: [
            'Dedicated WhatsApp & call helpdesk',
            'In-app ticket creation & live status',
            'Step-by-step onboarding & recovery guides',
        ],
        image: thumbSupport,
        imageAlt: 'Retailer Support Center Preview',
        ctaText: 'Contact Support',
        ctaLink: '/contact',
    },
];

function FeaturesHomeOne({ className }) {
    const [tab, setTab] = useState('setting');

    const activeFeature = FEATURE_TABS.find((item) => item.id === tab) || FEATURE_TABS[0];

    return (
        <section className={`appie-features-area pt-100 ${className || ''}`} id="features">
            <div className="container">
                <div className="row justify-content-center mb-4">
                    <div className="col-lg-8 text-center">
                        <div className="appie-section-title text-center">
                            <span className="kvs-section-eyebrow">Platform Capabilities</span>
                            <h3 className="appie-title">Built for Fast, Automated EMI Recovery</h3>
                            <p>
                                Every tool distributors and retailers need to activate keys, monitor repayments, and recover overdue EMIs effortlessly.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row align-items-center">
                    <div className="col-lg-4">
                        <div className="appie-features-tabs-btn">
                            <div
                                className="nav flex-column nav-pills"
                                id="v-pills-tab"
                                role="tablist"
                                aria-orientation="vertical"
                            >
                                {FEATURE_TABS.map(({ id, label, eyebrow, Icon }) => (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => setTab(id)}
                                        className={`nav-link kvs-feature-tab-btn ${tab === id ? 'active' : ''}`}
                                        role="tab"
                                        aria-selected={tab === id}
                                    >
                                        <span className="kvs-tab-icon">
                                            <Icon size={18} />
                                        </span>
                                        <span className="kvs-tab-text">
                                            <strong>{label}</strong>
                                            <small>{eyebrow}</small>
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="tab-content" id="v-pills-tabContent">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="appie-features-thumb text-center">
                                        <img
                                            src={activeFeature.image}
                                            alt={activeFeature.imageAlt}
                                            className="kvs-feature-preview-img"
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="appie-features-content">
                                        <span>{activeFeature.eyebrow}</span>
                                        <h3 className="title">{activeFeature.title}</h3>
                                        <p>{activeFeature.description}</p>
                                        <ul className="kvs-feature-list">
                                            {activeFeature.highlights.map((point) => (
                                                <li key={point}>
                                                    <CheckCircle2 size={16} />
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link className="main-btn" to={activeFeature.ctaLink}>
                                            <span>{activeFeature.ctaText}</span>
                                            <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FeaturesHomeOne;
