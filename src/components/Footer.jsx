import React from "react";
import { BUSINESS, NAV_LINKS } from "../data/constants.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__logo">Amaze Furnitures</div>
            <p style={{ maxWidth: 320, fontSize: "0.88rem", lineHeight: 1.6 }}>
              {BUSINESS.tagline} Modern and luxury furniture, near Zetech University, Ruiru.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            {NAV_LINKS.map((l) => (
              <a key={l.path} href={l.path}>{l.label}</a>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`https://wa.me/${BUSINESS.whatsapp}`}>WhatsApp {BUSINESS.phone}</a>
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Amaze Furnitures. All rights reserved.</span>
          <span>Designed &amp; developed by <a href="https://portfolio-e-mu.vercel.app/" target="_blank" rel="noreferrer">EDEN</a></span>
        </div>
      </div>
    </footer>
  );
}
