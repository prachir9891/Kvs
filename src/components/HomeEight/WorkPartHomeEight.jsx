import React from 'react';
import workThumb from '../../assets/images/kvs-device-shield.jpg';

function WorkPartHomeEight() {
    return (
        <div className="appie-how-it-work-area pt-10 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="how-it-work-thumb text-center">
                            <div className="kvs-workflow-frame">
                                <img
                                    src={workThumb}
                                    alt="KVS EMI Device Protection Workflow"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 mt-4 mt-lg-0">
                        <div className="appie-how-it-work-content">
                            <span className="kvs-section-eyebrow">End-to-End Flow</span>
                            <h2 className="title">How KVS Solutions Works</h2>
                            <p>
                                From distributor key allocation to retailer activation and automated recovery—every step is built for speed and reliability.
                            </p>
                            <div className="row">
                                <div className="col-sm-6">
                                    <div className="how-it-work-box">
                                        <span>1</span>
                                        <h5 className="title">
                                            Allocate <br />
                                            Distributor Keys
                                        </h5>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="how-it-work-box">
                                        <span>2</span>
                                        <h5 className="title">
                                            Activate at <br />
                                            Retailer POS
                                        </h5>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="how-it-work-box">
                                        <span>3</span>
                                        <h5 className="title">
                                            Link <br />
                                            EMI Schedule
                                        </h5>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="how-it-work-box">
                                        <span>4</span>
                                        <h5 className="title">
                                            Auto Lock &amp; <br />
                                            Instant Unlock
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WorkPartHomeEight;
