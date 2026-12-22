import React from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navigation({ lang = false }) {
  return (
    <>
      {lang ? (
        /* ================= ARABIC MENU ================= */
        <ul className="flex flex-nowrap items-center gap-2">
          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/home" style={{ whiteSpace: 'nowrap' }}>أنا</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/about-us" style={{ whiteSpace: 'nowrap' }}>عن</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/for-distributors" style={{ whiteSpace: 'nowrap' }}>للموزعين</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/for-retailers" style={{ whiteSpace: 'nowrap' }}>لتجار التجزئة</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/faq" style={{ whiteSpace: 'nowrap' }}>الأسئلة الشائعة</NavLink>
          </li>

          <li style={{ position: 'relative', whiteSpace: 'nowrap' }}>
            <Link to="/blogs" style={{ whiteSpace: 'nowrap' }}>
              أخبار <i className="fal fa-angle-down" />
            </Link>
            <ul className="sub-menu" style={{ position: 'absolute', top: '100%', left: '0' }}>
              <li>
                <Link to="/blogs" style={{ whiteSpace: 'nowrap' }}>صفحة الأخبار</Link>
              </li>
              <li>
                <Link to="/blogs/single-blog" style={{ whiteSpace: 'nowrap' }}>أخبار واحدة</Link>
              </li>
            </ul>
          </li>

          <li style={{ whiteSpace: 'nowrap', marginRight: '1rem' }}>
            <NavLink to="/contact" style={{ whiteSpace: 'nowrap' }}>اتصل</NavLink>
          </li>
        </ul>
      ) : (
        /* ================= ENGLISH MENU ================= */
        <ul className="flex flex-nowrap items-center gap-4">
          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/home" style={{ whiteSpace: 'nowrap' }}>Home</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/about-us" style={{ whiteSpace: 'nowrap' }}>About Us</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/for-distributors" style={{ whiteSpace: 'nowrap' }}>For Distributors</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/for-retailers" style={{ whiteSpace: 'nowrap' }}>For Retailers</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/faq" style={{ whiteSpace: 'nowrap' }}>FAQ</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap' }}>
            <NavLink to="/blogs" style={{ whiteSpace: 'nowrap' }}>Blogs</NavLink>
          </li>

          <li style={{ whiteSpace: 'nowrap', marginRight: '1rem' }}>
            <NavLink to="/contact" style={{ whiteSpace: 'nowrap' }}>Contact</NavLink>
          </li>
        </ul>
      )}
    </>
  );
}

export default Navigation;
