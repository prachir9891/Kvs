import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/kvs2.png';

function FooterHomeSix() {
    return (
        <>
            <section className="appie-footer-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="footer-about-widget footer-about-widget-6">
                                <div className="logo">
                                    <Link to="/">
                                        <img src={logo} alt="KVS Solution" />
                                    </Link>
                                </div>
                                <p>
                                    KVS Solutions is the complete platform you need to secure EMI device sales.
                                </p>
                                <Link to="/about-us">
                                    Read More <i className="fal fa-arrow-right"></i>
                                </Link>
                                <div className="social mt-30">
                                    <ul>
                                        <li>
                                            <a href="#">
                                                <i className="fab fa-facebook-f"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">
                                                <i className="fab fa-twitter"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">
                                                <i className="fab fa-pinterest-p"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#">
                                                <i className="fab fa-linkedin-in"></i>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                             <div className="footer-navigation footer-navigation-6">
                                <h4 className="title">Company</h4>
                                <ul>
                                    <li>
                                        <Link to="/about-us">About Us</Link>
                                    </li>
                                    {/*<li>
                                        <Link to="/Service">Service</Link>
                                    </li>*/}
                                    <li>
                                        <Link to="/for-distributors">For Distributors</Link>
                                    </li>
                                    <li>
                                        <Link to="/for-retailers">For Retailers</Link>
                                    </li>
                                   {/* <li>
                                        <a href="#">Case Studies</a>
                                    </li>*/}
                                    <li>
                                        <Link to="/blogs">Blogs</Link>
                                    </li>
                                    <li>
                                        <Link to="/contact">Contact</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="footer-navigation footer-navigation-6">
                                <h4 className="title">Support</h4>
                                <ul>
                                    <li>
                                        <Link to="/about-us">Community</Link>
                                    </li>
                                    <li>
                                        <Link to="/blogs">Resources</Link>
                                    </li>
                                    <li>
                                        <Link to="/faq">FAQ</Link>
                                    </li>
                                    <li>
                                        <Link to="/privacy-policy">Privacy Policy</Link>
                                    </li>
                                    <li>
                                        <Link to="/contact">Careers</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                          <div className="footer-widget-info">
  <h4 className="title">Get In Touch</h4>
  <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
    
    <li>
      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
          color: "#505056",
          fontSize: "16px",
          textDecoration: "none",
          marginBottom: "12px",
        }}
      >
        <i
          className="fal fa-envelope"
          style={{
            color: "#2A4879",
            marginTop: "5px",
            minWidth: "18px",
          }}
        ></i>
        <span>kvslocker81@gmail.com</span>
      </a>
    </li>

    <li>
      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
          color: "#505056",
          fontSize: "16px",
          textDecoration: "none",
          marginBottom: "12px",
        }}
      >
        <i
          className="fal fa-phone"
          style={{
            color: "#2A4879",
            marginTop: "5px",
            minWidth: "18px",
          }}
        ></i>
        <span>+919739694929, 6361278256</span>
      </a>
    </li>

    <li>
      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
          color: "#505056",
          fontSize: "16px",
          textDecoration: "none",
        }}
      >
        <i
          className="fal fa-map-marker-alt"
          style={{
            color: "#2A4879",
            marginTop: "5px",
            minWidth: "18px",
          }}
        ></i>
        <span>
          #417,Dinnur Main Road <br />
Near Tree Park Metro station <br/> and International Tech Park Whitefield, Bangalore           <br />
Karnataka -560067        </span>
      </a>
    </li>

  </ul>
</div>

                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="footer-copyright d-flex align-items-center justify-content-between pt-35">
                                <div className="apps-download-btn">
                                    <ul>
                                        {/*<li>
                                            <a href="#">
                                                <i className="fab fa-apple"></i> Download for iOS
                                            </a>
                                        </li>*/}
                                        <li>
                                            <Link className="item-2" to="/contact">
                                                <i className="fab fa-google-play"></i> Download for
                                                Android
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                <div className="copyright-text">
<p>
  Copyright © 2026 KVS Solutions. All rights reserved.{" "}
  <a
    href="https://devolyt.com"
    target="_blank"
    rel="noopener noreferrer"
    style={{
      color: "inherit",        // 👈 same color as parent text
      textDecoration: "none",  // 👈 no underline
      cursor: "pointer",
    }}
  >
    Devolyt Technologies
  </a>
</p>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default FooterHomeSix;
