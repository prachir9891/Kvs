import React from 'react';
import networkVisual from '../../assets/images/kvs-network-ecosystem.jpg';
import CounterUpCom from '../../lib/CounterUpCom.jsx';

function FunFactHomeThree() {
    return (
        <section className="appie-fun-fact-area" id="fun-fact-area">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div
                            className="appie-fun-fact-box wow animated fadeInUp"
                            data-wow-duration="2000ms"
                            data-wow-delay="400ms"
                        >
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="appie-fun-fact-content">
                                        <span className="kvs-section-eyebrow">Proven Recovery Impact</span>
                                        <h3 className="title">
                                            Built for Scalable EMI Recovery Across Your Network
                                        </h3>
                                        <p>
                                            KVS Solutions helps distributors, retailers, and lenders protect financed devices through automated EMI-based locking and real-time recovery workflows.
                                        </p>
                                        <div className="row">
                                            <div className="col-sm-4">
                                                <div className="appie-fun-fact-item">
                                                    <h4 className="title">
                                                        <CounterUpCom
                                                            endValue={700}
                                                            sectionSelect="fun-fact-area"
                                                        />
                                                        k+
                                                    </h4>
                                                    <span>Devices Protected</span>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="appie-fun-fact-item">
                                                    <h4 className="title">
                                                        <CounterUpCom
                                                            endValue={476}
                                                            sectionSelect="fun-fact-area"
                                                        />
                                                        +
                                                    </h4>
                                                    <span>Partner Institutions</span>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="appie-fun-fact-item">
                                                    <h4 className="title">
                                                        <CounterUpCom
                                                            endValue={30}
                                                            sectionSelect="fun-fact-area"
                                                        />
                                                        M
                                                    </h4>
                                                    <span>EMI-Managed Users</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 mt-4 mt-lg-0">
                                    <div className="kvs-funfact-visual">
                                        <img
                                            src={networkVisual}
                                            alt="KVS Distributor and Retailer EMI Network"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FunFactHomeThree;
