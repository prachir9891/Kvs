import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Network, ShieldCheck, Store, Users } from 'lucide-react';
import heroDesktop from '../../assets/images/ChatGPT Image Jan 9, 2026, 11_44.png';
import heroMobile from '../../assets/images/Image Jan 9, 2026, 11_44.png';

function HeroHomeSix() {
    return (
        <section className="appie-hero-area appie-hero-6-area">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="appie-hero-thumb-6">
                            <div className="thumb wow animated fadeInUp hero-thumb-img">
                                {/* Floating Network Hub Widget */}
                                <div className="kvs-hero-float kvs-hero-float-top">
                                    <div className="kvs-float-icon kvs-float-icon-blue">
                                        <Network size={18} />
                                    </div>
                                    <div>
                                        <strong>Distributor → Retailer Hub</strong>
                                        <span>Instant Locking Key Sync</span>
                                    </div>
                                </div>

                                <img src={heroDesktop} alt="KVS EMI Device Lock Control" className="hero-desktop-img" />
                                <img src={heroMobile} alt="KVS EMI Device Lock Control Mobile" className="hero-mobile-img" />

                                {/* Floating EMI Recovery Widget */}
                                <div className="kvs-hero-float kvs-hero-float-bottom">
                                    <div className="kvs-float-icon kvs-float-icon-emerald">
                                        <ShieldCheck size={18} />
                                    </div>
                                    <div>
                                        <strong>Automated EMI Recovery</strong>
                                        <span>Auto-Lock Default · Instant Unlock</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="appie-hero-content appie-hero-content-6">
                            <span>EMI Recovery &amp; Device Protection Network</span>
                            <h1 className="appie-title">
                                Effortless EMI Recovery Powered by Distributors &amp; Retailers
                            </h1>
                            <p>
                                KVS Solutions connects an extensive distributor and retailer network to protect financed devices—automatically locking devices on missed EMIs and unlocking them instantly once payment is completed.
                            </p>

                            {/* Network Role Chips */}
                            <div className="kvs-hero-chips">
                                <Link to="/for-distributors" className="kvs-hero-chip">
                                    <Users size={15} />
                                    <span>Distributor Key Network</span>
                                </Link>
                                <Link to="/for-retailers" className="kvs-hero-chip">
                                    <Store size={15} />
                                    <span>Retailer POS Activation</span>
                                </Link>
                                <span className="kvs-hero-chip">
                                    <CheckCircle2 size={15} />
                                    <span>Real-Time EMI Recovery</span>
                                </span>
                            </div>

                            <div className="kvs-hero-actions">
                                <Link className="main-btn kvs-hero-primary-btn" to="/contact">
                                    <span>Partner With KVS</span>
                                    <ArrowRight size={17} />
                                </Link>
                                <a className="item-2 kvs-play-pill" href="#download">
                                    <i className="fab fa-google-play"></i>
                                    <span>
                                        Available on the <span>Google Play</span>
                                    </span>
                                </a>
                            </div>

                            <div className="kvs-hero-stats-row">
                                <div className="kvs-hero-stat">
                                    <strong>100k+</strong>
                                    <span>Devices Protected</span>
                                </div>
                                <div className="kvs-hero-stat">
                                    <strong>108+</strong>
                                    <span>Partner Lenders</span>
                                </div>
                                <div className="kvs-hero-stat">
                                    <strong>307+</strong>
                                    <span>Cities Covered</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroHomeSix;
