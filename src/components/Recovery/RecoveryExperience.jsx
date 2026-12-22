import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BellRing, Check, CheckCircle2, KeyRound, LockKeyhole, LockKeyholeOpen, Pause, Play, ShieldCheck, Signal, Smartphone, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboard from '../../assets/images/rajesh.png';
import keys from '../../assets/images/mykeys.png';
import support from '../../assets/images/support.png';
import controls from '../../assets/images/Body (5) (1).png';
import { moveTilt, resetTilt } from './SiteChrome.jsx';

const recoveryStates = [
    {
        label: 'EMI due',
        title: 'Payment reminder',
        description: 'Your next installment is due.',
        status: 'Payment due',
        notification: 'EMI reminder sent',
        icon: BellRing,
        tone: 'due',
        action: 'Remind customer',
    },
    {
        label: 'Device locked',
        title: 'Device locked',
        description: 'EMI overdue. Please contact your retailer.',
        status: 'Overdue EMI',
        notification: 'Device lock enabled',
        icon: LockKeyhole,
        tone: 'locked',
        action: 'Await payment',
    },
    {
        label: 'Payment confirmed',
        title: 'Payment successful',
        description: 'Your installment has been received.',
        status: 'Payment confirmed',
        notification: 'Payment verified',
        icon: CheckCircle2,
        tone: 'paid',
        action: 'Verify payment',
    },
    {
        label: 'Device unlocked',
        title: 'Device unlocked',
        description: 'Your device access has been restored.',
        status: 'EMI collected',
        notification: 'Device access restored',
        icon: LockKeyholeOpen,
        tone: 'unlocked',
        action: 'Restore access',
    },
];

export function RecoveryExperience() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [visible, setVisible] = useState(true);
    const stageRef = useRef(null);
    const state = recoveryStates[active];
    const Icon = state.icon;

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
        observer.observe(stageRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!playing || !visible) return;
        const timer = window.setInterval(() => setActive((current) => (current + 1) % recoveryStates.length), 3600);
        return () => window.clearInterval(timer);
    }, [playing, visible]);

    function selectState(index) {
        setActive(index);
        setPlaying(false);
    }

    return (
        <div className="recovery-experience" ref={stageRef}>
            <div className="recovery-stage-label"><span className="recovery-live-dot" /> Interactive recovery demo</div>
            <div className="recovery-stage" onPointerMove={moveTilt} onPointerLeave={resetTilt}>
                <div className="recovery-stage-grid" aria-hidden="true" />
                <div className="recovery-orbit orbit-one" aria-hidden="true"><i /></div>
                <div className="recovery-orbit orbit-two" aria-hidden="true"><i /></div>
                <div className="recovery-platform" aria-hidden="true"><div /></div>
                <div className="recovery-device-tilt">
                    <div className="recovery-device-float">
                        <div className={`recovery-device recovery-tone-${state.tone}`}>
                            <div className="recovery-device-screen">
                                <div className="recovery-device-top"><span>9:41</span><div><Signal size={12} /><Wifi size={12} /><span className="recovery-battery" /></div></div>
                                <div className="recovery-device-camera" />
                                <div className="recovery-device-brand"><ShieldCheck size={17} /> Safe EMI Locker</div>
                                <div className="recovery-device-content" key={state.tone}>
                                    <div className="recovery-device-icon"><Icon size={43} strokeWidth={1.7} /></div>
                                    <div className="recovery-device-status">{state.status}</div>
                                    <strong>{state.title}</strong>
                                    <p>{state.description}</p>
                                    <div className="recovery-amount"><span>Monthly installment</span><b>₹2,499</b></div>
                                    <div className="recovery-device-progress"><span style={{ width: active >= 2 ? '100%' : '65%' }} /></div>
                                    <div className="recovery-amount-caption"><span>Installment 4 of 6</span><span>{active >= 2 ? 'Paid' : 'Pending'}</span></div>
                                    <div className="recovery-device-action">{state.action} <ArrowUpRight size={12} /></div>
                                </div>
                                <div className="recovery-device-home" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="recovery-float-card recovery-float-keys" aria-hidden="true">
                    <span className="recovery-float-icon"><KeyRound size={23} /></span>
                    <div><b>Key allocated</b><span>Distributor → Retailer</span></div>
                    <Check size={17} className="recovery-float-check" />
                </div>
                <div className={`recovery-float-card recovery-float-payment recovery-tone-${state.tone}`} aria-hidden="true">
                    <span className="recovery-float-icon"><Icon size={24} /></span>
                    <div><b>{state.notification}</b><span>Recovery workflow</span></div>
                </div>
                <div className="recovery-float-card recovery-float-network" aria-hidden="true">
                    <div className="recovery-float-network-icon"><Smartphone size={18} /></div>
                    <div><b>Device connected</b><span>Retailer dashboard</span></div>
                    <span className="recovery-live-dot" />
                </div>
            </div>
            <div className="recovery-demo-controls">
                <div className="recovery-demo-steps" aria-label="Choose an EMI recovery stage">
                    {recoveryStates.map((item, index) => (
                        <button
                            key={item.tone}
                            type="button"
                            onClick={() => selectState(index)}
                            aria-pressed={index === active}
                            className={index === active ? 'is-active' : ''}
                        >
                            <span>{index + 1}</span>{item.label}
                        </button>
                    ))}
                </div>
                <button className="recovery-play-button" type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause recovery demo' : 'Play recovery demo'}>
                    {playing ? <Pause size={16} /> : <Play size={16} />}
                </button>
            </div>
            <p className="recovery-demo-footnote">Illustrative EMI journey · Sample payment amount</p>
        </div>
    );
}

const appScreens = [
    {
        label: 'Retailer dashboard',
        description: 'Monitor daily sales, device activations, collected EMIs and pending installments from one dashboard.',
        image: dashboard,
        Icon: Smartphone,
    },
    {
        label: 'Locking key wallet',
        description: 'View available and activated keys, manage key balances and receive new keys through your distributor.',
        image: keys,
        Icon: KeyRound,
    },
    {
        label: 'Device management',
        description: 'Manage enrolled customer devices and their EMI locking status.',
        image: controls,
        Icon: LockKeyhole,
    },
    {
        label: 'Partner support',
        description: 'Get help with activations, keys and recovery workflows directly from the app.',
        image: support,
        Icon: ShieldCheck,
    },
];

export function AppExperience() {
    const [index, setIndex] = useState(0);
    const selected = appScreens[index];
    return (
        <section className="recovery-section recovery-app-section" id="app">
            <div className="recovery-container recovery-app-grid">
                <div className="recovery-app-copy recovery-reveal">
                    <span className="recovery-kicker">Safe EMI Locker app</span>
                    <h2>Everything you need.<br />Right in your pocket.</h2>
                    <p>Give your retail business a single place to activate devices, manage locking keys and stay on top of EMI collections.</p>
                    <div className="recovery-app-tabs" aria-label="Explore app screens">
                        {appScreens.map(({ label, Icon, description }, itemIndex) => (
                            <button type="button" key={label} onClick={() => setIndex(itemIndex)} aria-pressed={index === itemIndex} className={index === itemIndex ? 'is-active' : ''}>
                                <span className="recovery-icon-box"><Icon size={20} /></span>
                                <span><strong>{label}</strong>{index === itemIndex && <small>{description}</small>}</span>
                                <ArrowUpRight className="recovery-tab-arrow" size={18} />
                            </button>
                        ))}
                    </div>
                    <Link to="/contact" className="recovery-button recovery-button-dark">Get the app <ArrowUpRight size={17} /></Link>
                </div>
                <div className="recovery-app-visual recovery-reveal" onPointerMove={moveTilt} onPointerLeave={resetTilt}>
                    <div className="recovery-app-orbit" aria-hidden="true" />
                    <div className="recovery-app-phone recovery-app-phone-back" aria-hidden="true"><img src={appScreens[(index + 1) % appScreens.length].image} alt="" loading="lazy" /></div>
                    <div className="recovery-app-phone recovery-app-phone-front">
                        <img key={selected.image} src={selected.image} alt={selected.label + ' in Safe EMI Locker'} loading="lazy" />
                    </div>
                    <div className="recovery-app-caption"><span className="recovery-icon-box"><CheckCircle2 size={19} /></span><div><b>{selected.label}</b><small>Safe EMI Locker</small></div></div>
                </div>
            </div>
        </section>
    );
}
