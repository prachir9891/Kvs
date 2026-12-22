import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import signupThumb from '../../assets/images/kvs-cta-shield.jpg';

function SponserHomeEight({ className }) {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className={`appie-signup-area ${className || ''}`}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="appie-signup-box">
                            <span>Zero setup fee · Fast distributor &amp; retailer onboarding</span>
                            <h3 className="title">Start Recovering EMIs Faster with KVS Solutions</h3>
                            {submitted ? (
                                <div className="kvs-signup-confirm">
                                    <p>
                                        Thanks for signing up! Our partner onboarding team will reach out shortly, or you can{' '}
                                        <Link to="/contact">contact us directly</Link>.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div className="input-box">
                                        <input type="text" placeholder="Enter your full name" required />
                                    </div>
                                    <div className="input-box">
                                        <input type="email" placeholder="Enter your work email" required />
                                    </div>
                                    <div className="input-box">
                                        <button type="submit">Sign Up</button>
                                    </div>
                                    <div className="appie_checkbox_common checkbox_style2">
                                        <div>
                                            <input
                                                type="checkbox"
                                                name="checkbox2"
                                                id="checkbox4"
                                                required
                                            />
                                            <label htmlFor="checkbox4">
                                                <span></span>By continuing, you agree to our
                                                <Link to="/about-us"> Terms &amp; Conditions.</Link>
                                            </label>
                                        </div>
                                    </div>
                                </form>
                            )}
                            <div className="thumb">
                                <img src={signupThumb} alt="KVS EMI Protection" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SponserHomeEight;
