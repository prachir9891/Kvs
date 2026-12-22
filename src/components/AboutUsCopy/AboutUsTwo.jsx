import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, KeyRound, LockKeyhole, Users } from 'lucide-react';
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

const DISTRIBUTOR_CARDS = [
    {
        title: 'Bulk Key Allocation',
        description:
            'Procure and distribute EMI locking keys across your entire retailer network in seconds.',
        to: '/contact',
        label: 'Get Keys',
        Icon: KeyRound,
        variant: '',
    },
    {
        title: 'Retailer Network Control',
        description:
            'Onboard retail partners, assign key quotas, and track store-level activations effortlessly.',
        to: '/for-retailers',
        label: 'View Retailer Flow',
        Icon: Users,
        variant: 'item-2',
    },
    {
        title: 'Automated EMI Recovery',
        description:
            'Devices lock automatically on overdue EMIs and unlock immediately once payment is verified.',
        to: '/about-us',
        label: 'Learn More',
        Icon: LockKeyhole,
        variant: 'item-3',
    },
    {
        title: 'Territory Analytics',
        description:
            'Monitor key balances, active devices, and EMI recovery rates across every region in one place.',
        to: '/faq',
        label: 'Read FAQ',
        Icon: BarChart3,
        variant: 'item-4',
    },
];

function AboutUsCopy() {
    const [drawer, drawerAction] = useToggle(false);
    return (
        <>
            <Drawer drawer={drawer} action={drawerAction.toggle} />
            <HeaderNews action={drawerAction.toggle} />
            <HeroNews title="Scale Your Distributor Network" />

            <section className="appie-service-area appie-service-3-area pt-40 pb-40" id="service">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="appie-section-title text-center">
                                <span className="kvs-section-eyebrow">Distributor Network Console</span>
                                <h3 className="appie-title">What Safe EMI Locker Enables For Distributors</h3>
                                <p>
                                    Supply locking keys across your retail network, monitor territory activations in real time, and automate EMI recovery to protect capital and scale faster.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {DISTRIBUTOR_CARDS.map(({ title, description, to, label, Icon, variant }) => (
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

export default AboutUsCopy;
