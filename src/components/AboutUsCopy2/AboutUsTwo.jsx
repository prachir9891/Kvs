import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, LockKeyhole, Smartphone, Wallet } from 'lucide-react';
import useToggle from '../../Hooks/useToggle.js';
import BackToTop from '../BackToTop.jsx';
import SignupHomeEight from '../HomeEight/SignupHomeEight.jsx';
import TestimonialHomeEight from '../HomeEight/TestimonialHomeEight.jsx';
import WorkPartHomeEight from '../HomeEight/WorkPartHomeEight.jsx';
import FooterHomeOne from '../HomeOne/FooterHomeOne.jsx';
import FunFactHomeThree from '../HomeThree/FunFactHomeThree.jsx';
import Drawer from '../Mobile/Drawer.jsx';
import HeaderNews from '../News/HeaderNews.jsx';
import HeroNews from '../News/HeroNews.jsx';

const RETAILER_CARDS = [
    {
        title: 'Retailer Key Wallet',
        description: 'Instant access to EMI locking keys allocated directly by your distributor.',
        to: '/for-distributors',
        label: 'Distributor Network',
        Icon: Wallet,
        variant: '',
    },
    {
        title: 'Customer Device Activation',
        description: 'Activate EMI locking on customer devices in seconds at the time of sale.',
        to: '/contact',
        label: 'Get Started',
        Icon: Smartphone,
        variant: 'item-2',
    },
    {
        title: 'Real-Time EMI Lock Control',
        description:
            'Automatic device locking on EMI default and instant unlocking after payment confirmation.',
        to: '/about-us',
        label: 'Learn More',
        Icon: LockKeyhole,
        variant: 'item-3',
    },
    {
        title: 'Customer EMI Tracking',
        description:
            'Track customer EMI status, device activity, and payment compliance in one place.',
        to: '/faq',
        label: 'Read FAQ',
        Icon: ClipboardCheck,
        variant: 'item-4',
    },
];

function AboutUsCopy2() {
    const [drawer, drawerAction] = useToggle(false);
    return (
        <>
            <Drawer drawer={drawer} action={drawerAction.toggle} />
            <HeaderNews action={drawerAction.toggle} />
            <HeroNews title="Empower Your Retail Business" />

            <section className="appie-service-area appie-service-3-area pt-50 pb-50" id="service">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <div className="appie-section-title text-center">
                                <span className="kvs-section-eyebrow">Retailer POS &amp; Recovery</span>
                                <h3 className="appie-title">What Safe EMI Locker Enables for Retailers</h3>
                                <p>
                                    Everything you need to leverage your distributor key network, sell EMI-financed devices securely, and recover payments with ease.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {RETAILER_CARDS.map(({ title, description, to, label, Icon, variant }) => (
                            <div className="col-lg-3 col-md-6" key={title}>
                                <div className={`appie-single-service appie-single-services-3 text-center ${variant} wow animated fadeInUp`}>
                                    <div className="icon">
                                        <Icon size={26} />
                                    </div>
                                    <h4 className="appie-title">{title}</h4>
                                    <p>{description}</p>
                                    <Link to={to}>
                                        {label} <i className="fal fa-arrow-right" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <FunFactHomeThree />
            <WorkPartHomeEight className="pt-100" />
            <TestimonialHomeEight />
            <SignupHomeEight />
            <FooterHomeOne className="appie-footer-about-area" />
            <BackToTop />
        </>
    );
}

export default AboutUsCopy2;
