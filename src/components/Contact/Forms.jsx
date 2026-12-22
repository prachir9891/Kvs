import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

function Forms() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <>
            <section className="contact-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="contact--info-area">
                                <h3>Get in touch</h3>
                                <p>Looking to join our distributor or retailer EMI recovery network? Reach out to our team.</p>
                                <div className="single-info">
                                    <h5>Headquaters</h5>
                                    <p>
                                        <i className="fal fa-home"></i>
                                        #417, Dinnur Main Road, <br />
                                        Near Tree Park Metro station and International Tech Park Whitefield, Bangalore
                                        <br /> Karnataka - 560067
                                    </p>
                                </div>
                                <div className="single-info">
                                    <h5>Phone</h5>
                                    <p>
                                        <i className="fal fa-phone"></i>
                                        +91 9739694929
                                        <br />
                                        +91 6361278256
                                    </p>
                                </div>
                                <div className="single-info">
                                    <h5>Support</h5>
                                    <p>
                                        <i className="fal fa-envelope"></i>
                                        kvslocker81@gmail.com
                                    </p>
                                </div>
                                <div className="ab-social">
                                    <h5>Follow Us</h5>
                                    <a className="fac" href="#facebook" onClick={(e) => e.preventDefault()}>
                                        <i className="fab fa-facebook-f"></i>
                                    </a>
                                    <a className="twi" href="#twitter" onClick={(e) => e.preventDefault()}>
                                        <i className="fab fa-twitter"></i>
                                    </a>
                                    <a className="you" href="#youtube" onClick={(e) => e.preventDefault()}>
                                        <i className="fab fa-youtube"></i>
                                    </a>
                                    <a className="lin" href="#linkedin" onClick={(e) => e.preventDefault()}>
                                        <i className="fab fa-linkedin-in"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8">
                            <div className="contact-form">
                                <h4>Let’s Connect</h4>
                                <p>
                                    Share your details below for distributor key allocation, retailer onboarding, or EMI recovery support.
                                </p>

                                {submitted ? (
                                    <div className="kvs-contact-success">
                                        <CheckCircle2 size={32} />
                                        <h5>Message Received!</h5>
                                        <p>
                                            Thank you for contacting KVS Solutions. Our partner onboarding and support team will get back to you shortly.
                                        </p>
                                        <button
                                            type="button"
                                            className="main-btn"
                                            onClick={() => setSubmitted(false)}
                                        >
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="row">
                                        <div className="col-md-6">
                                            <input type="text" name="f-name" placeholder="First Name" required />
                                        </div>
                                        <div className="col-md-6">
                                            <input type="text" name="l-name" placeholder="Last Name" required />
                                        </div>
                                        <div className="col-md-6">
                                            <input type="email" name="email" placeholder="Email Address" required />
                                        </div>
                                        <div className="col-md-6">
                                            <input type="number" name="phone" placeholder="Phone Number" required />
                                        </div>
                                        <div className="col-md-12">
                                            <select
                                                name="type"
                                                defaultValue=""
                                                required
                                                style={{
                                                    width: "100%",
                                                    height: "60px",
                                                    padding: "0 45px 0 20px",
                                                    border: "1px solid #e5e5e5",
                                                    borderRadius: "6px",
                                                    fontSize: "15px",
                                                    color: "#555",
                                                    backgroundColor: "#f7f7f7",
                                                    outline: "none",
                                                    marginBottom: "20px",
                                                    appearance: "none",
                                                    WebkitAppearance: "none",
                                                    MozAppearance: "none",
                                                    cursor: "pointer",
                                                    backgroundImage:
                                                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill='%23999' d='M5.5 7l4.5 5 4.5-5z'/%3E%3C/svg%3E\")",
                                                    backgroundRepeat: "no-repeat",
                                                    backgroundPosition: "right 18px center",
                                                    backgroundSize: "14px",
                                                }}
                                            >
                                                <option value="" disabled>
                                                    Select Type
                                                </option>
                                                <option value="Distributor">Distributor</option>
                                                <option value="Retailer">Retailer</option>
                                                <option value="Customer">Customer</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>

                                        <div className="col-md-12">
                                            <input type="text" name="subject" placeholder="Subject" required />
                                        </div>
                                        <div className="col-md-12">
                                            <textarea name="message" placeholder="How can we help?" required></textarea>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="condition-check">
                                                <input id="terms-conditions" type="checkbox" required />
                                                <label htmlFor="terms-conditions">
                                                    I agree to the <a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-md-6 text-right">
                                            <input type="submit" name="submit" value="Send Message" />
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="bisylms-map">
                <iframe
                    title="KVS Solutions Bangalore Office"
                    src="https://maps.google.com/maps?q=Whitefield,%20Bangalore,%20Karnataka%20560067&t=&z=14&ie=UTF8&iwloc=&output=embed"
                ></iframe>
            </div>
        </>
    );
}

export default Forms;
