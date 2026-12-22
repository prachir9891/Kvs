import React from 'react';
import { Link } from 'react-router-dom';
import {
    Activity,
    ArrowRight,
    BellRing,
    LockKeyhole,
    Network,
    ShieldCheck,
    Smartphone,
} from 'lucide-react';

const WORKFLOW_CARDS = [
    {
        step: '01',
        tag: 'Distributor Network',
        title: 'Bulk Locking Key Allocation',
        description:
            'Distributors distribute verified EMI locking keys across their entire retailer network in seconds for seamless territory scale.',
        link: '/for-distributors',
        Icon: Network,
        variant: '',
    },
    {
        step: '02',
        tag: 'Retailer POS',
        title: 'Device-Level Control',
        description:
            'Retailers bind each financed smartphone to its EMI schedule at the point of sale with zero technical friction.',
        link: '/for-retailers',
        Icon: Smartphone,
        variant: 'item-2',
    },
    {
        step: '03',
        tag: 'Real-Time Sync',
        title: 'Real-Time EMI Monitoring',
        description:
            'Continuously tracks EMI payment status across retailers and lenders to instantly detect missed or delayed installments.',
        link: '/about-us',
        Icon: Activity,
        variant: 'item-3',
    },
    {
        step: '04',
        tag: 'Proactive Alerts',
        title: 'Smart Payment Alerts',
        description:
            'Automatically sends due-date reminders and payment notifications to customers before and after EMI due dates.',
        link: '/faq',
        Icon: BellRing,
        variant: 'item-4',
    },
    {
        step: '05',
        tag: 'EMI Recovery',
        title: 'Automatic Lock & Unlock',
        description:
            'Locks overdue devices automatically on EMI default and restores full device access the moment payment is confirmed.',
        link: '/for-retailers',
        Icon: LockKeyhole,
        variant: 'item-5',
    },
    {
        step: '06',
        tag: 'Tamper-Proof',
        title: 'Enterprise-Grade Security',
        description:
            'Prevents unauthorized resets, SIM swaps, or device misuse—protecting retailer and lender capital end to end.',
        link: '/about-us',
        Icon: ShieldCheck,
        variant: 'item-6',
    },
];

function ServicesHomeTwo({ className }) {
    return (
        <section className={`appie-services-2-area pb-100 ${className || ''}`} id="service">
            <div className="container">
                <div className="row align-items-end">
                    <div className="col-lg-7 col-md-8">
                        <div className="appie-section-title">
                            <span className="kvs-section-eyebrow">Retailer &amp; Distributor Ecosystem</span>
                            <h3 className="appie-title">How KVS Solutions Work</h3>
                            <p>
                                KVS Solutions follows a simple and secure network-powered process to protect financed devices and accelerate EMI recovery.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-5 col-md-4">
                        <div className="appie-section-title text-right">
                            <Link className="main-btn" to="/about-us">
                                View all Features <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {WORKFLOW_CARDS.map(({ step, tag, title, description, link, Icon, variant }) => (
                        <div className="col-lg-4 col-md-6" key={step}>
                            <div className={`appie-single-service-2 ${variant} mt-30 wow animated fadeInUp`}>
                                <div className="kvs-service-top">
                                    <div className="icon">
                                        <i>
                                            <Icon size={22} />
                                        </i>
                                    </div>
                                    <div className="kvs-service-meta">
                                        <span className="kvs-step-pill">Step {step}</span>
                                        <span className="kvs-role-pill">{tag}</span>
                                    </div>
                                </div>
                                <h4 className="title">{title}</h4>
                                <p>{description}</p>
                                <Link to={link}>
                                    Learn More <ArrowRight size={15} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesHomeTwo;
