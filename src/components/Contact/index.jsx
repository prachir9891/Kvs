import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { RecoveryFooter, RecoveryHeader } from '../Recovery/SiteChrome.jsx';

const partnerTypes = ['Distributor', 'Retailer', 'Customer', 'Other'];

export default function Contact() {
    const [params] = useSearchParams();
    const requestedType = params.get('type');
    const [draftOpened, setDraftOpened] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const body = [
            'Hello KVS Solutions,',
            '',
            data.get('message'),
            '',
            'Name: ' + data.get('name'),
            'Business: ' + (data.get('business') || '—'),
            'Partner type: ' + data.get('type'),
            'Email: ' + data.get('email'),
            'Phone: ' + data.get('phone'),
        ].join('\n');
        const subject = 'Safe EMI Locker inquiry - ' + data.get('type');
        window.location.href = 'mailto:kvslocker39@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        setDraftOpened(true);
    }

    return (
        <>
            <RecoveryHeader />
            <main className="recovery-site">
                <section className="recovery-contact-hero">
                    <div className="recovery-hero-background" aria-hidden="true" />
                    <div className="recovery-container">
                        <span className="recovery-hero-eyebrow">Partner onboarding &amp; support</span>
                        <h1>Let’s grow your <em>EMI recovery network.</em></h1>
                        <p>Whether you’re a distributor, retailer or existing customer, we’re here to help.</p>
                    </div>
                </section>
                <section className="recovery-section recovery-contact-section">
                    <div className="recovery-container recovery-contact-grid">
                        <aside className="recovery-contact-details">
                            <span className="recovery-kicker">Connect with KVS</span>
                            <h2>Talk to our team.</h2>
                            <p>Get assistance with new partnerships, locking keys, app setup and EMI recovery.</p>
                            <div className="recovery-contact-methods">
                                <a href="tel:+919739694929"><span className="recovery-icon-box"><Phone size={22} /></span><span><strong>Call us</strong><small>+91 97396 94929</small></span><ArrowUpRight size={17} /></a>
                                <a href="https://wa.me/919739694929" target="_blank" rel="noopener noreferrer"><span className="recovery-icon-box"><MessageCircle size={22} /></span><span><strong>WhatsApp</strong><small>Chat with our partner team</small></span><ArrowUpRight size={17} /></a>
                                <a href="mailto:kvslocker39@gmail.com"><span className="recovery-icon-box"><Mail size={22} /></span><span><strong>Email us</strong><small>kvslocker39@gmail.com</small></span><ArrowUpRight size={17} /></a>
                                <div><span className="recovery-icon-box"><MapPin size={22} /></span><span><strong>Our office</strong><small>#417, Dinnur Main Road, near Tree Park Metro Station and International Tech Park, Whitefield, Bengaluru, Karnataka 560067</small></span></div>
                            </div>
                        </aside>
                        <div className="recovery-contact-form">
                            <h2>Partner inquiry</h2>
                            <p>Tell us about your business. We'll help you get started with Safe EMI Locker.</p>
                            <form onSubmit={handleSubmit}>
                                <div className="recovery-form-row">
                                    <label>Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
                                    <label>Business name<input name="business" autoComplete="organization" placeholder="Company or store" /></label>
                                </div>
                                <div className="recovery-form-row">
                                    <label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label>
                                    <label>Phone number<input type="tel" name="phone" autoComplete="tel" required placeholder="+91" /></label>
                                </div>
                                <label>I am a<select name="type" required defaultValue={partnerTypes.includes(requestedType) ? requestedType : ''}><option value="" disabled>Select your role</option>{partnerTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
                                <label>How can we help?<textarea name="message" rows="4" required placeholder="Tell us about your network or EMI recovery needs" /></label>
                                <button className="recovery-button recovery-button-dark" type="submit">Open email draft <Send size={17} /></button>
                                <p className="recovery-form-note" role="status">{draftOpened ? 'Your message is prepared. Send it from your email app to complete the inquiry.' : 'Your email app will open with your inquiry ready to send.'}</p>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
            <RecoveryFooter />
        </>
    );
}
