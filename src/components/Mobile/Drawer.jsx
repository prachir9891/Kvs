import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/kvs2.png';

function Drawer({ drawer, action, lang }) {
  const closeDrawer = (e) => {
    if (action) action(e);
  };

  return (
    <>
      <div
        onClick={closeDrawer}
        className={`off_canvars_overlay ${drawer ? 'active' : ''}`}
      ></div>

      <div className="offcanvas_menu">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className={`offcanvas_menu_wrapper ${drawer ? 'active' : ''}`}>
                <div className="canvas_close">
                  <a href="#close" onClick={closeDrawer} aria-label="Close navigation menu">
                    <i className="fa fa-times"></i>
                  </a>
                </div>

                <div className="offcanvas-brand text-center mb-40">
                  <Link to="/" onClick={closeDrawer}>
                    <img src={logo} alt="KVS Solutions" />
                  </Link>
                </div>

                <div id="menu" className="text-left">
                  <ul className="offcanvas_main_menu">
                    <li>
                      <Link to="/home" onClick={closeDrawer}>{lang ? 'أنا' : 'Home'}</Link>
                    </li>
                    <li>
                      <Link to="/about-us" onClick={closeDrawer}>{lang ? 'عن' : 'About Us'}</Link>
                    </li>
                    <li>
                      <Link to="/for-distributors" onClick={closeDrawer}>
                        {lang ? 'للموزعين' : 'For Distributors'}
                      </Link>
                    </li>
                    <li>
                      <Link to="/for-retailers" onClick={closeDrawer}>
                        {lang ? 'لتجار التجزئة' : 'For Retailers'}
                      </Link>
                    </li>
                    <li>
                      <Link to="/faq" onClick={closeDrawer}>
                        {lang ? 'الأسئلة الشائعة' : 'FAQ'}
                      </Link>
                    </li>
                    <li>
                      <Link to="/blogs" onClick={closeDrawer}>
                        {lang ? 'أخبار' : 'Blogs'}
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" onClick={closeDrawer}>
                        {lang ? 'اتصل' : 'Contact'}
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="kvs-drawer-cta">
                  <Link to="/contact" className="main-btn w-100" onClick={closeDrawer}>
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Drawer;
