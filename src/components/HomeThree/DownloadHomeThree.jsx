import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import dashboardThumb from '../../assets/images/rajesh.png';
import keysThumb from '../../assets/images/mykeys.png';

function DownloadHomeThree({ className }) {
  return (
    <section
      className={`appie-download-3-area pt-100 ${className || ''}`}
      id="download"
    >
      <div className="container">
        <div className="kvs-download-card">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="kvs-download-copy">
                <span className="kvs-section-eyebrow">Mobile App &amp; Partner Console</span>
                <h3 className="appie-title">Download KVS Solutions Today</h3>
                <p>
                  Get the Android app for secure EMI-based device protection, instant key activation, and automated EMI recovery across your retailer and distributor network.
                </p>

                <ul className="kvs-download-points">
                  <li>
                    <CheckCircle2 size={16} />
                    <span>Instant EMI locking key allocation &amp; device binding</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} />
                    <span>Real-time overdue alerts, auto-lock &amp; instant unlock</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} />
                    <span>Built for Android retail financing &amp; recovery teams</span>
                  </li>
                </ul>

                <div className="kvs-download-actions">
                  <a className="main-btn" href="#download">
                    <i className="fab fa-google-play" />
                    <span>Download for Android</span>
                  </a>
                  <Link className="kvs-secondary-btn" to="/contact">
                    <span>Request Demo</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="kvs-download-visuals">
                <div className="kvs-download-screen kvs-download-screen-back">
                  <img src={keysThumb} alt="KVS Locking Keys Wallet" />
                </div>
                <div className="kvs-download-screen kvs-download-screen-front">
                  <img src={dashboardThumb} alt="KVS Retailer Dashboard" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DownloadHomeThree;
