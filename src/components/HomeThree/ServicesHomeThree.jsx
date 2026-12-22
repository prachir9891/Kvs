import React from 'react';
import { Link } from 'react-router-dom';
import { LockKeyhole, Network, ShieldCheck, Store } from 'lucide-react';

const ABOUT_SERVICES = [
    {
        title: 'Distributor Network Scale',
        description:
            'Distributors distribute EMI locking keys seamlessly across hundreds of retail partners in real time.',
        to: '/for-distributors',
        Icon: Network,
        variant: '',
    },
    {
        title: 'Retailer POS Integration',
        description:
            'Retailers activate device protection in seconds at checkout without slowing down sales.',
        to: '/for-retailers',
        Icon: Store,
        variant: 'item-2',
    },
    {
        title: 'Automated Lock & Unlock',
        description:
            'Devices lock automatically on EMI default and unlock instantly once payment is completed.',
        to: '/faq',
        Icon: LockKeyhole,
        variant: 'item-3',
    },
    {
        title: 'Secure EMI Recovery',
        description:
            'Enterprise-grade enforcement prevents tampering and protects lender and retailer capital.',
        to: '/contact',
        Icon: ShieldCheck,
        variant: 'item-4',
    },
];

function ServicesHomeThree() {
    return (
        <section className="appie-service-area appie-service-3-area pt-50 pb-50" id="service">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="appie-section-title text-center">
                            <span className="kvs-section-eyebrow">EMI Recovery Ecosystem</span>
                            <h3 className="appie-title">What KVS Solutions Enables</h3>
                            <p>
                                Powerful tools connecting distributors, retailers, and lenders to control, secure, and recover EMI-financed devices effortlessly.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {ABOUT_SERVICES.map(({ title, description, to, Icon, variant }) => (
                        <div className="col-lg-3 col-md-6" key={title}>
                            <div className={`appie-single-service appie-single-services-3 text-center ${variant} wow animated fadeInUp`}>
                                <div className="icon">
                                    <Icon size={26} />
                                </div>
                                <h4 className="appie-title">{title}</h4>
                                <p>{description}</p>
                                <Link to={to}>
                                    Learn More <i className="fal fa-arrow-right" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesHomeThree;
