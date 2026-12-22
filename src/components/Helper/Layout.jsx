import React from "react";
import ScrollToTop from "./ScrollToTop.jsx";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />

      {/* CALL */}
      <a
        href="tel:+919739694929"
        aria-label="Call KVS Solutions"
        className="kvs-fab kvs-fab-call"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          style={{ width: "22px", height: "22px", fill: "#fff" }}
        >
          <path d="M391.1 351.1c-20.4 0-40.6-3.2-59.9-9.4-9.2-2.9-19.2-.7-26.2 6.3l-37.8 28.6c-43.4-22.7-79.1-58.4-101.8-101.8l28.6-37.8c7-7 9.2-17 6.3-26.2-6.2-19.3-9.4-39.5-9.4-59.9 0-14.3-11.6-25.9-25.9-25.9H119c-14.3 0-25.9 11.6-25.9 25.9 0 155.6 126.1 281.7 281.7 281.7 14.3 0 25.9-11.6 25.9-25.9v-46.2c0-14.3-11.6-25.9-25.6-25.9z" />
        </svg>
      </a>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919739694929"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp KVS Solutions"
        className="kvs-fab kvs-fab-whatsapp"
      >
        <i className="fab fa-whatsapp" aria-hidden="true" style={{ fontSize: "25px", color: "#fff" }} />
      </a>
    </>
  );
}

export default Layout;
