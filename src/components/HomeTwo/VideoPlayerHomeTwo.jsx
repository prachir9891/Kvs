import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, KeyRound, ShieldCheck, Store, Users } from 'lucide-react';
import networkDiagram from '../../assets/images/kvs-network-ecosystem.jpg';

function VideoPlayerHomeTwo({ className }) {
    return (
        <section className={`appie-video-player-area pb-100 ${className || ''}`}>
            <div className="container">
                <div className="kvs-ecosystem-banner">
                    <div className="row align-items-center mb-4">
                        <div className="col-lg-7">
                            <span className="kvs-section-eyebrow">Connected Recovery Architecture</span>
                            <h3 className="kvs-ecosystem-title">
                                How Our Distributor &amp; Retailer Network Makes EMI Recovery Effortless
                            </h3>
                            <p className="kvs-ecosystem-subtitle">
                                KVS Solutions unites distributors and thousands of retail storefronts in one real-time locking network—making device financing safer and EMI recovery faster for everyone.
                            </p>
                            <div className="mt-4">
                                <Link className="main-btn" to="/contact">
                                    <span>Get Started</span>
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-5 mt-4 mt-lg-0">
                            <div className="kvs-ecosystem-visual">
                                <img
                                    src={networkDiagram}
                                    alt="Distributor to Retailer EMI Recovery Network"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="kvs-ecosystem-flow">
                        <div className="kvs-flow-node">
                            <div className="kvs-flow-icon kvs-flow-icon-navy">
                                <Users size={22} />
                            </div>
                            <span className="kvs-flow-step">Layer 1 · Distributors</span>
                            <h4>Supply &amp; Manage Locking Keys</h4>
                            <p>
                                Distributors procure keys in bulk and allocate them instantly across hundreds of partner retail stores.
                            </p>
                        </div>

                        <div className="kvs-flow-connector" aria-hidden="true">
                            <ArrowRight size={20} />
                        </div>

                        <div className="kvs-flow-node">
                            <div className="kvs-flow-icon kvs-flow-icon-blue">
                                <Store size={22} />
                            </div>
                            <span className="kvs-flow-step">Layer 2 · Retailers</span>
                            <h4>Activate at Point of Sale</h4>
                            <p>
                                Retailers link each financed device to its EMI plan at checkout and track repayments from one dashboard.
                            </p>
                        </div>

                        <div className="kvs-flow-connector" aria-hidden="true">
                            <ArrowRight size={20} />
                        </div>

                        <div className="kvs-flow-node">
                            <div className="kvs-flow-icon kvs-flow-icon-emerald">
                                <ShieldCheck size={22} />
                            </div>
                            <span className="kvs-flow-step">Layer 3 · Automated Recovery</span>
                            <h4>Lock on Default, Unlock on Pay</h4>
                            <p>
                                Overdue EMIs trigger reminders and automatic device lock; confirmed payment restores access immediately.
                            </p>
                        </div>
                    </div>

                    <div className="kvs-ecosystem-footer-links">
                        <Link to="/for-distributors" className="kvs-eco-link">
                            <KeyRound size={15} />
                            <span>Explore Distributor Solutions</span>
                            <ArrowRight size={14} />
                        </Link>
                        <Link to="/for-retailers" className="kvs-eco-link">
                            <Store size={15} />
                            <span>Explore Retailer Solutions</span>
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default VideoPlayerHomeTwo;
