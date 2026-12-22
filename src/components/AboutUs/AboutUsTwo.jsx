import { RecoveryHeader, RecoveryFooter, PartnerCTA } from '../Recovery/SiteChrome.jsx';
import BackToTop from '../BackToTop.jsx';
import TestimonialHomeEight from '../HomeEight/TestimonialHomeEight.jsx';
import WorkPartHomeEight from '../HomeEight/WorkPartHomeEight.jsx';
import FunFactHomeThree from '../HomeThree/FunFactHomeThree.jsx';
import ServicesHomeThree from '../HomeThree/ServicesHomeThree.jsx';
import OurTeam from './OurTeam.jsx';

function AboutUsTwo() {
    return (
        <>
            <RecoveryHeader />
            <main className="recovery-inner recovery-about-page">
                <section className="recovery-site recovery-contact-hero">
                    <div className="recovery-hero-background" aria-hidden="true" />
                    <div className="recovery-container">
                        <h1>About Us</h1>
                    </div>
                </section>
                <ServicesHomeThree />
                <FunFactHomeThree />
                <WorkPartHomeEight />
                <OurTeam />
                <TestimonialHomeEight />
                <div className="recovery-site"><PartnerCTA /></div>
            </main>
            <RecoveryFooter />
            <BackToTop className="recovery-about-back-to-top" />
        </>
    );
}

export default AboutUsTwo;
