import { ShieldCheck } from 'lucide-react';
import { PartnerCTA, RecoveryFooter, RecoveryHeader } from './SiteChrome.jsx';

const policySections = [
    {
        title: '1. Overview',
        paragraphs: [
            'KVS Solutions ("we", "our", or "us") provides EMI recovery and device protection software enabling distributors, retailers, and partner lenders to secure financed devices.',
            'This Privacy Policy explains how we collect, use, store, and protect information when you visit https://kvssolutions.com or use the KVS Solution application and partner portals.',
        ],
    },
    {
        title: '2. Information We Collect',
        paragraphs: [
            'We collect only the information necessary to onboard distributors and retailers, bind financed devices to EMI schedules, and manage EMI recovery workflows:',
        ],
        bullets: [
            'Partner Account Information: Name, business or store name, phone number, email address, and onboarding details submitted by distributors and retailers.',
            'Device & EMI Records: Device identifiers (such as IMEI or serial references), EMI tenure, payment status, due dates, and lock/unlock event logs.',
            'Support & Inquiry Details: Messages and contact details provided through our contact forms, phone support, email, or WhatsApp helpdesk.',
        ],
    },
    {
        title: '3. How We Use Information',
        paragraphs: [
            'Information processed through KVS Solutions is used strictly to operate and improve our EMI recovery platform:',
        ],
        bullets: [
            'Allocating EMI locking keys across authorized distributor and retailer networks.',
            'Sending automated EMI due-date reminders and payment status updates.',
            'Enforcing automatic device locking on overdue EMIs and instant unlocking upon payment confirmation.',
            'Providing partner onboarding, customer support, fraud prevention, and compliance auditing.',
        ],
    },
    {
        title: '4. Device Control & Transparency',
        paragraphs: [
            'EMI device locking controls are activated at the time of financed purchase with customer consent as part of the installment agreement.',
            'KVS Solutions does not sell personal customer data to third parties. Device protection actions are limited to EMI compliance and security enforcement until the installment plan is completed.',
        ],
    },
    {
        title: '5. Data Sharing & Security',
        paragraphs: [
            'Relevant EMI status and activation records are shared only between the authorized distributor, selling retailer, and lending partner managing the financed device.',
            'We apply role-based access controls, encrypted transport, and secure system integrations to safeguard all operational and partner data against unauthorized access.',
        ],
    },
    {
        title: '6. Data Retention & Your Rights',
        paragraphs: [
            'We retain EMI and partner records only as long as required to fulfill installment lifecycle management, resolve disputes, or meet applicable legal and regulatory requirements.',
            'Distributors, retailers, and customers may request access, correction, or assistance regarding their records by contacting our support team.',
        ],
    },
    {
        title: '7. Contact Us',
        paragraphs: [
            'If you have questions about this Privacy Policy or how KVS Solutions handles data, please reach out to us:',
        ],
        bullets: [
            'Email: kvslocker81@gmail.com',
            'Phone: +91 97396 94929, +91 63612 78256',
            'Address: #417, Dinnur Main Road, Near Tree Park Metro Station and International Tech Park, Whitefield, Bengaluru, Karnataka - 560067',
        ],
    },
];

export default function PrivacyPolicy() {
    return (
        <>
            <RecoveryHeader />
            <main className="recovery-site">
                <section className="recovery-contact-hero">
                    <div className="recovery-hero-background" aria-hidden="true" />
                    <div className="recovery-container">
                        <span className="recovery-hero-eyebrow">
                            <ShieldCheck size={15} /> Legal &amp; Data Protection
                        </span>
                        <h1>
                            Privacy <em>Policy</em>
                        </h1>
                        <p>
                            How KVS Solutions collects, protects, and manages data across our distributor, retailer, and EMI recovery network.
                        </p>
                    </div>
                </section>

                <section className="recovery-section">
                    <div className="recovery-container recovery-policy-wrap">
                        <article className="recovery-policy-card">
                            <div className="recovery-policy-meta">
                                <span>KVS Solutions</span>
                                <span>Effective: 2026</span>
                            </div>

                            {policySections.map((section) => (
                                <section className="recovery-policy-section" key={section.title}>
                                    <h2>{section.title}</h2>
                                    {section.paragraphs.map((text) => (
                                        <p key={text}>{text}</p>
                                    ))}
                                    {section.bullets && (
                                        <ul>
                                            {section.bullets.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            ))}
                        </article>
                    </div>
                </section>

                <PartnerCTA />
            </main>
            <RecoveryFooter />
        </>
    );
}
