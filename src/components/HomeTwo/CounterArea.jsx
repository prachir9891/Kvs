import React from 'react';
import { Building2, MapPin, Smartphone, Users } from 'lucide-react';
import CounterUpCom from '../../lib/CounterUpCom.jsx';

const NETWORK_METRICS = [
    {
        endValue: 100,
        suffix: 'k+',
        label: 'Devices Protected',
        Icon: Smartphone,
        variant: '',
    },
    {
        endValue: 108,
        suffix: '+',
        label: 'Partner Lenders & Distributors',
        Icon: Building2,
        variant: 'item-2',
    },
    {
        endValue: 307,
        suffix: '+',
        label: 'Cities Covered',
        Icon: MapPin,
        variant: 'item-3',
    },
    {
        endValue: 725,
        suffix: 'k+',
        label: 'Active EMI Users',
        Icon: Users,
        variant: 'item-4',
    },
];

function CounterArea({ style }) {
    return (
        <section className="appie-counter-area pt-90 pb-100" id="counter" style={style}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="appie-section-title text-center">
                            <span className="kvs-section-eyebrow">Network Scale &amp; Trust</span>
                            <h3 className="appie-title">Powering EMI Recovery Across India</h3>
                            <p>
                                An expanding network of distributors, retailers, and partner lenders protecting financed devices at scale.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {NETWORK_METRICS.map(({ endValue, suffix, label, Icon, variant }) => (
                        <div className="col-lg-3 col-md-6" key={label}>
                            <div className={`appie-single-counter mt-30 ${variant} wow animated fadeInUp`}>
                                <div className="counter-content">
                                    <div className="icon">
                                        <Icon size={26} />
                                    </div>
                                    <h3 className="title">
                                        <span className="counter-item">
                                            <CounterUpCom endValue={endValue} sectionSelect="counter" />
                                        </span>
                                        {suffix}
                                    </h3>
                                    <p>{label}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CounterArea;
